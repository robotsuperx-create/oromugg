"use client";
import { useEffect, useState } from "react";
import { SmartForm } from "@/kit/forms";
import Link, { useI18n } from "@/kit/i18n/client";
import { lineKey, linePrice, useBag, type Line } from "./store";
import { BASE, DIAG, product, shade } from "./data";
import { Mark } from "./ui";

const DELIVERY = [
  { id: "paris", name: { en: "Collect at the Salle Noire, Paris 3e", fr: "Retrait à la Salle Noire, Paris 3e", ar: "الاستلام من سال نوار، باريس 3", da: "تجمعها من سال نوار، باريس 3" }, when: { en: "Same evening if ordered before noon", fr: "Le soir même si commandé avant midi", ar: "في المساء نفسه إن طُلب قبل الظهر", da: "نفس العشية إلا طلبتي قبل الطناش" }, fee: () => 0 },
  { id: "france", name: { en: "Delivery in France", fr: "Livraison en France", ar: "التوصيل داخل فرنسا", da: "التوصيل ف فرنسا" }, when: { en: "Two working days, free from €150", fr: "Deux jours ouvrés, offerte dès 150 €", ar: "يومَا عمل، مجاني ابتداءً من 150 €", da: "جوج أيام ديال الخدمة، فابور من 150 €" }, fee: (sub: number) => (sub >= 150 ? 0 : 9) },
  { id: "europe", name: { en: "Delivery in Europe", fr: "Livraison en Europe", ar: "التوصيل داخل أوروبا", da: "التوصيل ف أوروبا" }, when: { en: "Four working days", fr: "Quatre jours ouvrés", ar: "أربعة أيام عمل", da: "ربعة أيام ديال الخدمة" }, fee: () => 18 },
] as const;

/** Empties the bag once the order is confirmed, after the confirmation has rendered. */
function Placed({ onPlaced }: { onPlaced: () => void }) {
  useEffect(() => { onPlaced(); }, [onPlaced]);
  return null;
}

