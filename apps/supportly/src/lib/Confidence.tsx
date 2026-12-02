"use client";
import { useI18n } from "@orom/saas-kit";
import { C } from "./copy";

/** Where a score sits on the meter: the useful range of match scores is 50–100%. */
export const meterPos = (v: number) => Math.max(0, Math.min(100, ((v - 0.5) / 0.5) * 100));

/**
 * Match score meter: how closely a question matched the help articles, with the hand-off level
 * marked on the track. Indigo above the level (it answers), slate below it (it hands off).
 */
export function Confidence({ value, threshold, size = "sm" }: { value: number; threshold?: number; size?: "sm" | "lg" }) {
  const { tx, num } = useI18n();
  const below = threshold != null && value < threshold;
  return (
    <span className={`conf conf-${size}`} data-below={below || undefined} title={tx(C.confidenceHelp)}>
      <span className="conf-track" aria-hidden>
        <span className="conf-fill" style={{ width: `${meterPos(value)}%` }} />
        {threshold != null && <span className="conf-mark" style={{ insetInlineStart: `${meterPos(threshold)}%` }} />}
      </span>
      <span className="conf-n">{tx(C.match, { p: num(value, { style: "percent", maximumFractionDigits: 0 }) })}</span>
    </span>
  );
}
