import type { ReactNode } from "react";

/**
 * Splits a sentence into masked words so each one can rise into view on its own
 * (see .cn-words in cine.css). `accent` wraps the matching words in <em>.
 */
export function Words({ text, accent, delay = 0, className = "" }: { text: string; accent?: string; delay?: number; className?: string }) {
  const accentWords = new Set((accent ?? "").split(" ").filter(Boolean));
  const out: ReactNode[] = [];
  text.split(" ").forEach((w, i) => {
    const inner = accentWords.has(w.replace(/[.,!?]/g, "")) ? <em>{w}</em> : w;
    out.push(<span className="w" key={i} style={{ ["--i" as string]: i + delay }}><span>{inner}</span></span>, " ");
  });
  return <span className={`cn-words ${className}`}>{out}</span>;
}
