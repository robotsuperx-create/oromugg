/**
 * Small, explainable helpers that run in the browser:
 * - triage: a priority and a sentiment for each conversation, estimated from its status, how long the
 *   customer has waited, their rating and the words they used (the UI says it is an estimate);
 * - passages: matching a question or a reply against the workspace's help articles by shared words,
 *   for the suggested reply in the inbox and the highlighted sources in the playground.
 */
import type { ConvStatus } from "./data";

export type Priority = "urgent" | "high" | "normal" | "low";
export type Sentiment = "frustrated" | "neutral" | "happy";

const NEG = [
  "damaged", "broken", "bent", "dent", "not working", "doesn't work", "does not work", "wrong", "late",
  "lost", "missing", "angry", "terrible", "awful", "disappointed", "worst", "ridiculous", "unacceptable", "complaint",
  "cassé", "abîmé", "toujours pas", "déçu", "inadmissible", "retard",
  "مكسور", "متأخر", "سيء", "تأخر", "مهرّس", "مهرس", "ما وصلش", "ماوصلش", "عيّيت",
];
const POS = ["thanks", "thank you", "great", "perfect", "love", "awesome", "amazing", "brilliant", "merci", "parfait", "super", "génial", "شكرا", "شكرًا", "ممتاز", "مزيان", "الله يخليك"];

/** Whole-word matches for Latin words ("dent" is not in "student"); plain containment for Arabic script. */
const count = (text: string, words: string[]) => words.reduce((n, w) => {
  const hit = /^[\p{Script=Latin}\s'’-]+$/u.test(w) ? new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}])`, "u").test(text) : text.includes(w);
  return n + (hit ? 1 : 0);
}, 0);

export function sentimentOf(customerText: string, csat: number | null): Sentiment {
  if (csat != null && csat <= 2) return "frustrated";
  if (csat != null && csat >= 4) return "happy";
  const t = customerText.toLowerCase();
  const neg = count(t, NEG) + (/[!?]{2,}/.test(t) ? 1 : 0);
  const pos = count(t, POS);
  if (neg > pos) return "frustrated";
  if (pos > neg) return "happy";
  return "neutral";
}

export function priorityOf(status: ConvStatus, sentiment: Sentiment, waitingSince: string, now = Date.now()): Priority {
  if (status === "resolved") return "low";
  const waited = (now - new Date(waitingSince).getTime()) / 60_000;
  if (status === "needs_human") return waited > 15 || sentiment === "frustrated" ? "urgent" : "high";
  if (status === "human") return sentiment === "frustrated" ? "high" : "normal";
  return "normal";
}

/** The direction of a piece of text from its first strong letter (customer messages keep theirs in any layout). */
export function textDir(s: string | null | undefined): "ltr" | "rtl" | undefined {
  const m = (s ?? "").match(/[\p{Script=Latin}\p{Script=Arabic}\p{Script=Hebrew}]/u);
  return m ? (/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(m[0]) ? "rtl" : "ltr") : undefined;
}

export const PRIORITY_RANK: Record<Priority, number> = { urgent: 0, high: 1, normal: 2, low: 3 };

/* ------------------------------------------------------------------ words */
const STOP = new Set([
  // en
  "the", "and", "for", "with", "you", "your", "are", "can", "does", "how", "what", "which", "when", "where", "who", "why", "this", "that", "there", "have", "has",
  "had", "will", "would", "should", "could", "from", "into", "about", "after", "before", "they", "them", "our", "ours", "its", "it's", "i'm", "was", "were",
  "but", "not", "any", "all", "get", "got", "just", "also", "than", "then", "out", "off", "too", "very", "much", "many", "more", "some", "one", "need", "want",
  "hi", "hello", "please", "thanks", "thank", "do", "is", "my", "me", "it", "to", "of", "on", "in", "an", "be", "we", "us", "so", "if", "or", "at", "as", "by",
  // fr
  "les", "des", "une", "est", "pour", "avec", "dans", "sur", "pas", "que", "qui", "vous", "nous", "mon", "mes", "ma", "votre", "vos", "est-ce", "quoi", "comment",
  "quand", "combien", "il", "elle", "je", "j'ai", "du", "de", "la", "le", "et", "en", "un", "au", "aux", "ce", "se", "sa", "son", "ses", "bonjour", "merci",
  // ar / darija
  "في", "من", "على", "إلى", "عن", "هل", "ما", "ماذا", "كيف", "متى", "هذا", "هذه", "التي", "الذي", "واش", "شنو", "كيفاش", "فين", "ديال", "ديالي", "واحد", "شي",
]);

/** Lower-cased content words with a light stem (plural "s" dropped), for overlap scoring in any of the four languages. */
export function words(text: string): string[] {
  const out: string[] = [];
  for (const raw of text.toLowerCase().normalize("NFKC").match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []) {
    const w = raw.replace(/[’']s$/, "").replace(/[’']/g, "'");
    if (STOP.has(w)) continue;
    if (w.length < 3 && !/\d/.test(w)) continue;
    out.push(w.length > 4 && /[a-zà-ÿ]s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w);
  }
  return out;
}

const same = (a: string, b: string) => a === b || (a.length >= 5 && b.length >= 5 && (a.startsWith(b.slice(0, 5)) && b.startsWith(a.slice(0, 5))));

export const sentences = (text: string) => text.split(/(?<=[.!?؟])\s+/).map((s) => s.trim()).filter(Boolean);
export const paragraphs = (text: string) => text.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);

