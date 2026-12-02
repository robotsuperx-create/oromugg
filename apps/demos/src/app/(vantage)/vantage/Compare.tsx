"use client";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import type { ChangeTag } from "./data";

type Stamp = { label: Tx; date: Tx; time: string; sat: string; pass: string };

/**
 * Two passes over the same frame with a divider you can drag. Left of the divider is the earlier
 * capture, right of it the later one; the change tags belong to the later capture and appear as the
 * divider uncovers them. The range input carries the keyboard and screen-reader interaction.
 * Right to left the frame stays as it is (it is a picture of the ground), so the slider keeps left-to-right.
 */
export function Compare({ before, after, tags, stamps }: { before: ReactNode; after: ReactNode; tags: ChangeTag[]; stamps: { before: Stamp; after: Stamp } }) {
  const { t } = useI18n();
  const [pos, setPos] = useState(42);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const at = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)) * 10) / 10);
  }, []);

  return (
    <div className="vt-cmp" data-no-motion dir="ltr">
      <div
        ref={box}
        className="vt-cmp-view"
        style={{ ["--pos" as string]: `${pos}%` }}
        onPointerDown={(e) => { if (e.button !== 0) return; dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); at(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) at(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <div className="vt-cmp-layer">{after}</div>
        <div className="vt-cmp-layer vt-cmp-before">{before}</div>
        <ul className="vt-cmp-tags" aria-label={t({ en: "Changes detected in the later capture", fr: "Changements détectés sur la capture la plus récente", ar: "التغييرات المرصودة في الالتقاط اللاحق", da: "التغييرات اللي تكشفو ف التصويرة اللخرة" })}>
          {tags.map((g) => (
            <li key={g.key} dir={t({ en: "ltr", fr: "ltr", ar: "rtl" })} data-on={g.x > pos || undefined} data-ok={g.ok || undefined} data-flip={g.x > 62 || undefined} style={{ left: `${g.x}%`, top: `${g.y}%` }}>
              <i aria-hidden="true" />
              <span><b>{t(g.label)}</b>{t(g.value)}</span>
            </li>
          ))}
        </ul>
        <p className="vt-cmp-stamp vt-cmp-stamp-b vt-mono" data-dim={pos < 22 || undefined}><b>{t(stamps.before.label)}</b><bdi>{t(stamps.before.date)}</bdi> · {stamps.before.time} · {stamps.before.sat}</p>
        <p className="vt-cmp-stamp vt-cmp-stamp-a vt-mono" data-dim={pos > 78 || undefined}><b>{t(stamps.after.label)}</b><bdi>{t(stamps.after.date)}</bdi> · {stamps.after.time} · {stamps.after.sat}</p>
        <div className="vt-cmp-bar" aria-hidden="true"><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg></span></div>
        <input
          className="vt-cmp-range"
          type="range" min={0} max={100} step={1} value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={t({ en: "Position of the divider between the earlier and the later capture", fr: "Position du séparateur entre la capture antérieure et la plus récente", ar: "موضع الفاصل بين الالتقاط السابق واللاحق", da: "البلاصة ديال الفاصل بين التصويرة اللولة واللخرة" })}
          aria-valuetext={t({ en: `${Math.round(pos)}% earlier capture, ${100 - Math.round(pos)}% later capture`, fr: `${Math.round(pos)} % capture antérieure, ${100 - Math.round(pos)} % capture récente`, ar: `${Math.round(pos)}% من الالتقاط السابق، و${100 - Math.round(pos)}% من اللاحق`, da: `${Math.round(pos)}% من التصويرة اللولة، و ${100 - Math.round(pos)}% من اللخرة` })}
        />
      </div>
      <div className="vt-cmp-keys" role="group" aria-label={t({ en: "Jump the divider", fr: "Déplacer le séparateur", ar: "انقل الفاصل", da: "حرّك الفاصل" })} dir={t({ en: "ltr", fr: "ltr", ar: "rtl" })}>
        <button type="button" onClick={() => setPos(100)} aria-pressed={pos >= 99}>{t({ en: `${stamps.before.label.en} only`, fr: `${stamps.before.label.fr} seulement`, ar: `${stamps.before.label.ar} فقط`, da: `${stamps.before.label.da ?? stamps.before.label.ar} برك` })}</button>
        <button type="button" onClick={() => setPos(50)} aria-pressed={pos > 49 && pos < 51}>{t({ en: "Split", fr: "Moitié-moitié", ar: "مناصفة", da: "نص ونص" })}</button>
        <button type="button" onClick={() => setPos(0)} aria-pressed={pos <= 1}>{t({ en: `${stamps.after.label.en} only`, fr: `${stamps.after.label.fr} seulement`, ar: `${stamps.after.label.ar} فقط`, da: `${stamps.after.label.da ?? stamps.after.label.ar} برك` })}</button>
        <span className="vt-mono">{t({ en: "Drag the divider, or use the arrow keys", fr: "Faites glisser le séparateur, ou utilisez les flèches", ar: "اسحب الفاصل، أو استخدم مفاتيح الأسهم", da: "جرّ الفاصل، ولا استعمل الفلاشات" })}</span>
      </div>
    </div>
  );
}
