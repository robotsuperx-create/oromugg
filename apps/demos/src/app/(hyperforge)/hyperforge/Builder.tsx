"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { ASSEMBLY, BASE, MONOLITH, PRESETS, SLOTS, evaluate, img, isBuild, part, type Build, type Slot } from "./data";
import { useBuild, useCart } from "./store";

const LEVEL = {
  ok: { en: "Fits", fr: "Compatible", ar: "متوافق", da: "كيتوافق" },
  warn: { en: "Check", fr: "À vérifier", ar: "تحقّق", da: "شوف مزيان" },
  stop: { en: "Won’t work", fr: "Incompatible", ar: "لا يعمل", da: "ما غاديش يخدم" },
};

/**
 * The PC builder. Every choice re-runs the same rules the bench uses (data.ts `evaluate`): the price,
 * the peak draw against the power supply, and whether each part physically fits. Options that would
 * break the build say so before they are picked.
 */
export function Builder() {
  const { t, money, num } = useI18n();
  const [stored, setBuild] = useBuild();
  const build: Build = isBuild(stored) ? stored : PRESETS[0].build;
  const { addBuild } = useCart();
  const [added, setAdded] = useState(false);
  const r = evaluate(build);
  const pick = (slot: Slot, id: string) => { setBuild({ ...build, [slot]: id }); setAdded(false); };
  const preset = PRESETS.find((p) => (Object.keys(p.build) as Slot[]).every((k) => p.build[k] === build[k]));
  const pct = Math.min(100, Math.round(r.ratio * 100));
  const usd = (n: number) => money(n, "USD", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const delta = (n: number) => (n === 0 ? t({ en: "included", fr: "inclus", ar: "مشمول", da: "داخل" }) : `${n > 0 ? "+" : "−"}${usd(Math.abs(n))}`);
  const add = () => { if (r.blocked) return; addBuild(build); setAdded(true); };

  const readout = (
    <>
      <figure className="hf-read-img"><img src={img(MONOLITH.image, true)} alt={t(MONOLITH.imageAlt)} width={1200} height={514} /></figure>
      <div className="hf-read-price">
        <span>{t({ en: "Your Monolith", fr: "Votre Monolith", ar: "Monolith الخاص بك", da: "Monolith ديالك" })}</span>
        <output aria-live="polite">{usd(r.price)}</output>
        <small>{t({ en: `Includes ${usd(ASSEMBLY)} for assembly, cabling and a 24-hour burn-in.`, fr: `Dont ${usd(ASSEMBLY)} pour le montage, le câblage et 24 heures de rodage.`, ar: `يشمل ${usd(ASSEMBLY)} للتجميع ومدّ الكابلات واختبار 24 ساعة.`, da: `فيه ${usd(ASSEMBLY)} ديال التركيب، الكابلات والتجريب ديال 24 ساعة.` })}</small>
      </div>
      <div className="hf-meter" style={{ ["--load" as string]: `${pct}%` }} data-level={r.load > r.output ? "stop" : r.ratio > 0.8 ? "warn" : "ok"}>
        <div className="hf-meter-head">
          <span>{t({ en: "Peak draw", fr: "Consommation de pointe", ar: "ذروة الاستهلاك", da: "الذروة ديال الاستهلاك" })}</span>
          <b dir="ltr">{num(r.load)} W <i>/ {num(r.output)} W</i></b>
        </div>
        <div className="hf-meter-bar" role="meter" aria-valuemin={0} aria-valuemax={r.output} aria-valuenow={r.load} aria-label={t({ en: "Peak draw against the power supply", fr: "Pointe de consommation face à l’alimentation", ar: "ذروة الاستهلاك مقارنةً بمزوّد الطاقة", da: "الذروة مقارنة مع الآليمونطاسيون" })}>
          <span className="hf-meter-fill" />
          <span className="hf-meter-mark" title="80%" />
        </div>
      </div>
      <ul className="hf-checks" aria-label={t({ en: "Compatibility", fr: "Compatibilité", ar: "التوافق", da: "التوافق" })}>
        {r.checks.map((c, i) => (
          <li key={i} data-level={c.level}><span className="hf-check-tag">{t(LEVEL[c.level])}</span>{t(c.text)}</li>
        ))}
      </ul>
      <button type="button" className="hf-btn hf-btn-hot hf-btn-wide" onClick={add} disabled={r.blocked} aria-describedby={r.blocked ? "hf-blocked" : undefined}>
        {t({ en: "Add this build to the cart", fr: "Ajouter cette configuration au panier", ar: "أضف هذا التجميع إلى السلة", da: "زيد هاد التركيبة للپانيي" })}
      </button>
      {r.blocked && <p id="hf-blocked" className="hf-read-note">{t({ en: "Fix the parts marked “Won’t work” to add the build.", fr: "Corrigez les pièces marquées « Incompatible » pour ajouter la configuration.", ar: "أصلح القطع المعلّمة «لا يعمل» لإضافة التجميع.", da: "صلّح القطع اللي مكتوب عليهم «ما غاديش يخدم» باش تزيد التركيبة." })}</p>}
      {added && <p className="hf-read-note hf-read-ok" role="status">{t({ en: "Added to the cart.", fr: "Ajoutée au panier.", ar: "أُضيف إلى السلة.", da: "تزادت للپانيي." })} <Link href={`${BASE}/cart`}>{t({ en: "Go to the cart", fr: "Aller au panier", ar: "اذهب إلى السلة", da: "سير للپانيي" })}</Link></p>}
      <p className="hf-read-note">{t({ en: "Built and burned in within 6 working days, then shipped with the build sheet and the name of the person who built it.", fr: "Monté et rodé en 6 jours ouvrés, puis expédié avec la fiche de montage et le nom de la personne qui l’a monté.", ar: "يُجمَّع ويُختبر خلال 6 أيام عمل، ثم يُشحن مع ورقة التجميع واسم من جمّعه.", da: "كيتركّب وكيتجرّب ف 6 أيام ديال الخدمة، ومن بعد كيتصيفط مع الورقة ديال التركيب والسمية ديال اللي ركّبو." })}</p>
    </>
  );

  return (
    <div className="hf-build">
      <div className="hf-presets" role="group" aria-label={t({ en: "Start from a build", fr: "Partir d’une configuration", ar: "ابدأ من تجميع جاهز", da: "بدا من تركيبة واجدة" })}>
        {PRESETS.map((p) => {
          const e = evaluate(p.build);
          return (
            <button key={p.id} type="button" aria-pressed={preset?.id === p.id} onClick={() => { setBuild(p.build); setAdded(false); }}>
              <b>{p.name}</b>
              <span>{t(p.for)}</span>
              <span className="hf-presets-n" dir="ltr">{usd(e.price)}, {num(e.load)} W</span>
            </button>
          );
        })}
      </div>

      <div className="hf-build-grid">
        <div className="hf-slots">
          {SLOTS.map((s) => {
            const current = part(s.id, build[s.id]);
            const issue = r.checks.find((c) => c.slot === s.id && c.level !== "ok");
            return (
              <fieldset key={s.id} className="hf-slot" data-level={issue?.level}>
                <legend>{t(s.name)}</legend>
                {s.parts.map((p) => {
                  const next = evaluate({ ...build, [s.id]: p.id });
                  const breaks = p.id !== current.id && next.blocked && !r.blocked;
                  return (
                    <label key={p.id} className="hf-opt" data-breaks={breaks || undefined}>
                      <input type="radio" name={`slot-${s.id}`} value={p.id} checked={current.id === p.id} onChange={() => pick(s.id, p.id)} />
                      <span className="hf-opt-name">{t(p.name)}</span>
                      <span className="hf-opt-note">{t(p.note)}{breaks && <em> {t({ en: "Would not work with this build.", fr: "Ne fonctionnerait pas avec cette configuration.", ar: "لن يعمل مع هذا التجميع.", da: "ما غاديش يخدم مع هاد التركيبة." })}</em>}</span>
                      <span className="hf-opt-price" dir="ltr">{current.id === p.id ? usd(p.price) : delta(p.price - current.price)}</span>
                    </label>
                  );
                })}
              </fieldset>
            );
          })}
        </div>
        <aside className="hf-read" aria-label={t({ en: "Your build", fr: "Votre configuration", ar: "تجميعك", da: "التركيبة ديالك" })}>{readout}</aside>
      </div>

      <div className="hf-dock" aria-hidden="true">
        <span dir="ltr">{usd(r.price)}</span>
        <span dir="ltr" data-level={r.load > r.output ? "stop" : r.ratio > 0.8 ? "warn" : "ok"}>{num(r.load)} / {num(r.output)} W</span>
        <span>{r.blocked ? t(LEVEL.stop) : t(LEVEL.ok)}</span>
      </div>
    </div>
  );
}

/** Home page: three starting points that open the builder already set. */
export function PresetLinks() {
  const { t, money, num } = useI18n();
  const [, setBuild] = useBuild();
  return (
    <ul className="hf-ingots">
      {PRESETS.map((p) => {
        const e = evaluate(p.build);
        return (
          <li key={p.id}>
            <Link href={`${BASE}/builder`} onClick={() => setBuild(p.build)} className="hf-ingot" style={{ ["--load" as string]: `${Math.round(e.ratio * 100)}%` }}>
              <b>{p.name}</b>
              <span>{t(p.for)}</span>
              <span className="hf-ingot-bar" aria-hidden="true"><i /></span>
              <span className="hf-ingot-n" dir="ltr">{money(e.price, "USD", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
              <span className="hf-ingot-w" dir="ltr">{num(e.load)} W {t({ en: "peak", fr: "en pointe", ar: "ذروة", da: "ذروة" })}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