export type Article = { id: string; title: string; content: string };
export type Draft = { doc: Article; passage: number; quote: string; found: string[]; asked: string[] };

/**
 * The passage of the articles that shares the most words with the question, and its best one or two
 * sentences. `found` and `asked` are the key words, so the UI can say "3 of 4 key words found".
 */
export function draftFrom(question: string, docs: Article[]): Draft | null {
  const asked = [...new Set(words(question))];
  if (!asked.length) return null;
  type Best = { doc: Article; passage: number; sents: { s: string; hit: string[] }[]; found: string[]; score: number };
  const all: Best[] = [];
  for (const doc of docs) {
    const title = words(doc.title);
    const paras = paragraphs(doc.content);
    for (let pi = 0; pi < paras.length; pi++) {
      const sents = sentences(paras[pi]).map((s) => {
        const ws = words(s);
        return { s, hit: asked.filter((a) => ws.some((w) => same(a, w))) };
      });
      const found = asked.filter((a) => sents.some((x) => x.hit.includes(a)) || title.some((w) => same(a, w)));
      const score = found.length + sents.reduce((m, x) => Math.max(m, x.hit.length), 0) * 0.5;
      all.push({ doc, passage: pi, sents, found, score });
    }
  }
  const b = all.reduce<Best | null>((m, x) => (!m || x.score > m.score ? x : m), null);
  if (!b) return null;
  if (b.found.length === 0 || b.found.length / asked.length < 0.34) return null;
  const ranked = [...b.sents].map((x, i) => ({ ...x, i })).sort((x, y) => y.hit.length - x.hit.length || x.i - y.i);
  const pick = ranked.filter((x) => x.hit.length > 0).slice(0, 2).sort((x, y) => x.i - y.i);
  if (!pick.length) return null;
  return { doc: b.doc, passage: b.passage, quote: pick.map((x) => x.s).join(" "), found: b.found, asked };
}

/**
 * For each sentence of a reply, the sentence of the article it most likely came from (shared words),
 * so the playground can number them and highlight both sides.
 */
export function alignReply(reply: string, article: string): { reply: { text: string; ref: number | null }[]; source: { text: string; ref: number | null }[][] } {
  const paras = paragraphs(article).map((p) => sentences(p).map((text) => ({ text, ref: null as number | null, ws: words(text) })));
  let n = 0;
  const out = sentences(reply).map((text) => {
    const ws = words(text);
    if (ws.length < 2) return { text, ref: null };
    let best: { s: { text: string; ref: number | null; ws: string[] }; score: number } | null = null;
    for (const p of paras) for (const s of p) {
      const hit = ws.filter((w) => s.ws.some((x) => same(w, x))).length;
      const score = hit / Math.max(ws.length, 1);
      if (!best || score > best.score) best = { s, score };
    }
    if (!best || best.score < 0.45) return { text, ref: null };
    if (best.s.ref == null) best.s.ref = ++n;
    return { text, ref: best.s.ref };
  });
  return { reply: out, source: paras.map((p) => p.map(({ text, ref }) => ({ text, ref }))) };
}
