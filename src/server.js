require("dotenv").config();

const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const { OAuth2Client } = require("google-auth-library");
const { initDb, createRepo, safeJsonStringify } = require("./db");

const { retrieveRelevantFaqs, loadFaqs } = require("./retriever");
const { callOpenAI } = require("./llm");
const { matchSmalltalk } = require("./smalltalk");
const multer = require("multer");

const app = express();
const PORT = process.env.PORT || 5000;
const googleClientId = process.env.GOOGLE_CLIENT_ID || "";
const googleOAuthClient = googleClientId ? new OAuth2Client(googleClientId) : null;
const db = initDb();
const repo = createRepo(db);

function adminAuth(req, res, next) {
  const user = process.env.ADMIN_USER || "admin";
  const pass = process.env.ADMIN_PASSWORD || "";
  if (!pass) {
    return res.status(503).json({ error: "Admin is not configured. Set ADMIN_PASSWORD." });
  }

  const header = String(req.headers.authorization || "");
  if (!header.startsWith("Basic ")) {
    res.setHeader("WWW-Authenticate", 'Basic realm="CMR CET Admin"');
    return res.status(401).end("Authentication required");
  }

  const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  const [u, p] = decoded.split(":");
  if (u === user && p === pass) return next();

  res.setHeader("WWW-Authenticate", 'Basic realm="CMR CET Admin"');
  return res.status(401).end("Invalid credentials");
}

async function readJson(filePath, fallback) {
  try {
    const raw = await fs.promises.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, value) {
  const text = `${JSON.stringify(value, null, 2)}\n`;
  await fs.promises.writeFile(filePath, text, "utf8");
}

async function tailJsonl(filePath, limit) {
  try {
    const raw = await fs.promises.readFile(filePath, "utf8");
    const lines = raw.trim().split("\n").filter(Boolean);
    const slice = lines.slice(Math.max(0, lines.length - limit));
    return slice.map((line) => {
      try {
        return JSON.parse(line);
      } catch {
        return { raw: line };
      }
    });
  } catch {
    return [];
  }
}

function getClientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || req.socket?.remoteAddress || "unknown";
}

function createRateLimiter({ windowMs, max }) {
  const hits = new Map();

  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now - entry.start > windowMs) hits.delete(key);
    }
  }, Math.max(10_000, Math.floor(windowMs / 2))).unref?.();

  return (req, res, next) => {
    const key = `${getClientIp(req)}:${req.path}`;
    const now = Date.now();
    const entry = hits.get(key);

    if (!entry || now - entry.start > windowMs) {
      hits.set(key, { start: now, count: 1 });
      return next();
    }

    entry.count += 1;
    if (entry.count > max) {
      res.setHeader("Retry-After", Math.ceil((windowMs - (now - entry.start)) / 1000));
      return res.status(429).json({ error: "Too many requests. Please try again shortly." });
    }

    return next();
  };
}

function stripLeadingGreeting(text) {
  return String(text || "").replace(/^\s*(hi|hello|hey|hii|hai|greetings)\b[!.,\s-]*/i, "").trim();
}

function formatAssistantMessage(text, { greet = false, followUp = false } = {}) {
  const value = String(text || "").trim();
  if (!value) return greet ? "Hi! How can I help you today?" : "How can I help you today?";

  const alreadyGreets = /^(hi|hello|hey|hii|hai|greetings)\b/i.test(value);
  if (greet) return alreadyGreets ? value : `Hi! ${value}`;

  const cleaned = alreadyGreets ? stripLeadingGreeting(value) : value;
  if (!followUp) return cleaned;
  if (/\?\s*$/.test(cleaned)) return cleaned;
  return `${cleaned} Anything else you’d like to know?`;
}

function inferTone(question) {
  const q = String(question || "").trim();
  if (!q) return "neutral";
  if (/^(hi|hello|hey|hii|hai|greetings)\b/i.test(q)) return "friendly";
  if (/[A-Z]{6,}/.test(q)) return "upset";
  if (/\b(angry|upset|frustrat|not working|worst|hate|complain)\b/i.test(q)) return "upset";
  if (/\b(please|thank you|thanks|kindly)\b/i.test(q)) return "friendly";
  return "neutral";
}

const corsOrigins = String(process.env.CORS_ORIGINS || "")
  .split(",")
  .map((v) => v.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (!corsOrigins.length) {
        if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return cb(null, true);
        return cb(null, false);
      }
      return cb(null, corsOrigins.includes(origin));
    },
  }),
);

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Permissions-Policy", "camera=(self), microphone=(), geolocation=()");
  next();
});

