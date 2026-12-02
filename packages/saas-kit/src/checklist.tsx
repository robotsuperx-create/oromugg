"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M, P } from "./messages";
import { useLocalStore } from "./store";

export type Step = { id: string; label: Tx; detail: Tx; done: boolean; href?: string; action?: () => void; cta?: Tx };

/** A short "get started" list whose steps tick themselves off from real activity. Can be hidden. */
export function GettingStarted({ app, title = M.getToKnow, steps }: { app: string; title?: Tx; steps: Step[] }) {
  const { tx, plural, num } = useI18n();
  const [hidden, setHidden] = useLocalStore<boolean>(`${app}-checklist-hidden`, false);
  const [open, setOpen] = useState(true);
  useEffect(() => { if (matchMedia("(max-width: 640px)").matches) setOpen(false); }, []);
  if (hidden) return null;
  const done = steps.filter((s) => s.done).length;
  const all = done === steps.length;
  const next = steps.find((s) => !s.done);
  return (
    <section className="k-panel k-check" aria-label={tx(title)}>
      <header className="k-check-head">
        <div className="k-check-ring" style={{ ["--p" as string]: done / steps.length }} aria-hidden><span dir="ltr">{num(done)}/{num(steps.length)}</span></div>
        <div>
          <h2>{all ? tx(M.seenEssentials) : tx(title)}</h2>
          <p>{all ? tx(M.allStepsDone) : `${plural(steps.length - done, P.stepsLeft)} ${tx(M.ticksItself)}`}</p>
        </div>
        <span className="k-check-btns">
          <button type="button" className="k-link" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{tx(open ? M.collapse : M.showSteps)}</button>
          <button type="button" className="k-link" onClick={() => setHidden(true)}>{tx(M.hide)}</button>
        </span>
      </header>
      <ol className="k-check-list" hidden={!open}>
        {steps.map((s) => (
          <li key={s.id} data-done={s.done || undefined} data-next={s === next || undefined}>
            <span className="k-check-box" aria-hidden>
              {s.done && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
            </span>
            <span className="k-check-text">
              <strong>{tx(s.label)}</strong>
              <small>{tx(s.detail)}</small>
            </span>
            <span className="k-sr">{tx(s.done ? M.stepDone : M.stepNotDone)}</span>
            {!s.done && (s.href ? <Link href={s.href} className="k-check-cta">{tx(s.cta ?? M.start)}</Link> : s.action ? <button type="button" className="k-check-cta" onClick={s.action}>{tx(s.cta ?? M.start)}</button> : null)}
          </li>
        ))}
      </ol>
    </section>
  );
}
