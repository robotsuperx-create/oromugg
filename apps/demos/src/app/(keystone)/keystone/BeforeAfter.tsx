"use client";
import { useState, type CSSProperties } from "react";
import { useI18n } from "@/kit/i18n/client";
import { PHOTOS, PHOTO_META, img } from "./data";
import { KitchenPlan } from "./Plans";

/**
 * Before and after, under one handle. Drag it, or focus it and use the arrow keys.
 * It shows the drawn plans until the two photographs of the room exist; then it shows both, with a switch.
 * The stage stays left to right in every language: before on the left, after on the right, like the plans.
 */
export function BeforeAfter() {
  const { t } = useI18n();
  const photos = PHOTOS.before && PHOTOS.after;
  const [mode, setMode] = useState<"photo" | "plan">(photos ? "photo" : "plan");
  const [v, setV] = useState(54);
  const before = t({ en: "Before", fr: "Avant", ar: "قبل", da: "قبل" });
  const after = t({ en: "After", fr: "Après", ar: "بعد", da: "من بعد" });
  return (
    <div className="ks-ba" data-no-motion>
      <div className="ks-ba-stage" dir="ltr" style={{ "--v": `${v}%` } as CSSProperties}>
        <div className="ks-ba-layer">
          {mode === "photo" ? <img src={img("before")} alt={t(PHOTO_META.before.alt)} width={PHOTO_META.before.w} height={PHOTO_META.before.h} loading="lazy" decoding="async" /> : <KitchenPlan t={t} />}
        </div>
        <div className="ks-ba-layer ks-ba-after">
          {mode === "photo" ? <img src={img("after")} alt={t(PHOTO_META.after.alt)} width={PHOTO_META.after.w} height={PHOTO_META.after.h} loading="lazy" decoding="async" /> : <KitchenPlan after t={t} />}
        </div>
        <span className="ks-ba-tag ks-mono" data-side="before" data-dim={v < 14 || undefined}>{before}</span>
        <span className="ks-ba-tag ks-mono" data-side="after" data-dim={v > 86 || undefined}>{after}</span>
        <input type="range" min={0} max={100} step={1} value={v} onChange={(e) => setV(Number(e.target.value))}
          aria-label={t({ en: "Before and after: move to compare", fr: "Avant et après : déplacez pour comparer", ar: "قبل وبعد: حرّك للمقارنة", da: "قبل ومن بعد: حرك باش تقارن" })}
          aria-valuetext={t({ en: `${v} percent before, ${100 - v} percent after`, fr: `${v} % avant, ${100 - v} % après`, ar: `${v}% قبل، ${100 - v}% بعد`, da: `${v}% قبل، ${100 - v}% من بعد` })} />
        <span className="ks-ba-handle" aria-hidden="true"><i /></span>
      </div>
      <div className="ks-ba-bar">
        <p className="ks-mono">{t({ en: "Drag the handle, or focus it and use the arrow keys", fr: "Faites glisser la poignée, ou sélectionnez-la et utilisez les flèches du clavier", ar: "اسحب المقبض، أو حدّده واستخدم مفاتيح الأسهم", da: "جر المقبض، ولا ختارو وخدم بالفليشات ديال الكلاڤيي" })}</p>
        <div className="ks-ba-jump" role="group" aria-label={t({ en: "Jump to", fr: "Aller à", ar: "انتقل إلى", da: "سير ل" })}>
          <button type="button" onClick={() => setV(100)} aria-pressed={v === 100}>{before}</button>
          <button type="button" onClick={() => setV(50)} aria-pressed={v === 50}>{t({ en: "Half", fr: "Moitié", ar: "النصف", da: "النص" })}</button>
          <button type="button" onClick={() => setV(0)} aria-pressed={v === 0}>{after}</button>
        </div>
        {photos && (
          <div className="ks-ba-jump" role="group" aria-label={t({ en: "Show", fr: "Afficher", ar: "اعرض", da: "بيّن" })}>
            <button type="button" onClick={() => setMode("photo")} aria-pressed={mode === "photo"}>{t({ en: "Photos", fr: "Photos", ar: "الصور", da: "التصاور" })}</button>
            <button type="button" onClick={() => setMode("plan")} aria-pressed={mode === "plan"}>{t({ en: "Plan", fr: "Plan", ar: "المخطط", da: "البلان" })}</button>
          </div>
        )}
      </div>
    </div>
  );
}
