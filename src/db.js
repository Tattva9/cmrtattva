const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

function ensureDir(dirPath) {
  try {
    fs.mkdirSync(dirPath, { recursive: true });
  } catch {
    // ignore
  }
}

function openDb() {
  const dataDir = path.join(__dirname, "..", "data");
  ensureDir(dataDir);
  const dbPath = path.join(dataDir, "app.db");
  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  return db;
}

function migrate(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      at TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      ip TEXT,
      ua TEXT
    );

    CREATE TABLE IF NOT EXISTS analytics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      at TEXT NOT NULL,
      event TEXT NOT NULL,
      path TEXT,
      meta_json TEXT,
      ip TEXT
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      at INTEGER NOT NULL,
      user_key TEXT NOT NULL,
      chat_id TEXT NOT NULL,
      role TEXT NOT NULL,
      text TEXT NOT NULL,
      meta TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_enquiries_at ON enquiries(at);
    CREATE INDEX IF NOT EXISTS idx_analytics_at ON analytics(at);
    CREATE INDEX IF NOT EXISTS idx_chat_user_chat ON chat_messages(user_key, chat_id, at);
  `);
}

function initDb() {
  const db = openDb();
  migrate(db);
  return db;
}

function safeJsonStringify(value) {
  try {
    return JSON.stringify(value || {});
  } catch {
    return "{}";
  }
}

function createRepo(db) {
  const insertEnquiry = db.prepare(`
    INSERT INTO enquiries(at, name, email, subject, message, ip, ua)
    VALUES (@at, @name, @email, @subject, @message, @ip, @ua)
  `);

  const listEnquiries = db.prepare(`
    SELECT id, at, name, email, subject, message
    FROM enquiries
    ORDER BY id DESC
    LIMIT @limit
  `);

  const insertAnalytics = db.prepare(`
    INSERT INTO analytics(at, event, path, meta_json, ip)
    VALUES (@at, @event, @path, @meta_json, @ip)
  `);

  const listAnalytics = db.prepare(`
    SELECT id, at, event, path, meta_json
    FROM analytics
    ORDER BY id DESC
    LIMIT @limit
  `);

  const analyticsTotals = db.prepare(`
    SELECT
      COUNT(*) AS total_events,
      COUNT(DISTINCT CASE WHEN COALESCE(path, '') <> '' THEN path END) AS unique_paths,
      COUNT(DISTINCT substr(at, 1, 10)) AS active_days
    FROM analytics
    WHERE at >= @since
  `);

  const analyticsByEvent = db.prepare(`
    SELECT event, COUNT(*) AS count
    FROM analytics
    WHERE at >= @since
    GROUP BY event
    ORDER BY count DESC, event ASC
    LIMIT @limit
  `);

  const analyticsByPath = db.prepare(`
    SELECT path, COUNT(*) AS count
    FROM analytics
    WHERE at >= @since AND COALESCE(path, '') <> ''
    GROUP BY path
    ORDER BY count DESC, path ASC
    LIMIT @limit
  `);

  const analyticsDaily = db.prepare(`
    SELECT substr(at, 1, 10) AS day, COUNT(*) AS count
    FROM analytics
    WHERE at >= @since
    GROUP BY substr(at, 1, 10)
    ORDER BY day ASC
    LIMIT @limit
  `);

  const insertChatMessage = db.prepare(`
    INSERT INTO chat_messages(at, user_key, chat_id, role, text, meta)
    VALUES (@at, @user_key, @chat_id, @role, @text, @meta)
  `);

  const listChatThreads = db.prepare(`
    SELECT chat_id, MAX(at) AS last_at,
      (SELECT text FROM chat_messages m2 WHERE m2.user_key = m.user_key AND m2.chat_id = m.chat_id AND m2.role='user' ORDER BY at ASC LIMIT 1) AS first_user_text
    FROM chat_messages m
    WHERE user_key = @user_key
    GROUP BY chat_id
    ORDER BY last_at DESC
    LIMIT @limit
  `);

  const listChatMessages = db.prepare(`
    SELECT at, role, text, meta
    FROM chat_messages
    WHERE user_key = @user_key AND chat_id = @chat_id
    ORDER BY at ASC
    LIMIT @limit
  `);

  const chatTotals = db.prepare(`
    SELECT
      COUNT(DISTINCT chat_id) AS total_threads,
      COUNT(DISTINCT user_key) AS total_users
    FROM chat_messages
    WHERE at >= @since_ms
  `);

  const topQuestions = db.prepare(`
    SELECT
      LOWER(TRIM(text)) AS question_key,
      MIN(TRIM(text)) AS sample_text,
      COUNT(*) AS count
    FROM chat_messages
    WHERE role = 'user'
      AND at >= @since_ms
      AND LENGTH(TRIM(text)) >= 8
    GROUP BY question_key
    ORDER BY count DESC, MAX(at) DESC
    LIMIT @limit
  `);

  return {
    saveEnquiry(entry) {
      insertEnquiry.run(entry);
    },
    listEnquiries(limit) {
      return listEnquiries.all({ limit });
    },
    saveAnalytics(entry) {
      insertAnalytics.run(entry);
    },
    listAnalytics(limit) {
      const rows = listAnalytics.all({ limit });
      return rows.map((r) => ({ ...r, meta: (() => { try { return JSON.parse(r.meta_json || "{}"); } catch { return {}; } })() }));
    },
    getAnalyticsSummary({ days = 7, topLimit = 8 } = {}) {
      const safeDays = Math.max(1, Math.min(90, Number(days) || 7));
      const safeLimit = Math.max(1, Math.min(20, Number(topLimit) || 8));
      const sinceDate = new Date(Date.now() - safeDays * 24 * 60 * 60 * 1000).toISOString();
      const sinceMs = Date.now() - safeDays * 24 * 60 * 60 * 1000;

      const totals = analyticsTotals.get({ since: sinceDate }) || {};
      const chat = chatTotals.get({ since_ms: sinceMs }) || {};

      return {
        rangeDays: safeDays,
        totals: {
          events: Number(totals.total_events || 0),
          pages: Number(totals.unique_paths || 0),
          activeDays: Number(totals.active_days || 0),
          chatThreads: Number(chat.total_threads || 0),
          studentUsers: Number(chat.total_users || 0),
        },
        topEvents: analyticsByEvent.all({ since: sinceDate, limit: safeLimit }).map((row) => ({
          label: String(row.event || "unknown"),
          count: Number(row.count || 0),
        })),
        topPaths: analyticsByPath.all({ since: sinceDate, limit: safeLimit }).map((row) => ({
          label: String(row.path || "/"),
          count: Number(row.count || 0),
        })),
        dailyTraffic: analyticsDaily.all({ since: sinceDate, limit: Math.max(safeDays, 7) }).map((row) => ({
          day: String(row.day || ""),
          count: Number(row.count || 0),
        })),
        topQuestions: topQuestions.all({ since_ms: sinceMs, limit: safeLimit }).map((row) => ({
          text: String(row.sample_text || row.question_key || "").trim(),
          count: Number(row.count || 0),
        })),
      };
    },
    saveChatMessage({ userKey, chatId, role, text, meta }) {
      insertChatMessage.run({
        at: Date.now(),
        user_key: userKey,
        chat_id: chatId,
        role,
        text,
        meta: meta || "",
      });
    },
    listChatThreads({ userKey, limit }) {
      const rows = listChatThreads.all({ user_key: userKey, limit });
      return rows.map((r) => ({
        chatId: r.chat_id,
        lastAt: Number(r.last_at) || 0,
        title: String(r.first_user_text || "Conversation").slice(0, 60),
      }));
    },
    listChatMessages({ userKey, chatId, limit }) {
      return listChatMessages.all({ user_key: userKey, chat_id: chatId, limit }).map((m) => ({
        at: m.at,
        role: m.role,
        text: m.text,
        meta: m.meta || "",
      }));
    },
    safeJsonStringify,
  };
}

module.exports = {
  initDb,
  createRepo,
  safeJsonStringify,
};
