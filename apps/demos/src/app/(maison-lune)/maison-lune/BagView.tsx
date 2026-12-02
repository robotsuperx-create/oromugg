"use client";
import Link from "@/kit/i18n/client";
import { useState } from "react";
import { BASE, FREE_SHIPPING, PRODUCTS, PROMOS, byId } from "./data";
import { useBag, useWishlist } from "./store";
import { Garment, ProductCard, useMl } from "./ui";

export function BagView() {
  const { t, price, color } = useMl();
  const bag = useBag();
  const wish = useWishlist();
  const [code, setCode] = useState("");
  const [codeErr, setCodeErr] = useState("");
  const pct = Math.min(100, ((bag.subtotal - bag.discount) / FREE_SHIPPING) * 100);
  if (bag.lines.length === 0) {
    return (
      <section className="ml-section ml-empty-bag">
        <p>{t({ en: "Your bag is empty.", fr: "Votre panier est vide.", ar: "سلتك فارغة.", da: "السلة ديالك خاوية." })}</p>
        <Link className="ml-btn" href={`${BASE}/shop`}>{t({ en: "Continue shopping", fr: "Continuer vos achats", ar: "تابع التسوق", da: "كمّل التقضية" })}</Link>
        <div className="ml-section-head"><h2>{t({ en: "You might like", fr: "Vous aimerez peut-être", ar: "قد يعجبك أيضًا", da: "يمكن يعجبوك" })}</h2></div>
        <div className="ml-grid">{PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    );
  }
  return (
    <section className="ml-section ml-bag">
      <div className="ml-bag-lines">
        <div className="ml-ship-bar" role="status">
          <p>{bag.toFree > 0
            ? t({ en: <>Add <b>{price(bag.toFree)}</b> for free shipping</>, fr: <>Encore <b>{price(bag.toFree)}</b> pour la livraison offerte</>, ar: <>أضف <b>{price(bag.toFree)}</b> لتحصل على الشحن المجاني</>, da: <>زيد <b>{price(bag.toFree)}</b> وتولي ليك التوصيل فابور</> })
            : t({ en: <>You have <b>free shipping</b></>, fr: <>La <b>livraison est offerte</b></>, ar: <>لديك <b>شحن مجاني</b></>, da: <>عندك <b>التوصيل فابور</b></> })}</p>
          <span className="ml-bar"><i style={{ width: `${pct}%` }} /></span>
        </div>
        <ul className="ml-lines ml-lines-big">
          {bag.lines.map((l) => {
            const p = byId(l.id);
            return (
              <li key={l.key}>
                <Link href={`${BASE}/product/${p.slug}`} className="ml-mini"><Garment p={p} /></Link>
                <div>
                  <Link href={`${BASE}/product/${p.slug}`} className="ml-line-name">{t(p.name)}</Link>
                  <small>{color(l.color)} · {t({ en: "Size", fr: "Taille", ar: "المقاس", da: "القياس" })} {l.size}</small>
                  <div className="ml-line-actions">
                    <label className="ml-qty"><span className="ml-sr">{t({ en: "Quantity", fr: "Quantité", ar: "الكمية", da: "الكمية" })}</span>
                      <select value={l.qty} onChange={(e) => bag.setQty(l.key, Number(e.target.value))}>{Array.from({ length: 9 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}</select>
                    </label>
                    <button className="ml-link" onClick={() => { if (!wish.has(p.id)) wish.toggle(p.id); bag.remove(l.key); }}>{t({ en: "Save for later", fr: "Mettre de côté", ar: "احفظه لوقت لاحق", da: "خليها من بعد" })}</button>
                    <button className="ml-link" onClick={() => bag.remove(l.key)}>{t({ en: "Remove", fr: "Retirer", ar: "إزالة", da: "حيد" })}</button>
                  </div>
                </div>
                <span className="ml-line-price">{price(p.price * l.qty)}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <aside className="ml-summary" aria-label={t({ en: "Order summary", fr: "Récapitulatif", ar: "ملخص الطلب", da: "ملخص الطلبية" })}>
        <h2>{t({ en: "Summary", fr: "Récapitulatif", ar: "الملخص", da: "الملخص" })}</h2>
        <dl className="ml-sum">
          <div><dt>{t({ en: "Subtotal", fr: "Sous-total", ar: "المجموع الفرعي", da: "المجموع" })}</dt><dd>{price(bag.subtotal)}</dd></div>
          {bag.discount > 0 && <div><dt>{t({ en: "Code", fr: "Code", ar: "الرمز", da: "الكود" })} <bdi>{bag.promo}</bdi> <button className="ml-link" onClick={() => bag.setPromo(null)}>{t({ en: "remove", fr: "retirer", ar: "إزالة", da: "حيد" })}</button></dt><dd><bdi dir="ltr">−{price(bag.discount)}</bdi></dd></div>}
          <div><dt>{t({ en: "Shipping", fr: "Livraison", ar: "الشحن", da: "التوصيل" })}</dt><dd>{bag.toFree > 0 ? t({ en: "Calculated at checkout", fr: "Calculée à la validation", ar: "يُحسب عند الدفع", da: "كيتحسب فالخلاص" }) : t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" })}</dd></div>
          <div className="ml-sum-total"><dt>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</dt><dd>{price(bag.subtotal - bag.discount)}</dd></div>
        </dl>
        {!bag.promo && (
          <form className="ml-promo" onSubmit={(e) => { e.preventDefault(); const c = code.trim().toUpperCase(); if (PROMOS[c]) { bag.setPromo(c); setCode(""); setCodeErr(""); } else setCodeErr(t({ en: "That code is not valid.", fr: "Ce code n’est pas valide.", ar: "هذا الرمز غير صالح.", da: "هاد الكود ماشي صالح." })); }}>
            <label htmlFor="ml-code">{t({ en: "Discount code", fr: "Code de réduction", ar: "رمز الخصم", da: "كود التخفيض" })}</label>
            <div><input id="ml-code" value={code} onChange={(e) => { setCode(e.target.value); setCodeErr(""); }} placeholder={t({ en: "e.g. WELCOME10", fr: "ex. WELCOME10", ar: "مثلًا WELCOME10", da: "مثلا WELCOME10" })} autoComplete="off" /><button type="submit">{t({ en: "Apply", fr: "Appliquer", ar: "تطبيق", da: "طبّق" })}</button></div>
            {codeErr && <p className="ml-err">{codeErr}</p>}
          </form>
        )}
        <Link className="ml-btn ml-btn-full" href={`${BASE}/checkout`}>{t({ en: "Checkout", fr: "Passer commande", ar: "إتمام الطلب", da: "كمّل الطلبية" })}</Link>
        <p className="ml-fine">{t({ en: "Secure checkout · Card, Apple Pay, PayPal · Free 30-day returns", fr: "Paiement sécurisé · Carte, Apple Pay, PayPal · Retours gratuits sous 30 jours", ar: "دفع آمن · بطاقة، Apple Pay، PayPal · إرجاع مجاني خلال 30 يومًا", da: "خلاص مأمّن · لاكارط، Apple Pay، PayPal · الرجوع فابور ف 30 يوم" })}</p>
      </aside>
    </section>
  );
}
