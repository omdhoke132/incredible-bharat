// Shared retrieval logic for the Incredible Bharat AI Guide.
// Ported from server/server.cjs so the guide can run as Vercel functions.
import states from "../src/data/states/index.js";

export const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

export function aiConfigured() {
  return Boolean(process.env.GROQ_API_KEY);
}

const CATEGORY_LABELS = {
  heritage: "Heritage",
  festivals: "Festival",
  traditions: "Tradition",
  music: "Music",
  instruments: "Musical instrument",
  arts: "Art",
  crafts: "Craft",
  textiles: "Textile tradition",
  cuisine: "Cuisine",
  communities: "Community",
  languages: "Language",
  culturalPlaces: "Cultural place",
  institutions: "Cultural institution",
  literature: "Literature",
  knowledgeHeritage: "Traditional knowledge"
};

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "from", "that", "this", "what", "which",
  "who", "when", "where", "why", "how", "tell", "about", "show", "give",
  "me", "you", "your", "are", "was", "were", "is", "it", "its", "can",
  "could", "would", "should", "please", "some", "more", "most", "important",
  "india", "indian", "culture", "cultural", "explore", "special", "known", "know", "explain", "describe",
  "into", "from", "have", "has", "had", "their", "they", "them", "there"
]);

function getTerms(question) {
  return [...new Set(
    question.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || []
  )].filter((term) => term.length > 2 && !STOP_WORDS.has(term));
}

function normalizeSource(source) {
  if (!source || typeof source !== "object") return null;
  const title = String(source.title || source.name || "Regional reference").trim();
  const url = typeof source.url === "string" ? source.url.trim() : "";
  if (!/^https?:\/\//i.test(url)) return null;
  return { title, url };
}

function normalizeUnesco(value) {
  if (value === true) return "UNESCO World Heritage";
  if (value === false || value == null) return null;

  const text = String(value).trim();
  const key = text.toLocaleLowerCase().replace(/[ _]+/g, "-");
  if (!text || ["none", "false", "no", "not-listed", "n/a", "na", "null"].includes(key)) {
    return null;
  }
  if (["world-heritage", "unesco-world-heritage"].includes(key)) {
    return "UNESCO World Heritage";
  }
  return text;
}

export async function retrieveCulture(question) {
  const terms = getTerms(question);
  if (!terms.length) return { records: [], sources: [] };

  const records = [];
  for (const state of states) {
    if (!state || !state.name) continue;
    for (const [categoryKey, categoryLabel] of Object.entries(CATEGORY_LABELS)) {
      const rawItems = Array.isArray(state[categoryKey]) ? state[categoryKey] : [];
      const items = categoryKey === "languages"
        ? rawItems.map((value) => typeof value === "string"
          ? { name: value, description: `Listed among the languages associated with ${state.name}.` }
          : value)
        : rawItems;
      for (const item of items) {
        if (!item || typeof item !== "object") continue;
        const name = String(item.name || item.title || "");
        const description = String(item.description || item.significance || "").trim();
        // Do not let name-only records act as factual context for generated answers.
        if (!description) continue;
        const detailText = [
          name, description, item.significance, categoryKey, categoryLabel,
          item.category, item.type, item.location, item.city, item.period,
          item.era, item.region,
          ...(Array.isArray(item.tags) ? item.tags : [])
        ].filter(Boolean).join(" ").toLocaleLowerCase();
        let score = 0;
        for (const rawTerm of terms) {
          const term = rawTerm.endsWith("s") ? rawTerm.slice(0, -1) : rawTerm;
          if (name.toLocaleLowerCase().includes(rawTerm) || name.toLocaleLowerCase().includes(term)) score += 5;
          else if (String(state.name).toLocaleLowerCase().includes(rawTerm) || String(state.name).toLocaleLowerCase().includes(term)) score += 4;
          else if (
            categoryKey.toLocaleLowerCase().includes(rawTerm) ||
            categoryKey.toLocaleLowerCase().includes(term) ||
            categoryLabel.toLocaleLowerCase().includes(rawTerm) ||
            categoryLabel.toLocaleLowerCase().includes(term) ||
            String(item.category || item.type || "").toLocaleLowerCase().includes(rawTerm) ||
            String(item.category || item.type || "").toLocaleLowerCase().includes(term)
          ) score += 3;
          else if (detailText.includes(rawTerm) || detailText.includes(term)) score += 1;
        }
        if (score > 0) {
          records.push({
            score,
            name: name || "Unnamed entry",
            state: state.name,
            category: categoryLabel,
            description: description.slice(0, 650),
            significance: String(item.significance || "").slice(0, 400),
            period: String(item.period || item.era || ""),
            location: String(item.location || item.city || ""),
            image: String(item.image || ""),
            unesco: normalizeUnesco(item.unesco ?? item.unescoStatus)
          });
        }
      }
    }
  }

  records.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  const selected = records.slice(0, 6).map((entry) => {
    const item = { ...entry };
    delete item.score;
    return item;
  });
  const matchedStates = new Set(selected.map((item) => item.state));
  const sources = [];
  const seenUrls = new Set();

  for (const state of states) {
    if (!matchedStates.has(state.name) || !Array.isArray(state.sources)) continue;
    for (const raw of state.sources) {
      const source = normalizeSource(raw);
      if (source && !seenUrls.has(source.url)) {
        seenUrls.add(source.url);
        sources.push({ ...source, state: state.name });
      }
      if (sources.length >= 8) break;
    }
    if (sources.length >= 8) break;
  }

  return { records: selected, sources };
}
