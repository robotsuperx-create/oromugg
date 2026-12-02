"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, COPY, MODELS, PRODUCTS, bundleOff, modelById, priceOf } from "./data";
import { useBag, usePhone } from "./store";

/**
 * Build an orbit: choose pieces, watch them take their place round the ring, and see the bundle
 * price change as the count passes three and five. The case needs a phone, so it asks for one.
 */
export function BundleBuilder() {
  const { t, money, num } = useI18n();
  const { phone, setPhone } = usePhone();
  const { add } = useBag();
  const [picked, setPicked] = useState<string[]>(["halo-case", "puck-charger"]);
  const [done, setDone] = useState(false);
  const m = modelById(phone);
  const toggle = (slug: string) => { setDone(false); setPicked((x) => (x.includes(slug) ? x.filter((s) => s !== slug) : [...x, slug])); };

  const chosen = PRODUCTS.filter((p) => picked.includes(p.slug));
  const sub = chosen.reduce((s, p) => s + priceOf(p, p.options?.list[0]?.id), 0);
  const off = bundleOff(chosen.length);
  const total = sub * (1 - off);
  const needsPhone = picked.includes("halo-case") && !m;
  const next = chosen.length < 3 ? 3 - chosen.length : chosen.length < 5 ? 5 - chosen.length : 0;
  const nextOff = chosen.length < 3 ? 10 : 20;

  const addAll = () => {
    if (needsPhone || !chosen.length) return;
    chosen.forEach((p) => add(p.slug, p.options?.list[0]?.id, p.rule === "model" ? m?.id : undefined));
    setDone(true);
  };

  return (
    <div className="ox-bundle">
      <div className="ox-bundle-ring" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="78" className="ox-br-track" />
          <circle cx="100" cy="100" r="78" className="ox-br-fill" pathLength={100} style={{ strokeDashoffset: 100 - Math.min(100, (chosen.length / 5) * 100) }} />
        </svg>
        {PRODUCTS.map((p, i) => {
          const a = (i / PRODUCTS.length) * Math.PI * 2 - Math.PI / 2;
          return <span key={p.slug} className="ox-br-dot" data-on={picked.includes(p.slug) || undefined} style={{ left: `${50 + Math.cos(a) * 39}%`, top: `${50 + Math.sin(a) * 39}%` }}>{p.name}</span>;
        })}
        <div className="ox-br-core">
          <b dir="ltr">{off ? `−${num(off * 100)}%` : num(chosen.length)}</b>
          <span>{off ? t({ en: "off the lot", fr: "sur le lot", ar: "خصم على الحزمة", da: "تخفيض على الباك" }) : t({ en: "in the orbit", fr: "en orbite", ar: "في المدار", da: "فالمدار" })}</span>
        </div>
      </div>

      <div className="ox-bundle-side">
        <fieldset className="ox-chips">
          <legend className="ox-sr">{t({ en: "Pieces in the bundle", fr: "Pièces du lot", ar: "قطع الحزمة", da: "الحوايج اللي فالباك" })}</legend>
          {PRODUCTS.map((p) => (
            <label key={p.slug} className="ox-chip" data-on={picked.includes(p.slug) || undefined}>
              <input type="checkbox" checked={picked.includes(p.slug)} onChange={() => toggle(p.slug)} />
              <span className="ox-chip-name">{p.name}</span>
              <span className="ox-chip-price">{money(priceOf(p, p.options?.list[0]?.id), "EUR", { maximumFractionDigits: 0 })}</span>
            </label>
          ))}
        </fieldset>

        {picked.includes("halo-case") && (
          <div className="ox-bundle-phone">
            <label htmlFor="ox-bundle-model">{t({ en: "The Halo case is cut for", fr: "La coque Halo est taillée pour", ar: "يُفصَّل غطاء Halo لهاتف", da: "الكوك Halo مفصّل على" })}</label>
            <select id="ox-bundle-model" value={phone ?? ""} onChange={(e) => setPhone(e.target.value || null)} aria-invalid={needsPhone || undefined}>
              <option value="">{t(COPY.pickPhone)}</option>
              {MODELS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </div>
        )}

        <dl className="ox-bundle-sum">
          <div><dt>{t({ en: "Separately", fr: "À l’unité", ar: "بشكل منفصل", da: "بوحدهم" })}</dt><dd>{money(sub, "EUR")}</dd></div>
          <div><dt>{t({ en: "As a bundle", fr: "En lot", ar: "كحزمة", da: "فباك" })}</dt><dd><b>{money(total, "EUR")}</b></dd></div>
        </dl>
        <p className="ox-bundle-hint">
          {next
            ? t({ en: `Add ${next} more for ${nextOff}% off everything in the bag.`, fr: `Encore ${next} pour ${nextOff} % de remise sur tout le panier.`, ar: `أضف ${next} أخرى لخصم ${nextOff}% على كل ما في السلة.`, da: `زيد ${next} آخرين وخود ${nextOff}% على كلشي فالباني.` })
            : t({ en: "The full 20% is yours.", fr: "Les 20 % sont acquis.", ar: "حصلت على خصم 20% كاملًا.", da: "الـ 20% ديالك." })}
        </p>
        <div className="ox-row">
          <button type="button" className="ox-btn" data-magnetic onClick={addAll} disabled={!chosen.length || needsPhone}>
            {t({ en: `Add ${chosen.length} to bag`, fr: `Ajouter ${chosen.length} au panier`, ar: `أضف ${chosen.length} إلى السلة`, da: `زيد ${chosen.length} للباني` })}
          </button>
          {done && <Link href={`${BASE}/bag`} className="ox-textlink" role="status">{t({ en: "Added. Open the bag", fr: "Ajouté. Ouvrir le panier", ar: "أُضيفت. افتح السلة", da: "تزادو. حل الباني" })}</Link>}
        </div>
        {needsPhone && <p className="ox-warn">{t({ en: "Choose the phone for the case first.", fr: "Choisissez d’abord le téléphone pour la coque.", ar: "اختر هاتف الغطاء أولًا.", da: "ختار التيليفون ديال الكوك قبل." })}</p>}
      </div>
    </div>
  );
}