app.use(express.json({ limit: "1mb" }));
app.use(
  express.static(path.join(__dirname, "..", "public"), {
    maxAge: "1d",
    etag: true,
  }),
);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024 },
});

function sanitizeFilename(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

function parseNoticeTime(value) {
  if (!value) return null;
  const ts = Date.parse(String(value));
  return Number.isNaN(ts) ? null : ts;
}

function isNoticeLive(notice, nowTs) {
  const publishTs = parseNoticeTime(notice?.publishAt);
  const expireTs = parseNoticeTime(notice?.expireAt);
  if (publishTs !== null && nowTs < publishTs) return false;
  if (expireTs !== null && nowTs > expireTs) return false;
  return true;
}

function normalizeHallTicket(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .trim();
}

function normalizeApplicationId(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .trim();
}

function createApplicationId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `CMR-${y}${m}${d}-${rand}`;
}

function createSupportTicketId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `SUP-${y}${m}${d}-${rand}`;
}

function createEventRegistrationId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `EVT-${y}${m}${d}-${rand}`;
}

function normalizeRegistrationId(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .trim();
}

app.get("/health", (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.get("/api/faqs", (req, res) => {
  res.json({ faqs: loadFaqs() });
});

app.get("/api/notices/live", async (req, res) => {
  try {
    const filePath = path.join(__dirname, "..", "public", "data", "notices.json");
    const data = await readJson(filePath, []);
    const notices = Array.isArray(data) ? data : [];
    const nowTs = Date.now();

    const live = notices
      .filter((n) => n && typeof n === "object")
      .filter((n) => isNoticeLive(n, nowTs))
      .sort((a, b) => {
        const ap = Number(a?.priority || 0);
        const bp = Number(b?.priority || 0);
        if (bp !== ap) return bp - ap;
        const at = parseNoticeTime(a?.date) ?? 0;
        const bt = parseNoticeTime(b?.date) ?? 0;
        return bt - at;
      });

    return res.json({ notices: live });
  } catch (error) {
    console.error("Live notices error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/config", (req, res) => {
  res.json({
    googleClientId: process.env.GOOGLE_CLIENT_ID || "",
  });
});

app.get("/api/results", createRateLimiter({ windowMs: 60_000, max: 60 }), async (req, res) => {
  try {
    const hallTicket = normalizeHallTicket(req.query.hallTicket);
    if (!hallTicket) return res.status(400).json({ error: "hallTicket is required" });

    const filePath = path.join(__dirname, "..", "public", "data", "results.json");
    const rows = await readJson(filePath, []);
    const list = Array.isArray(rows) ? rows : [];

    const match = list.find((row) => normalizeHallTicket(row?.hallTicket) === hallTicket);
    if (!match) return res.status(404).json({ error: "No result found for this hall ticket." });

    return res.json({ ok: true, result: match });
  } catch (error) {
    console.error("Results lookup error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/admissions", createRateLimiter({ windowMs: 60_000, max: 20 }), async (req, res) => {
  try {
    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 120);
    const phone = sanitizeText(req.body?.phone, 30);
    const program = sanitizeText(req.body?.program, 120);

    if (!name || !email || !phone || !program) {
      return res.status(400).json({ error: "name, email, phone, and program are required" });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "email is invalid" });
    }

    const applicationId = createApplicationId();
    const entry = {
      applicationId,
      at: new Date().toISOString(),
      name,
      email,
      phone,
      program,
      status: "UNDER_REVIEW",
      note: "Application submitted successfully. Admission team will contact you.",
    };

    const outPath = path.join(__dirname, "..", "data", "admissions.jsonl");
    await fs.promises.appendFile(outPath, `${JSON.stringify(entry)}\n`, "utf8");

    return res.json({
      ok: true,
      applicationId,
      status: entry.status,
      message: "Application submitted successfully.",
    });
  } catch (error) {
    console.error("Admission submit error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/admissions/status", createRateLimiter({ windowMs: 60_000, max: 60 }), async (req, res) => {
  try {
    const applicationId = normalizeApplicationId(req.query.applicationId);
    if (!applicationId) return res.status(400).json({ error: "applicationId is required" });

    const filePath = path.join(__dirname, "..", "data", "admissions.jsonl");
    const rows = await tailJsonl(filePath, 5000);
    const match = rows
      .filter((row) => row && typeof row === "object")
      .reverse()
      .find((row) => normalizeApplicationId(row.applicationId) === applicationId);

    if (!match) {
      return res.status(404).json({ error: "Application not found. Please verify your application ID." });
    }

    return res.json({
      ok: true,
      application: {
        applicationId: match.applicationId,
        name: match.name,
        program: match.program,
        status: match.status || "UNDER_REVIEW",
        at: match.at || "",
        note: match.note || "",
      },
    });
  } catch (error) {
    console.error("Admission status error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/support/handoff", createRateLimiter({ windowMs: 60_000, max: 20 }), async (req, res) => {
  try {
    const userKey = sanitizeText(req.body?.userKey, 120);
    const name = sanitizeText(req.body?.name, 100) || "Student";
    const email = sanitizeText(req.body?.email, 120);
    const chatId = sanitizeText(req.body?.chatId, 80);
    const issue = sanitizeText(req.body?.issue, 1200);

    if (!issue) return res.status(400).json({ error: "issue is required" });
    if (email && !isValidEmail(email)) return res.status(400).json({ error: "email is invalid" });

    const ticketId = createSupportTicketId();
    const entry = {
      ticketId,
      at: new Date().toISOString(),
      userKey: userKey || "",
      name,
      email: email || "",
      chatId: chatId || "",
      issue,
      status: "OPEN",
    };

    const outPath = path.join(__dirname, "..", "data", "support_handoffs.jsonl");
    await fs.promises.appendFile(outPath, `${JSON.stringify(entry)}\n`, "utf8");

    return res.json({ ok: true, ticketId, status: "OPEN" });
  } catch (error) {
    console.error("Support handoff error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/events/register", createRateLimiter({ windowMs: 60_000, max: 20 }), async (req, res) => {
  try {
    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 120);
    const eventTitle = sanitizeText(req.body?.eventTitle, 160);

    if (!name || !email || !eventTitle) {
      return res.status(400).json({ error: "name, email, and eventTitle are required" });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "email is invalid" });
    }

    const eventsPath = path.join(__dirname, "..", "public", "data", "events.json");
    const events = await readJson(eventsPath, []);
    const eventMatch = Array.isArray(events)
      ? events.find((item) => String(item?.title || "").trim().toLowerCase() === eventTitle.toLowerCase())
      : null;
    if (!eventMatch) {
      return res.status(404).json({ error: "Selected event was not found." });
    }

    const registrationId = createEventRegistrationId();
    const entry = {
      registrationId,
      at: new Date().toISOString(),
      name,
      email,
      eventTitle,
      eventDate: String(eventMatch?.date || ""),
      status: "REGISTERED",
    };

    const outPath = path.join(__dirname, "..", "data", "event_registrations.jsonl");
    await fs.promises.appendFile(outPath, `${JSON.stringify(entry)}\n`, "utf8");

    return res.json({ ok: true, registrationId, registration: entry });
  } catch (error) {
    console.error("Event registration error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/events/attendance", createRateLimiter({ windowMs: 60_000, max: 30 }), async (req, res) => {
  try {
    const registrationId = normalizeRegistrationId(req.body?.registrationId);
    if (!registrationId) return res.status(400).json({ error: "registrationId is required" });

    const registrationsPath = path.join(__dirname, "..", "data", "event_registrations.jsonl");
    const registrations = await tailJsonl(registrationsPath, 5000);
    const match = registrations
      .filter((row) => row && typeof row === "object")
      .reverse()
      .find((row) => normalizeRegistrationId(row.registrationId) === registrationId);

    if (!match) {
      return res.status(404).json({ error: "Registration not found. Please verify your pass code." });
    }

    const attendance = {
      registrationId,
      eventTitle: String(match.eventTitle || ""),
      name: String(match.name || ""),
      attendedAt: new Date().toISOString(),
      status: "ATTENDED",
    };

    const outPath = path.join(__dirname, "..", "data", "event_attendance.jsonl");
    await fs.promises.appendFile(outPath, `${JSON.stringify(attendance)}\n`, "utf8");

    return res.json({ ok: true, attendance });
  } catch (error) {
    console.error("Event attendance error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/auth/google", createRateLimiter({ windowMs: 60_000, max: 20 }), async (req, res) => {
  try {
    if (!googleOAuthClient) {
      return res.status(503).json({ error: "Google login is not configured. Set GOOGLE_CLIENT_ID." });
    }

    const credential = String(req.body?.credential || "").trim();
    if (!credential) return res.status(400).json({ error: "credential is required" });

    const ticket = await googleOAuthClient.verifyIdToken({
      idToken: credential,
      audience: googleClientId,
    });

    const payload = ticket.getPayload();
    if (!payload) return res.status(400).json({ error: "Invalid token" });

    const email = String(payload.email || "").trim();
    const name = String(payload.name || payload.given_name || "Student").trim() || "Student";
    const sub = String(payload.sub || "").trim();
    const emailVerified = Boolean(payload.email_verified);

    if (!email || !emailVerified) {
      return res.status(403).json({ error: "Email not verified" });
    }

    const allowedDomains = String(process.env.GOOGLE_ALLOWED_DOMAINS || "")
      .split(",")
      .map((v) => v.trim().toLowerCase())
      .filter(Boolean);

    if (allowedDomains.length) {
      const domain = email.split("@")[1]?.toLowerCase() || "";
      const hd = String(payload.hd || "").trim().toLowerCase();
      const ok = allowedDomains.includes(domain) || (hd && allowedDomains.includes(hd));
      if (!ok) {
        return res.status(403).json({ error: `Only ${allowedDomains.join(", ")} accounts are allowed` });
      }
    }

    return res.json({ ok: true, user: { name, email, sub } });
  } catch (error) {
    console.error("Google auth error:", error);
    return res.status(401).json({ error: "Google login failed" });
  }
});

app.get("/admin", adminAuth, (req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

app.get("/api/admin/notices", adminAuth, async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "notices.json");
  res.json(await readJson(filePath, []));
});

app.put("/api/admin/notices", adminAuth, createRateLimiter({ windowMs: 60_000, max: 30 }), async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "notices.json");
  if (!Array.isArray(req.body)) return res.status(400).json({ error: "Expected an array" });
  await writeJson(filePath, req.body);
  res.json({ ok: true });
});

app.get("/api/admin/downloads", adminAuth, async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "downloads.json");
  res.json(await readJson(filePath, []));
});

app.put("/api/admin/downloads", adminAuth, createRateLimiter({ windowMs: 60_000, max: 30 }), async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "downloads.json");
  if (!Array.isArray(req.body)) return res.status(400).json({ error: "Expected an array" });
  await writeJson(filePath, req.body);
  res.json({ ok: true });
});

app.get("/api/admin/social", adminAuth, async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "social.json");
  res.json(await readJson(filePath, {}));
});

app.put("/api/admin/social", adminAuth, createRateLimiter({ windowMs: 60_000, max: 30 }), async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "social.json");
  if (!req.body || typeof req.body !== "object") return res.status(400).json({ error: "Expected an object" });
  await writeJson(filePath, req.body);
  res.json({ ok: true });
});

app.get("/api/admin/recruiters", adminAuth, async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "recruiters.json");
  res.json(await readJson(filePath, []));
});

app.put("/api/admin/recruiters", adminAuth, createRateLimiter({ windowMs: 60_000, max: 30 }), async (req, res) => {
  const filePath = path.join(__dirname, "..", "public", "data", "recruiters.json");
  if (!Array.isArray(req.body)) return res.status(400).json({ error: "Expected an array" });
  await writeJson(filePath, req.body);
  res.json({ ok: true });
});

app.post("/api/admin/upload/pdf", adminAuth, upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "file is required" });
    const isPdf = file.mimetype === "application/pdf" || file.originalname.toLowerCase().endsWith(".pdf");
    if (!isPdf) return res.status(400).json({ error: "Only PDF files are allowed" });

    const base = sanitizeFilename(file.originalname.replace(/\.pdf$/i, "")) || "document";
    const finalName = `${base}.pdf`;
    const outDir = path.join(__dirname, "..", "public", "downloads");
    await fs.promises.mkdir(outDir, { recursive: true });
    const outPath = path.join(outDir, finalName);
    await fs.promises.writeFile(outPath, file.buffer);

    return res.json({ ok: true, file: finalName, url: `/downloads/${finalName}` });
  } catch (error) {
    console.error("Upload pdf error:", error);
    return res.status(500).json({ error: "Upload failed" });
  }
});

app.post("/api/admin/upload/logo", adminAuth, upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "file is required" });
    const ext = (file.originalname.split(".").pop() || "").toLowerCase();
    const okExt = ["png", "jpg", "jpeg", "svg", "webp"].includes(ext);
    if (!okExt) return res.status(400).json({ error: "Only png/jpg/svg/webp allowed" });

    const base = sanitizeFilename(file.originalname.replace(new RegExp(`\\.${ext}$`, "i"), "")) || "logo";
    const finalName = `${base}.${ext}`;
    const outDir = path.join(__dirname, "..", "public", "logos");
    await fs.promises.mkdir(outDir, { recursive: true });
    const outPath = path.join(outDir, finalName);
    await fs.promises.writeFile(outPath, file.buffer);

    return res.json({ ok: true, file: finalName, url: `/logos/${finalName}` });
  } catch (error) {
    console.error("Upload logo error:", error);
    return res.status(500).json({ error: "Upload failed" });
  }
});

