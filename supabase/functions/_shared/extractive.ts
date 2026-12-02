export type Hit = { id: number; document_id: string; title: string; content: string; similarity: number };

const STOP = new Set("a an the is are was were be to of and or in on at for with my me i you your do does did can could how what when where which who why it this that there have has will would should from by as about any our we us if not don dont it's im i'm get need take takes took long".split(" "));
const SYN: Record<string, string> = {
  uk: "kingdom", britain: "kingdom", england: "kingdom", usa: "states", america: "states",
  europe: "eu", european: "eu", germany: "eu", france: "eu", spain: "eu", italy: "eu", netherlands: "eu",
  delivery: "ship", deliver: "ship", deliveries: "ship", arrive: "ship", shipping: "ship", ships: "ship",
  cost: "price", costs: "price", much: "price", fee: "price", fees: "price", pay: "payment", paypal: "paypal",
  refund: "return", money: "refund", charge: "charg", charging: "charg", charges: "charg", charger: "charg",
  size: "siz", sizes: "siz", tall: "siz", height: "siz", cm: "siz",
  guarantee: "warranty", broken: "warranty", defect: "warranty", instalment: "financ", instalments: "financ",
  installments: "financ", installment: "financ", financing: "financ", flight: "plane", fly: "plane", airplane: "plane",
  airline: "plane", airlines: "plane", stuck: "delay", moved: "delay", updated: "delay", delayed: "delay", late: "delay", lost: "delay", tracking: "track", where: "track",
  like: "return", send: "return", back: "return", bikes: "bike", "e-bike": "bike",
};
const stem = (w: string) => {
  const m = w.match(/^(.{4,}?)(ings?|ed|es|s)$/);
  return m ? m[1].replace(/([b-df-hj-np-tv-z])\1$/, "$1") : w;
};
const words = (s: string) =>
  (s.toLowerCase().replace(/e-bike/g, "bike").match(/[a-z0-9]+/g) ?? [])
    .filter((w) => !STOP.has(w) && w.length > 1).map((w) => SYN[w] ?? stem(w));
const sentencesOf = (p: string) => p.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/).map((s) => s.trim()).filter(Boolean);
/** IDF-weighted overlap of unique query terms, normalised by text length. */
const overlapWith = (idf: Map<string, number>) => (q: Set<string>, text: string) => {
  const w = words(text);
  if (!w.length) return 0;
  let s = 0;
  for (const x of new Set(w)) if (q.has(x)) s += idf.get(x) ?? 1;
  return s / Math.sqrt(w.length);
};

/** Free fallback: answers from the retrieved text only (FAQ-aware sentence ranking). */
export function extractive(question: string, hits: Hit[]): string {
  const q = new Set(words(question));
  const ql = question.toLowerCase();
  const wantsTime = /how long|how many (days|hours|weeks)|when will|how fast|how quick/.test(ql);
  const wantsPrice = /how much|cost|price|fee/.test(ql);
  // term rarity across the retrieved text: "express" matters more than "shipping"
  const units = hits.slice(0, 3).flatMap((h) => sentencesOf(h.content.split("\n").slice(1).join(" ")));
  const df = new Map<string, number>();
  for (const u of units) for (const x of new Set(words(u))) df.set(x, (df.get(x) ?? 0) + 1);
  const idf = new Map([...df].map(([k, v]) => [k, Math.log(1 + units.length / v) / Math.log(1 + units.length / 2)]));
  const overlap = overlapWith(idf);
  const qWeight = [...q].reduce((a, x) => a + (idf.get(x) ?? 0.5), 0) || 1;
  /** share of the (rarity-weighted) question that a FAQ heading covers */
  const coverage = (text: string) => {
    let s = 0;
    for (const x of new Set(words(text))) if (q.has(x)) s += idf.get(x) ?? 0.5;
    return s / qWeight;
  };
  type Cand = { text: string; score: number };
  const cands: Cand[] = [];
  hits.slice(0, 3).forEach((h, hi) => {
    const prior = (h.similarity - hits[0].similarity) * 6 - hi * 0.05;
    const body = h.content.split("\n").slice(1).join("\n");
    for (const para of body.split(/\n\s*\n/)) {
      // FAQ pair: "Question? Answer." or a customer-voice heading like "My order arrived damaged. ..."
      const m = para.match(/^([^?]{5,160}\?)\s+([\s\S]+)$/) ?? para.match(/^((?:My|I|I'm|I've)\b[^.!?]{3,70}[.!])\s+([\s\S]+)$/);
      if (m) {
        // FAQ pair: match against the question, answer with its first sentences.
        const ans = sentencesOf(m[2]);
        let score = coverage(m[1]) * 1.6 + overlap(q, m[2]) * 0.6 + prior;
        if (wantsTime && /\d+(\.\d+)?\s*(hours|days|minutes|weeks)/i.test(m[2])) score += 0.3;
        if (wantsPrice && /\$\s?\d/.test(m[2])) score += 0.3;
        cands.push({ text: ans.slice(0, 2).join(" "), score });
      } else {
        const ss = sentencesOf(para);
        // whole short paragraph keeps its subject (e.g. "Lumen Trail: ... Sizes S, M, L")
        if (ss.length > 1 && para.length <= 320) {
          let ps = overlap(q, para) * 1.15 + prior;
          if (wantsTime && /\d+\s*(to \d+\s*)?(business )?(days|hours|weeks|minutes)/i.test(para)) ps += 0.3;
          if (wantsPrice && /\$\s?\d/.test(para)) ps += 0.3;
          cands.push({ text: para, score: ps });
        }
        ss.forEach((s, i) => {
          let score = overlap(q, s) + prior;
          if (wantsTime && /\d+\s*(to \d+\s*)?(business )?(days|hours|weeks|minutes)/i.test(s)) score += 0.4;
          if (wantsPrice && /\$\s?\d/.test(s)) score += 0.4;
          // keep the following sentence when it continues the same point
          const next = ss[i + 1] && overlap(q, ss[i + 1]) > 0.25 ? " " + ss[i + 1] : "";
          cands.push({ text: s + next, score });
        });
      }
    }
  });
  cands.sort((a, b) => b.score - a.score);
  if (!cands.length || cands[0].score < 0.25) return "";
  return cands[0].text.replace(/\s+/g, " ").trim();
}
