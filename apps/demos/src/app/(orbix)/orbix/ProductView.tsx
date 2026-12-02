"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useToast } from "@/kit/Toast";
import { BASE, COPY, MODELS, fit, modelById, priceOf, type Product } from "./data";
import { useBag, usePhone } from "./store";

/** Options, the fit check against the visitor's phone, quantity and the add button. */
export function Buy({ p }: { p: Product }) {
  const { t, money } = useI18n();
  const { phone, setPhone } = usePhone();
  const { add } = useBag();
  const toast = useToast();
  const [opt, setOpt] = useState(p.options?.list[0]?.id);
  const [qty, setQty] = useState(1);
  const [tried, setTried] = useState(false);
  const m = modelById(phone);
  const f = m ? fit(p, m) : null;
  const needsModel = p.rule === "model";
  const blocked = (needsModel && !m) || f?.ok === "no";

  const go = () => {
    setTried(true);
    if (blocked) return;
    add(p.slug, opt, needsModel ? m?.id : undefined, qty);
    toast.show(`${t(COPY.added)}: ${p.name}${qty > 1 ? ` × ${qty}` : ""}`);
  };

  return (
    <div className="ox-buy">
      <p className="ox-buy-price" dir="auto">{money(priceOf(p, opt) * qty, "EUR")}</p>

      {p.options && (
        <fieldset className="ox-opts" data-swatch={p.options.list[0].swatch ? "" : undefined}>
          <legend>{t(p.options.label)}: <b>{t(p.options.list.find((o) => o.id === opt)!.name)}</b></legend>
          {p.options.list.map((o) => (
            <label key={o.id} className="ox-opt" title={t(o.name)}>
              <input type="radio" name={`opt-${p.slug}`} value={o.id} checked={opt === o.id} onChange={() => setOpt(o.id)} />
              {o.swatch ? <span className="ox-swatch" style={{ background: o.swatch }} /> : <span>{t(o.name)}{o.price ? <small> {money(o.price, "EUR", { maximumFractionDigits: 0 })}</small> : null}</span>}
              {o.swatch && <span className="ox-sr">{t(o.name)}</span>}
            </label>
          ))}
        </fieldset>
      )}

      <div className="ox-buy-phone">
        <label htmlFor={`phone-${p.slug}`}>{needsModel ? t({ en: "Cut for", fr: "Taillée pour", ar: "مفصّل لهاتف", da: "مفصّل على" }) : t(COPY.yourPhone)}</label>
        <select id={`phone-${p.slug}`} value={phone ?? ""} onChange={(e) => setPhone(e.target.value || null)} aria-invalid={tried && needsModel && !m ? true : undefined} aria-describedby={`fit-${p.slug}`}>
          <option value="">{t(COPY.pickPhone)}</option>
          {MODELS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        <p id={`fit-${p.slug}`} className="ox-buy-fit" data-ok={f?.ok}>
          {f ? <><b>{t(f.ok === "yes" ? COPY.fits : f.ok === "with" ? COPY.with : COPY.no)}.</b> {t(f.note)}</>
            : needsModel ? t({ en: "Choose the phone this case is for.", fr: "Choisissez le téléphone de cette coque.", ar: "اختر الهاتف الذي سيُفصَّل له الغطاء.", da: "ختار التيليفون ديال هاد الكوك." })
              : t({ en: "Choose your phone to check the fit, or add it as it is.", fr: "Choisissez votre téléphone pour vérifier, ou ajoutez tel quel.", ar: "اختر هاتفك للتحقق من التوافق، أو أضفه كما هو.", da: "ختار التيليفون ديالك باش تشوف واش كيجي، ولا زيدو هكا." })}
        </p>
        {f?.ok === "with" && <p className="ox-buy-tip"><Link href={`${BASE}/shop/ring`}>{t({ en: "Add a Ring", fr: "Ajouter un Ring", ar: "أضف Ring", da: "زيد Ring" })}</Link> <Link href={`${BASE}/shop/halo-case`}>{t({ en: "or a Halo case", fr: "ou une coque Halo", ar: "أو غطاء Halo", da: "ولا كوك Halo" })}</Link></p>}
      </div>

      <div className="ox-buy-row">
        <div className="ox-qty" role="group" aria-label={t({ en: "Quantity", fr: "Quantité", ar: "الكمية", da: "الكمية" })}>
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t({ en: "One fewer", fr: "Un de moins", ar: "واحد أقل", da: "واحد قل" })} disabled={qty <= 1}>−</button>
          <output dir="ltr" aria-live="polite">{qty}</output>
          <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label={t({ en: "One more", fr: "Un de plus", ar: "واحد إضافي", da: "واحد كثر" })} disabled={qty >= 9}>+</button>
        </div>
        <button type="button" className="ox-btn ox-btn-big" onClick={go} data-magnetic aria-disabled={blocked || undefined}>{t(COPY.add)}</button>
      </div>
      {tried && blocked && <p className="ox-warn" role="alert">{f?.ok === "no" ? t(f.note) : t({ en: "Choose the phone first, so the case is cut for it.", fr: "Choisissez d’abord le téléphone, pour que la coque soit taillée pour lui.", ar: "اختر الهاتف أولًا ليُفصَّل الغطاء له.", da: "ختار التيليفون قبل، باش يتفصّل الكوك عليه." })}</p>}
      <p className="ox-buy-terms">{t(COPY.freeShip)}</p>
      {toast.node}
    </div>
  );
}