export function Bag() {
  const { t, money, num } = useI18n();
  const { lines, setQty, clear, total } = useBag();
  const [ship, setShip] = useState<(typeof DELIVERY)[number]["id"]>("france");
  const [placed, setPlaced] = useState<{ lines: Line[]; sub: number; fee: number } | null>(null);
  const eur = (n: number) => money(n, "EUR", { maximumFractionDigits: 0 });
  const d = DELIVERY.find((x) => x.id === ship)!;
  const fee = placed ? placed.fee : d.fee(total);
  const sub = placed ? placed.sub : total;
  const sum = sub + fee;

  if (!lines.length && !placed) {
    return (
      <div className="ln-bag-empty">
        <Mark size={40} />
        <p>{t({ en: "Your bag is empty. Start with the diagnostic, or choose from the four objects.", fr: "Votre panier est vide. Commencez par le diagnostic, ou choisissez parmi les quatre objets.", ar: "سلّتك فارغة. ابدأ بالتشخيص، أو اختر من القطع الأربع.", da: "السلة ديالك خاوية. بدا بالتشخيص، ولا ختار من الربعة ديال القطع." })}</p>
        <div className="ln-row">
          <Link className="ln-btn" href={`${BASE}/diagnostic`}>{t(DIAG)}</Link>
          <Link className="ln-btn ln-btn-line" href={`${BASE}/collection`}>{t({ en: "Browse the collection", fr: "Voir la collection", ar: "تصفّح المجموعة", da: "شوف الكوليكسيون" })}</Link>
        </div>
      </div>
    );
  }

  const shown = placed?.lines ?? lines;
  return (
    <div className="ln-bag">
      <section className="ln-bag-lines" aria-labelledby="bag-lines">
        <h2 id="bag-lines" className="ln-bag-h">{placed ? t({ en: "What you ordered", fr: "Votre commande", ar: "ما طلبته", da: "شنو طلبتي" }) : t({ en: "In your bag", fr: "Dans votre panier", ar: "في سلّتك", da: "فالسلة ديالك" })}</h2>
        <ul>
          {shown.map((l) => {
            const p = product(l.code)!;
            const size = p.sizes.find((s) => s.id === l.size)!;
            const sh = shade(l.shade);
            const k = lineKey(l);
            return (
              <li key={k} className="ln-line" style={sh ? ({ "--shade": sh.hex } as React.CSSProperties) : undefined}>
                <div className="ln-line-what">
                  <p className="ln-line-name"><bdi dir="ltr">{p.name}{sh ? ` ${sh.name}` : ""}</bdi></p>
                  <p className="ln-line-meta">{t(p.kind)}, {t(size.label)}</p>
                </div>
                {placed ? <span className="ln-line-qty">× {num(l.qty)}</span> : (
                  <div className="ln-qty" role="group" aria-label={t({ en: `Quantity of ${p.name}`, fr: `Quantité de ${p.name}`, ar: `كمية ${p.name}`, da: `الكمية ديال ${p.name}` })}>
                    <button type="button" onClick={() => setQty(k, l.qty - 1)} aria-label={t({ en: "One fewer", fr: "Un de moins", ar: "واحد أقل", da: "واحد قل" })}>−</button>
                    <output aria-live="polite">{num(l.qty)}</output>
                    <button type="button" onClick={() => setQty(k, l.qty + 1)} disabled={l.qty >= 9} aria-label={t({ en: "One more", fr: "Un de plus", ar: "واحد إضافي", da: "واحد كثر" })}>+</button>
                  </div>
                )}
                <b className="ln-line-price">{eur(linePrice(l))}</b>
                {!placed && <button type="button" className="ln-line-x ln-link" onClick={() => setQty(k, 0)}>{t({ en: "Remove", fr: "Retirer", ar: "إزالة", da: "حيّد" })}</button>}
              </li>
            );
          })}
        </ul>
        {!placed && (
          <fieldset className="ln-ship">
            <legend>{t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" })}</legend>
            {DELIVERY.map((x) => (
              <label key={x.id} className="ln-ship-opt" data-on={ship === x.id || undefined}>
                <input type="radio" name="ship" value={x.id} checked={ship === x.id} onChange={() => setShip(x.id)} />
                <span><b>{t(x.name)}</b><small>{t(x.when)}</small></span>
                <em>{x.fee(total) === 0 ? t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" }) : eur(x.fee(total))}</em>
              </label>
            ))}
          </fieldset>
        )}
        <dl className="ln-sum">
          <div><dt>{t({ en: "Objects", fr: "Objets", ar: "القطع", da: "القطع" })}</dt><dd>{eur(sub)}</dd></div>
          <div><dt>{t(d.name)}</dt><dd>{fee === 0 ? t({ en: "Free", fr: "Offerte", ar: "مجاني", da: "فابور" }) : eur(fee)}</dd></div>
          <div className="ln-sum-total"><dt>{t({ en: "Total, VAT included", fr: "Total TTC", ar: "المجموع شاملًا الضريبة", da: "المجموع مع الضريبة" })}</dt><dd>{eur(sum)}</dd></div>
        </dl>
      </section>

      <section className="ln-bag-pay" aria-labelledby="bag-pay">
        <h2 id="bag-pay" className="ln-bag-h">{t({ en: "Where it goes", fr: "Où l’envoyer", ar: "إلى أين نرسله", da: "فين نصيفطوه" })}</h2>
        <p className="ln-fine">{t({ en: "Payment is taken when the parcel leaves Paris. You will receive a link by email to pay by card.", fr: "Le paiement est prélevé au départ du colis de Paris. Vous recevrez un lien par e-mail pour payer par carte.", ar: "يُستوفى الدفع عند مغادرة الطرد باريس. ستصلك رسالة فيها رابط للدفع بالبطاقة.", da: "الخلاص كيتاخد ملي كيخرج الكولي من باريس. غادي يوصلك ليان فالإيميل باش تخلّص بالكارطة." })}</p>
        <SmartForm
          site="lumiere-noire-order"
          submitLabel={t({ en: `Place the order, ${eur(sum)}`, fr: `Passer la commande, ${eur(sum)}`, ar: `أكّد الطلب، ${eur(sum)}`, da: `أكّد الطلب، ${eur(sum)}` })}
          fields={[
            { name: "name", label: t({ en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" }), required: true, autoComplete: "name" },
            { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
            { name: "phone", label: t({ en: "Phone, for the courier", fr: "Téléphone, pour le livreur", ar: "الهاتف، لمندوب التوصيل", da: "التيليفون، للموزّع" }), type: "tel", autoComplete: "tel", half: true },
            ...(ship === "paris" ? [] : [
              { name: "address", label: t({ en: "Street and number", fr: "Rue et numéro", ar: "الشارع والرقم", da: "الزنقة والرقم" }), required: true, autoComplete: "street-address" },
              { name: "postcode", label: t({ en: "Postcode", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البوسطال" }), required: true, autoComplete: "postal-code", half: true },
              { name: "city", label: t({ en: "City", fr: "Ville", ar: "المدينة", da: "المدينة" }), required: true, autoComplete: "address-level2", half: true },
            ] as const),
          ]}
          success={() => (
            <>
              <Placed onPlaced={() => { if (!placed) { setPlaced({ lines, sub: total, fee }); clear(); } }} />
              <p className="ln-done-h">{t({ en: "Order placed.", fr: "Commande passée.", ar: "تمّ الطلب.", da: "الطلب تدار." })}</p>
              <p>{ship === "paris"
                ? t({ en: "We will email you when it is ready at the Salle Noire. Bring the reference.", fr: "Nous vous écrirons quand elle sera prête à la Salle Noire. Apportez la référence.", ar: "سنراسلك حين يصبح جاهزًا في سال نوار. أحضر المرجع معك.", da: "غادي نكتبو ليك ملي يكون واجد ف سال نوار. جيب المرجع معاك." })
                : t({ en: "A confirmation and the payment link are on their way to your inbox.", fr: "La confirmation et le lien de paiement arrivent dans votre boîte mail.", ar: "التأكيد ورابط الدفع في طريقهما إلى بريدك.", da: "التأكيد والليان ديال الخلاص جايين فالإيميل ديالك." })}</p>
            </>
          )}
        />
      </section>
    </div>
  );
}