app.get("/api/admin/contact", adminAuth, async (req, res) => {
  const limit = Math.min(500, Math.max(1, Number(req.query.limit || 80)));
  try {
    res.json(repo.listEnquiries(limit));
  } catch {
    const filePath = path.join(__dirname, "..", "data", "contact_submissions.jsonl");
    res.json(await tailJsonl(filePath, limit));
  }
});

app.get("/api/admin/analytics", adminAuth, async (req, res) => {
  const limit = Math.min(1000, Math.max(1, Number(req.query.limit || 200)));
  try {
    res.json(repo.listAnalytics(limit));
  } catch {
    const filePath = path.join(__dirname, "..", "data", "analytics.jsonl");
    res.json(await tailJsonl(filePath, limit));
  }
});

app.get("/api/admin/analytics/summary", adminAuth, async (req, res) => {
  const days = Math.min(90, Math.max(1, Number(req.query.days || 7)));
  try {
    return res.json(repo.getAnalyticsSummary({ days, topLimit: 8 }));
  } catch (error) {
    console.error("Analytics summary error:", error);
    return res.status(500).json({ error: "Unable to build analytics summary" });
  }
});

function sanitizeText(value, maxLen) {
  const text = String(value || "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim();
  if (!text) return "";
  return text.length > maxLen ? text.slice(0, maxLen) : text;
}

function isValidEmail(email) {
  const value = String(email || "").trim();
  if (!value) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

app.post("/api/contact", createRateLimiter({ windowMs: 60_000, max: 10 }), async (req, res) => {
  try {
    const name = sanitizeText(req.body?.name, 80);
    const email = sanitizeText(req.body?.email, 120);
    const subject = sanitizeText(req.body?.subject, 120);
    const message = sanitizeText(req.body?.message, 2000);

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "name, email, subject, and message are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "email is invalid" });
    }

    const entry = {
      at: new Date().toISOString(),
      name,
      email,
      subject,
      message,
      ip: req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "",
      ua: req.headers["user-agent"] || "",
    };

    try {
      repo.saveEnquiry(entry);
    } catch {
      // ignore
    }

    const outPath = path.join(__dirname, "..", "data", "contact_submissions.jsonl");
    await fs.promises.appendFile(outPath, `${JSON.stringify(entry)}\n`, "utf8");

    return res.json({ ok: true });
  } catch (error) {
    console.error("Contact error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/analytics", createRateLimiter({ windowMs: 60_000, max: 60 }), async (req, res) => {
  try {
    const event = sanitizeText(req.body?.event, 60);
    const pathName = sanitizeText(req.body?.path, 120);
    const metaRaw = req.body?.meta;
    const meta = metaRaw && typeof metaRaw === "object" ? metaRaw : {};

    if (!event) return res.status(400).json({ error: "event is required" });

    const entry = {
      at: new Date().toISOString(),
      event,
      path: pathName || "",
      meta,
      ip: getClientIp(req),
    };

    try {
      repo.saveAnalytics({
        at: entry.at,
        event: entry.event,
        path: entry.path,
        meta_json: safeJsonStringify(entry.meta),
        ip: entry.ip,
      });
    } catch {
      // ignore
    }

    const outPath = path.join(__dirname, "..", "data", "analytics.jsonl");
    await fs.promises.appendFile(outPath, `${JSON.stringify(entry)}\n`, "utf8");
    return res.json({ ok: true });
  } catch (error) {
    console.error("Analytics error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/chat", createRateLimiter({ windowMs: 60_000, max: 30 }), async (req, res) => {
  try {
    const question = String(req.body?.question || "").trim();
    if (!question) {
      return res.status(400).json({ error: "question is required" });
    }

    const isFirstTurn = Boolean(req.body?.isFirstTurn);
    const userKey = String(req.body?.userKey || "").trim();
    const chatId = String(req.body?.chatId || "").trim();

    if (userKey && chatId) {
      try {
        repo.saveChatMessage({ userKey, chatId, role: "user", text: question, meta: "" });
      } catch {
        // ignore
      }
    }

    const smalltalk = matchSmalltalk(question);
    if (smalltalk) {
      const greet = smalltalk.intent === "greeting" || isFirstTurn;
      return res.json({
        answer: formatAssistantMessage(smalltalk.answer, { greet, followUp: true }),
        sources: [],
        mode: "smalltalk",
        intent: smalltalk.intent,
      });
    }

    const topFaqs = retrieveRelevantFaqs(question, 3);

    if (!topFaqs.length) {
      const answer = formatAssistantMessage(
        "I could not find this in college knowledge yet. Please contact the college office at cmrcollegeofeng@cmrcet.ac.in or call +91 8639112657.",
        { greet: isFirstTurn, followUp: true },
      );
      if (userKey && chatId) {
        try {
          repo.saveChatMessage({ userKey, chatId, role: "assistant", text: answer, meta: "" });
        } catch {
          // ignore
        }
      }
      return res.json({ answer, sources: [], mode: "fallback" });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    if (!apiKey) {
      const answer = formatAssistantMessage(topFaqs[0].answer, { greet: isFirstTurn, followUp: true });
      if (userKey && chatId) {
        try {
          repo.saveChatMessage({ userKey, chatId, role: "assistant", text: answer, meta: "" });
        } catch {
          // ignore
        }
      }
      return res.json({
        answer,
        sources: topFaqs.map((f) => ({ id: f.id, question: f.question, category: f.category })),
        mode: "retrieval-only",
      });
    }

    const context = topFaqs
      .map((faq, i) => `${i + 1}. Q: ${faq.question}\nA: ${faq.answer}`)
      .join("\n\n");

    const systemPrompt =
      "You are the official AI assistant for CMR College of Engineering & Technology (CMR CET). Keep a warm, friendly, supportive tone and respond positively while staying factual. Mirror the student's tone: if they are friendly/casual, be cheerful; if they are upset, be empathetic and solution-focused. Only greet (e.g., 'Hi!') if conversation_turn is 'first'. If conversation_turn is 'ongoing', do not start with a greeting; answer directly. Answer only using the provided college context. If context is insufficient, clearly say you do not know and suggest contacting cmrcollegeofeng@cmrcet.ac.in.";

    const tone = inferTone(question);
    const turn = isFirstTurn ? "first" : "ongoing";
    const userPrompt = `Student question: ${question}\nStudent tone: ${tone}\nConversation turn: ${turn}\n\nCollege context:\n${context}`;

    const answer = formatAssistantMessage(await callOpenAI({ apiKey, model, systemPrompt, userPrompt }), {
      greet: isFirstTurn,
      followUp: false,
    });

    if (userKey && chatId) {
      try {
        repo.saveChatMessage({ userKey, chatId, role: "assistant", text: answer, meta: "" });
      } catch {
        // ignore
      }
    }

    return res.json({
      answer,
      sources: topFaqs.map((f) => ({ id: f.id, question: f.question, category: f.category })),
      mode: "rag+llm",
    });
  } catch (error) {
    console.error("Chat error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/history/threads", createRateLimiter({ windowMs: 60_000, max: 60 }), (req, res) => {
  const userKey = String(req.query.userKey || "").trim();
  if (!userKey) return res.status(400).json({ error: "userKey is required" });
  try {
    return res.json({ threads: repo.listChatThreads({ userKey, limit: 50 }) });
  } catch {
    return res.json({ threads: [] });
  }
});

app.get("/api/history/messages", createRateLimiter({ windowMs: 60_000, max: 60 }), (req, res) => {
  const userKey = String(req.query.userKey || "").trim();
  const chatId = String(req.query.chatId || "").trim();
  if (!userKey || !chatId) return res.status(400).json({ error: "userKey and chatId are required" });
  try {
    return res.json({ messages: repo.listChatMessages({ userKey, chatId, limit: 300 }) });
  } catch {
    return res.json({ messages: [] });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
