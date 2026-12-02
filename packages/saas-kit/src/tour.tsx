"use client";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type { Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M } from "./messages";

export type TourStep = { path: string; target: string; title: Tx; body: Tx };

/**
 * First-visit guided tour: a soft spotlight on one element at a time, with a short note.
 * Steps can live on different pages; the tour navigates between them.
 * Shown once per browser (remembered in localStorage), and can be skipped at any step.
 */
export function Tour({ steps, storageKey }: { steps: TourStep[]; storageKey: string }) {
  const path = usePathname();
  const router = useRouter();
  const { tx, num, rtl } = useI18n();
  const [i, setI] = useState<number | null>(null);
  const [box, setBox] = useState<DOMRect | null>(null);

  useEffect(() => {
    try { if (!localStorage.getItem(storageKey)) setI(0); } catch { /* storage blocked: skip the tour */ }
  }, [storageKey]);

  const finish = useCallback(() => {
    try { localStorage.setItem(storageKey, "done"); } catch { /* ignore */ }
    setI(null);
  }, [storageKey]);

  const step = i === null ? null : steps[i];

  // go to the step's page, then find its element (it may render after data loads)
  useEffect(() => {
    if (!step) return;
    if (path !== step.path) { router.push(step.path); return; }
    let tries = 0;
    let raf = 0;
    const find = () => {
      const el = document.querySelector<HTMLElement>(step.target);
      if (el) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
        setTimeout(() => { const r = el.getBoundingClientRect(); setBox(r.right <= 0 || r.left >= innerWidth || r.width === 0 ? null : r); }, 350);
      } else if (tries++ < 60) raf = window.setTimeout(find, 100);
      else setBox(null);
    };
    setBox(null);
    find();
    return () => clearTimeout(raf);
  }, [step, path, router]);

  useLayoutEffect(() => {
    if (!step) return;
    const update = () => { const el = document.querySelector(step.target); if (!el) return; const r = el.getBoundingClientRect(); setBox(r.right <= 0 || r.left >= innerWidth || r.width === 0 ? null : r); };
    addEventListener("resize", update);
    addEventListener("scroll", update, true);
    return () => { removeEventListener("resize", update); removeEventListener("scroll", update, true); };
  }, [step]);

  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [i, finish]);

  if (!step || i === null) return null;
  const pad = 8;
  const last = i === steps.length - 1;
  const below = box ? box.bottom + 200 < innerHeight : true;
  const above = box ? box.top - 200 > 0 : false;
  // the card lines up with the start edge of the target: its left edge in English, its right edge in Arabic
  const left = box ? Math.min(Math.max(12, rtl ? box.right - 340 : box.left), innerWidth - 352) : 0;
  const cardStyle: React.CSSProperties = !box
    ? { top: "50%", left: "50%", transform: "translate(-50%, -50%)" }
    : below
      ? { top: box.bottom + pad + 12, left }
      : above
        ? { top: box.top - pad - 12, left, transform: "translateY(-100%)" }
        : { top: Math.max(12, box.top + 16), left: Math.min(innerWidth - 352, Math.max(12, rtl ? box.left + 16 : box.right - 356)) }; // large target: float inside it

  return (
    <div className="k-tour" role="dialog" aria-modal="true" aria-labelledby="k-tour-t">
      <div
        className="k-tour-spot"
        style={box ? { top: box.top - pad, left: box.left - pad, width: box.width + pad * 2, height: box.height + pad * 2 } : { top: "50%", left: "50%", width: 0, height: 0 }}
      />
      <div className="k-tour-card" style={cardStyle}>
        <p className="k-tour-n">{num(i + 1)} / {num(steps.length)}</p>
        <h2 id="k-tour-t">{tx(step.title)}</h2>
        <p>{tx(step.body)}</p>
        <div className="k-tour-actions">
          <button className="k-link" onClick={finish}>{tx(M.skipTour)}</button>
          <span>
            {i > 0 && <button className="k-btn k-btn-ghost k-btn-sm" onClick={() => setI(i - 1)}>{tx(M.back)}</button>}
            <button className="k-btn k-btn-primary k-btn-sm" autoFocus onClick={() => (last ? finish() : setI(i + 1))}>{tx(last ? M.startExploring : M.next)}</button>
          </span>
        </div>
      </div>
    </div>
  );
}
