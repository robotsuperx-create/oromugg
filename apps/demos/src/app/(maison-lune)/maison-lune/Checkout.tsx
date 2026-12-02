"use client";
import Link from "@/kit/i18n/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Tx } from "@/kit/i18n/core";
import { uid } from "@/kit/useDemoStore";
import { BASE, COUNTRIES, PAYMENTS, SHIPPING_METHODS, byId, countryName } from "./data";
import { useBag, useOrders } from "./store";
import { Garment, useMl } from "./ui";

type Addr = { email: string; first: string; last: string; address: string; city: string; postcode: string; country: string; phone: string };
const REQUIRED: (keyof Addr)[] = ["email", "first", "last", "address", "city", "postcode", "country"];
const LABELS: Record<keyof Addr, Tx> = {
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
  first: { en: "First name", fr: "Prénom", ar: "الاسم الشخصي", da: "السمية" },
  last: { en: "Last name", fr: "Nom", ar: "الاسم العائلي", da: "الكنية" },
  address: { en: "Address", fr: "Adresse", ar: "العنوان", da: "العنوان" },
  city: { en: "City", fr: "Ville", ar: "المدينة", da: "المدينة" },
  postcode: { en: "Postcode", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" },
  country: { en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" },
  phone: { en: "Phone (optional, for the courier)", fr: "Téléphone (facultatif, pour le livreur)", ar: "الهاتف (اختياري، لعامل التوصيل)", da: "التيليفون (ماشي ضروري، للي غادي يوصل)" },
};
const AUTO: Record<keyof Addr, string> = { email: "email", first: "given-name", last: "family-name", address: "street-address", city: "address-level2", postcode: "postal-code", country: "country-name", phone: "tel" };

export function Checkout() {
  const { t, price, color, href } = useMl();
  const bag = useBag();
  const { setOrders } = useOrders();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [addr, setAddr] = useState<Addr>({ email: "", first: "", last: "", address: "", city: "", postcode: "", country: "Portugal", phone: "" });
  const [errs, setErrs] = useState<Partial<Record<keyof Addr, string>>>({});
  const [method, setMethod] = useState("standard");
  const [payment, setPayment] = useState("Card");
  const [busy, setBusy] = useState(false);

  const ship = SHIPPING_METHODS.find((m) => m.id === method)!;
  const shipping = method === "standard" && bag.toFree === 0 ? 0 : ship.price;
  const total = bag.subtotal - bag.discount + shipping;
  const free = t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" });
  const edit = t({ en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" });

  if (bag.lines.length === 0 && !busy) {
    return <section className="ml-section ml-empty-bag"><p>{t({ en: "Your bag is empty, so there is nothing to check out.", fr: "Votre panier est vide : il n’y a rien à commander.", ar: "سلتك فارغة، فلا يوجد ما تطلبه.", da: "السلة ديالك خاوية، ما كاين ما تطلب." })}</p><Link className="ml-btn" href={`${BASE}/shop`}>{t({ en: "Back to the shop", fr: "Retour à la boutique", ar: "العودة إلى المتجر", da: "رجع للمحل" })}</Link></section>;
  }

  const validate = () => {
    const e: Partial<Record<keyof Addr, string>> = {};
    REQUIRED.forEach((k) => { if (!addr[k].trim()) e[k] = t({ en: "Required", fr: "Obligatoire", ar: "مطلوب", da: "ضروري" }); });
    if (addr.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(addr.email)) e.email = t({ en: "Enter a valid email", fr: "Saisissez un e-mail valide", ar: "أدخل بريدًا إلكترونيًا صحيحًا", da: "دخّل إيميل صحيح" });
    if (addr.postcode && !/^[A-Za-z0-9 -]{3,10}$/.test(addr.postcode)) e.postcode = t({ en: "Check the postcode", fr: "Vérifiez le code postal", ar: "تحقق من الرمز البريدي", da: "شوف الكود البريدي" });
    setErrs(e);
    return !Object.keys(e).length;
  };

  const place = async () => {
    setBusy(true);
    await new Promise((r) => setTimeout(r, 1200));
    const id = uid().toUpperCase();
    setOrders((o) => [{
      id, lines: bag.lines, subtotal: bag.subtotal, discount: bag.discount, shipping, total,
      email: addr.email, name: `${addr.first} ${addr.last}`, address: `${addr.address}, ${addr.postcode}`, city: addr.city, country: addr.country,
      method: ship.id, payment, at: new Date().toISOString(), status: "Paid",
    }, ...o]);
    bag.clear();
    router.push(href(`${BASE}/order/${id}`));
  };

  const steps: Tx[] = [
    { en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" },
    { en: "Shipping", fr: "Expédition", ar: "الشحن", da: "الإرسال" },
    { en: "Payment", fr: "Paiement", ar: "الدفع", da: "الخلاص" },
  ];

  return (
    <section className="ml-section ml-checkout">
      <div className="ml-steps-col">
        <ol className="ml-steps" aria-label={t({ en: "Checkout steps", fr: "Étapes de la commande", ar: "مراحل الطلب", da: "المراحل ديال الطلبية" })}>
          {steps.map((s, i) => <li key={s.en} data-state={step > i + 1 ? "done" : step === i + 1 ? "now" : "todo"}>{t(s)}</li>)}
        </ol>

        <fieldset className="ml-step" disabled={step !== 1} data-collapsed={step > 1 || undefined}>
          <legend>{t({ en: "1. Delivery details", fr: "1. Coordonnées de livraison", ar: "1. معلومات التوصيل", da: "1. المعلومات ديال التوصيل" })} {step > 1 && <button type="button" className="ml-link" onClick={() => setStep(1)}>{edit}</button>}</legend>
          {step > 1 ? <p className="ml-recap">{addr.first} {addr.last} · <bdi>{addr.address}, {addr.postcode} {addr.city}</bdi>, {t(countryName(addr.country))} · <bdi dir="ltr">{addr.email}</bdi></p> : (
            <form noValidate className="ml-form" onSubmit={(e) => { e.preventDefault(); if (validate()) setStep(2); }}>
              {(Object.keys(LABELS) as (keyof Addr)[]).map((k) => (
                <div key={k} className="ml-fld" data-half={["first", "last", "city", "postcode"].includes(k) || undefined}>
                  <label htmlFor={`co-${k}`}>{t(LABELS[k])}</label>
                  {k === "country" ? (
                    <select id={`co-${k}`} value={addr[k]} autoComplete={AUTO[k]} onChange={(e) => setAddr({ ...addr, [k]: e.target.value })}>{COUNTRIES.map(([code, name]) => <option key={code} value={code}>{t(name)}</option>)}</select>
                  ) : (
                    <input id={`co-${k}`} type={k === "email" ? "email" : k === "phone" ? "tel" : "text"} value={addr[k]} autoComplete={AUTO[k]} aria-invalid={errs[k] ? true : undefined} aria-describedby={errs[k] ? `co-${k}-e` : undefined}
                      onChange={(e) => { setAddr({ ...addr, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }); }} />
                  )}
                  {errs[k] && <p className="ml-err" id={`co-${k}-e`}>{errs[k]}</p>}
                </div>
              ))}
              <button className="ml-btn" type="submit">{t({ en: "Continue to shipping", fr: "Continuer vers la livraison", ar: "متابعة إلى الشحن", da: "كمّل للتوصيل" })}</button>
            </form>
          )}
        </fieldset>

        <fieldset className="ml-step" disabled={step !== 2} data-collapsed={step !== 2 || undefined}>
          <legend>{t({ en: "2. Shipping method", fr: "2. Mode de livraison", ar: "2. طريقة الشحن", da: "2. طريقة التوصيل" })} {step > 2 && <button type="button" className="ml-link" onClick={() => setStep(2)}>{edit}</button>}</legend>
          {step === 2 ? (
            <>
              {SHIPPING_METHODS.map((m) => {
                const p = m.id === "standard" && bag.toFree === 0 ? 0 : m.price;
                return (
                  <label key={m.id} className="ml-radio" data-on={method === m.id || undefined}>
                    <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />
                    <span><b>{t(m.label)}</b><small>{t(m.detail)}</small></span>
                    <span>{p ? price(p) : free}</span>
                  </label>
                );
              })}
              <button className="ml-btn" onClick={() => setStep(3)}>{t({ en: "Continue to payment", fr: "Continuer vers le paiement", ar: "متابعة إلى الدفع", da: "كمّل للخلاص" })}</button>
            </>
          ) : step > 2 ? <p className="ml-recap">{t(ship.label)} · {t(ship.detail)}</p> : null}
        </fieldset>

        <fieldset className="ml-step" disabled={step !== 3} data-collapsed={step !== 3 || undefined}>
          <legend>{t({ en: "3. Payment", fr: "3. Paiement", ar: "3. الدفع", da: "3. الخلاص" })}</legend>
          {step === 3 && (
            <>
              {PAYMENTS.map(([code, name, note]) => (
                <label key={code} className="ml-radio" data-on={payment === code || undefined}>
                  <input type="radio" name="pay" checked={payment === code} onChange={() => setPayment(code)} />
                  <span><b>{t(name)}</b><small>{t(note)}</small></span>
                </label>
              ))}
              <p className="ml-secure">🔒 {t({ en: "Payment is confirmed on Stripe's secure page; card details never touch this site. This example store places the order without charging.", fr: "Le paiement est confirmé sur la page sécurisée de Stripe ; les données de carte ne passent jamais par ce site. Cette boutique exemple enregistre la commande sans débiter.", ar: "يُؤكَّد الدفع على صفحة Stripe الآمنة؛ ولا تمر بيانات البطاقة أبدًا عبر هذا الموقع. هذا المتجر النموذجي يسجّل الطلب دون أي اقتطاع.", da: "الخلاص كيتأكد فالصفحة المأمّنة ديال Stripe؛ والمعلومات ديال لاكارط عمرها ما كدوز من هاد الموقع. هاد المحل النموذجي كيسجل الطلبية بلا ما يقطع حتى درهم." })}</p>
              <button className="ml-btn ml-btn-full" onClick={place} disabled={busy} aria-busy={busy || undefined}>{busy ? t({ en: "Placing your order…", fr: "Commande en cours…", ar: "جارٍ تسجيل طلبك…", da: "كنسجلو الطلبية…" }) : <>{t({ en: "Place order", fr: "Commander", ar: "تأكيد الطلب", da: "أكّد الطلبية" })} · {price(total)}</>}</button>
            </>
          )}
        </fieldset>
      </div>

      <aside className="ml-summary" aria-label={t({ en: "Order summary", fr: "Récapitulatif", ar: "ملخص الطلب", da: "ملخص الطلبية" })}>
        <h2>{t({ en: "Your order", fr: "Votre commande", ar: "طلبك", da: "الطلبية ديالك" })}</h2>
        <ul className="ml-lines">
          {bag.lines.map((l) => { const p = byId(l.id); return (
            <li key={l.key}><span className="ml-mini"><Garment p={p} /><b className="ml-qty-badge">{l.qty}</b></span><span><b>{t(p.name)}</b><small>{color(l.color)} · {l.size}</small></span><span>{price(p.price * l.qty)}</span></li>
          ); })}
        </ul>
        <dl className="ml-sum">
          <div><dt>{t({ en: "Subtotal", fr: "Sous-total", ar: "المجموع الفرعي", da: "المجموع" })}</dt><dd>{price(bag.subtotal)}</dd></div>
          {bag.discount > 0 && <div><dt>{t({ en: "Discount", fr: "Réduction", ar: "الخصم", da: "التخفيض" })} (<bdi>{bag.promo}</bdi>)</dt><dd><bdi dir="ltr">−{price(bag.discount)}</bdi></dd></div>}
          <div><dt>{t({ en: "Shipping", fr: "Livraison", ar: "الشحن", da: "التوصيل" })}</dt><dd>{step >= 2 ? (shipping ? price(shipping) : free) : t({ en: "Next step", fr: "Étape suivante", ar: "المرحلة التالية", da: "المرحلة الجاية" })}</dd></div>
          <div className="ml-sum-total"><dt>{t({ en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" })}</dt><dd>{price(total)}</dd></div>
        </dl>
      </aside>
    </section>
  );
}
