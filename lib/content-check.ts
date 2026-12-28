// Stops the build if a page is missing its FAQs, a source link is unused, or two place pages read alike.
import { POSTS } from "./blog";
import { citedIds } from "./blog/helpers";
import { FAQS } from "./faqs";
import type { Faq } from "./faqs/types";
import { PLACES, placeHref, placeTitle, type Place } from "./places";
import { ROUTES } from "./routes";
import { SERVICES, serviceHref } from "./services";

const FAQ_COUNT = 10;
const MIN_POSTS = 10;
// Place pages may share words, but not whole sentences, and only a small share of their phrasing.
const SHARED_SENTENCE_WORDS = 8;
const MAX_OVERLAP = 0.08;
// No money figures or price talk anywhere in the site's own copy.
const PRICE_WORDS = /\b(price[ds]?|pricing|budgets?|fees?|rate card)\b|[₹$€£]\s?\d/i;

const normalise = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const placeText = (p: Place) =>
  [p.headline, p.description, p.intro, p.rules, ...p.industries.flatMap((i) => [i.name, i.need]), ...p.faqs.flatMap((f) => [f.q, f.a])];

function shingles(text: string, size = 4) {
  const words = normalise(text).split(" ");
  const set = new Set<string>();
  for (let i = 0; i + size <= words.length; i++) set.add(words.slice(i, i + size).join(" "));
  return set;
}

function placeProblems(problems: string[]) {
  const sentences = new Map<string, string>();
  for (const p of PLACES) {
    const where = placeHref(p);
    if (placeTitle(p).length > 60) problems.push(`${where}: title is over 60 characters`);
    if (p.description.length < 70 || p.description.length > 165) problems.push(`${where}: description is ${p.description.length} characters`);
    const markers = [...p.rules.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));
    for (const n of markers) if (n < 1 || n > p.sources.length) problems.push(`${where}: cites [${n}] but has no such source`);
    p.sources.forEach((s, i) => {
      if (!markers.includes(i + 1)) problems.push(`${where}: source "${s.title}" is never cited`);
    });
    for (const sentence of placeText(p).flatMap((t) => t.split(/(?<=[.!?])\s+/))) {
      const key = normalise(sentence);
      if (key.split(" ").length < SHARED_SENTENCE_WORDS) continue;
      const other = sentences.get(key);
      if (other && other !== where) problems.push(`${where}: shares the sentence "${sentence}" with ${other}`);
      sentences.set(key, where);
    }
  }

  const sets = PLACES.map((p) => shingles(placeText(p).join(" ")));
  for (let a = 0; a < sets.length; a++) {
    for (let b = a + 1; b < sets.length; b++) {
      let shared = 0;
      for (const s of sets[a]) if (sets[b].has(s)) shared++;
      const overlap = shared / (sets[a].size + sets[b].size - shared);
      if (overlap > MAX_OVERLAP) problems.push(`${placeHref(PLACES[a])} and ${placeHref(PLACES[b])} read too alike (${overlap.toFixed(2)})`);
    }
  }
}

export function contentProblems(): string[] {
  const problems: string[] = [];
  const seen = new Map<string, string>();

  const checkFaqs = (where: string, faqs: Faq[] | undefined) => {
    if (!faqs) return problems.push(`${where}: no FAQs`);
    if (faqs.length !== FAQ_COUNT) problems.push(`${where}: ${faqs.length} FAQs, expected ${FAQ_COUNT}`);
    for (const f of faqs) {
      const key = normalise(f.q);
      const other = seen.get(key);
      if (other) problems.push(`${where}: question "${f.q}" repeats one on ${other}`);
      seen.set(key, where);
      if (PRICE_WORDS.test(`${f.q} ${f.a}`)) problems.push(`${where}: price wording in "${f.q}"`);
    }
  };

  const postPaths = new Set(POSTS.map((p) => `/blog/${p.slug}`));
  for (const route of ROUTES) if (!postPaths.has(route.path)) checkFaqs(route.path, FAQS[route.path]);

  // the five services share one page, and each section of it keeps its own ten questions
  const sections = SERVICES.map((s) => serviceHref(s.slug));
  for (const section of sections) checkFaqs(section, FAQS[section]);

  const known = new Set([...ROUTES.map((r) => r.path), ...sections]);
  for (const key of Object.keys(FAQS)) if (!known.has(key)) problems.push(`FAQs written for ${key}, which is not a page`);

  placeProblems(problems);

  if (POSTS.length < MIN_POSTS) problems.push(`Only ${POSTS.length} blog posts, need ${MIN_POSTS}`);
  if (new Set(POSTS.map((p) => p.slug)).size !== POSTS.length) problems.push("Two blog posts share a slug");

  for (const post of POSTS) {
    const where = `/blog/${post.slug}`;
    checkFaqs(where, post.faqs);
    if (!post.sources.length) problems.push(`${where}: no sources`);
    const ids = new Set(post.sources.map((s) => s.id));
    const text = [...post.body.map((b) => ("text" in b ? b.text : b.items.join(" "))), ...post.faqs.map((f) => f.a)].join(" ");
    const cited = new Set(citedIds(text));
    for (const id of cited) if (!ids.has(id)) problems.push(`${where}: cites [${id}] but has no such source`);
    for (const id of ids) if (!cited.has(id)) problems.push(`${where}: source [${id}] is never cited`);
    for (const s of post.sources) if (!s.url.startsWith("https://")) problems.push(`${where}: source [${s.id}] has no https link`);
  }

  return problems;
}

export function assertContent() {
  const problems = contentProblems();
  if (problems.length) throw new Error(`Content check failed:\n- ${problems.join("\n- ")}`);
}
