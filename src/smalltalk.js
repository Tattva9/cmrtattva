const fs = require("fs");
const path = require("path");

const SMALLTALK_PATH = path.join(__dirname, "..", "data", "smalltalk.json");

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalize(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function loadSmalltalk() {
  const raw = fs.readFileSync(SMALLTALK_PATH, "utf8");
  const parsed = JSON.parse(raw);
  const intents = Array.isArray(parsed?.intents) ? parsed.intents : [];
  return intents
    .map((intent) => ({
      id: String(intent.id || "").trim(),
      patterns: Array.isArray(intent.patterns) ? intent.patterns.map((p) => normalize(p)).filter(Boolean) : [],
      responses: Array.isArray(intent.responses) ? intent.responses.map((r) => String(r).trim()).filter(Boolean) : [],
    }))
    .filter((intent) => intent.id && intent.patterns.length && intent.responses.length);
}

let cachedIntents = null;

function getIntents() {
  if (cachedIntents) return cachedIntents;
  cachedIntents = loadSmalltalk();
  return cachedIntents;
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function matchesPattern(normalizedQuestion, normalizedPattern) {
  const re = new RegExp(`\\b${escapeRegExp(normalizedPattern).replace(/\\s+/g, "\\\\s+")}\\b`, "i");
  return re.test(normalizedQuestion);
}

function matchSmalltalk(question) {
  const normalizedQuestion = normalize(question);
  if (!normalizedQuestion) return null;

  for (const intent of getIntents()) {
    for (const pattern of intent.patterns) {
      if (matchesPattern(normalizedQuestion, pattern)) {
        return { intent: intent.id, answer: pick(intent.responses) };
      }
    }
  }

  return null;
}

module.exports = { matchSmalltalk };

