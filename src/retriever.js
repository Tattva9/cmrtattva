const fs = require("fs");
const path = require("path");

const FAQ_PATH = path.join(__dirname, "..", "data", "faqs.json");
const FAQ_CSV_PATH = path.join(__dirname, "..", "data", "cmrcet_faq_10000.csv");

function normalize(text = "") {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function tokenize(text = "") {
  return normalize(text).split(" ").filter(Boolean);
}

function jaccardScore(aTokens, bTokens) {
  const a = new Set(aTokens);
  const b = new Set(bTokens);
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const token of a) {
    if (b.has(token)) intersection += 1;
  }
  const union = a.size + b.size - intersection;
  return union ? intersection / union : 0;
}

function loadFaqs() {
  return getCache().faqs;
}

function retrieveRelevantFaqs(question, limit = 3) {
  const { faqs, tokenLists } = getCache();
  const qTokens = tokenize(question);

  const ranked = [];
  for (let i = 0; i < faqs.length; i += 1) {
    const score = jaccardScore(qTokens, tokenLists[i]);
    if (score > 0) ranked.push({ ...faqs[i], score });
  }

  ranked.sort((a, b) => b.score - a.score);
  return ranked.slice(0, limit);
}

function parseCsvTwoColumns(csvText) {
  const rows = [];
  let i = 0;
  let field = "";
  let row = [];
  let inQuotes = false;

  function endField() {
    row.push(field);
    field = "";
  }

  function endRow() {
    rows.push(row);
    row = [];
  }

  while (i < csvText.length) {
    const ch = csvText[i];

    if (inQuotes) {
      if (ch === "\"") {
        const next = csvText[i + 1];
        if (next === "\"") {
          field += "\"";
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }

    if (ch === "\"") {
      inQuotes = true;
      i += 1;
      continue;
    }

    if (ch === ",") {
      endField();
      i += 1;
      continue;
    }

    if (ch === "\r") {
      i += 1;
      continue;
    }

    if (ch === "\n") {
      endField();
      endRow();
      i += 1;
      continue;
    }

    field += ch;
    i += 1;
  }

  if (field.length || row.length) {
    endField();
    endRow();
  }

  // Expect header: question,answer
  if (rows.length && rows[0].length >= 2) rows.shift();
  return rows
    .map((r) => ({ question: String(r[0] || "").trim(), answer: String(r[1] || "").trim() }))
    .filter((r) => r.question && r.answer);
}

let cached = null;

function buildCache() {
  const jsonRaw = fs.readFileSync(FAQ_PATH, "utf8");
  const fromJson = JSON.parse(jsonRaw);

  const merged = [];
  const seen = new Set();

  function addFaq(faq) {
    const key = normalize(faq.question || "");
    if (!key || seen.has(key)) return;
    seen.add(key);
    merged.push(faq);
  }

  fromJson.forEach(addFaq);

  if (fs.existsSync(FAQ_CSV_PATH)) {
    const csvRaw = fs.readFileSync(FAQ_CSV_PATH, "utf8");
    const rows = parseCsvTwoColumns(csvRaw);
    let nextId = Math.max(0, ...merged.map((f) => Number(f.id) || 0)) + 1;

    rows.forEach((r) => {
      addFaq({
        id: nextId++,
        category: "FAQ",
        question: r.question,
        answer: r.answer,
        tags: ["dataset"],
        source: "cmrcet_faq_10000.csv",
      });
    });
  }

  const tokenLists = merged.map((faq) => {
    const tags = Array.isArray(faq.tags) ? faq.tags.join(" ") : "";
    const sourceText = `${faq.question} ${faq.answer} ${faq.category || ""} ${tags}`;
    return tokenize(sourceText);
  });

  return { faqs: merged, tokenLists };
}

function getCache() {
  if (cached) return cached;
  cached = buildCache();
  return cached;
}

module.exports = {
  retrieveRelevantFaqs,
  loadFaqs,
};
