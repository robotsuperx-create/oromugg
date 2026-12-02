"use client";
import { useId, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, PLANS, PLAN_FACTS, arrow, aWeek, monthlyCost, usd, usd2 } from "./data";

/** Membership as arithmetic: say how often you will train and every plan is priced for that month. */
export function PlanMaths() {
  const i = useI18n();
  const { t } = i;
  const money = (n: number) => usd(i, n);
  const uid = useId().replace(/:/g, "");
  const [n, setN] = useState(2);
  const classes = n * 4;
  const costs = PLANS.map((p) => monthlyCost(p.id, n));
  const best = PLANS[costs.indexOf(Math.min(...costs))].id;
  const L = { plan: t({ en: "Plan", fr: "Formule", ar: "الخطة", da: "الاشتراك" }), price: t({ en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" }), classes: t({ en: "Classes", fr: "Cours", ar: "الحصص", da: "الحصص" }), per: t({ en: "Per class", fr: "Par cours", ar: "للحصة", da: "للحصة" }), gym: t({ en: "Open gym", fr: "Accès libre", ar: "الصالة المفتوحة", da: "الصالة الحرة" }), terms: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) };
  const monthAt = t({ en: `Your month at ${n} a week`, fr: `Votre mois à ${aWeek(i, n)}`, ar: `شهرك عند ${aWeek(i, n)}`, da: `الشهر ديالك ب${aWeek(i, n)}` });
  return (
    <div className="fg-maths">
      <fieldset className="fg-seg fg-maths-n">
        <legend>{t({ en: "How many classes a week?", fr: "Combien de cours par semaine ?", ar: "كم حصة في الأسبوع؟", da: "شحال من حصة ف السيمانة؟" })}</legend>
        {[1, 2, 3, 4, 5].map((v) => <label key={v}><input type="radio" name={`${uid}-n`} checked={n === v} onChange={() => setN(v)} /><span>{v}</span></label>)}
      </fieldset>
      <table className="fg-plans-t">
        <caption className="fg-sr">{t({ en: `Plans compared at ${n} classes a week`, fr: `Formules comparées à ${n} cours par semaine`, ar: `مقارنة الخطط عند ${n} حصص أسبوعيًا`, da: `مقارنة الاشتراكات ب${n} حصص ف السيمانة` })}</caption>
        <thead>
          <tr><th scope="col">{L.plan}</th><th scope="col">{L.price}</th><th scope="col">{L.classes}</th><th scope="col" aria-live="polite">{monthAt}</th><th scope="col">{L.per}</th><th scope="col">{L.gym}</th><th scope="col">{L.terms}</th><th scope="col"><span className="fg-sr">{t({ en: "Start", fr: "Commencer", ar: "ابدأ", da: "بدا" })}</span></th></tr>
        </thead>
        <tbody>
          <tr className="fg-plans-free">
            <th scope="row"><b>{t({ en: "First class", fr: "Premier cours", ar: "الحصة الأولى", da: "أول حصة" })}</b><em>{t({ en: "Start here", fr: "Commencez ici", ar: "ابدأ من هنا", da: "بدا من هنا" })}</em></th>
            <td data-l={L.price}><b>{money(0)}</b></td>
            <td data-l={L.classes}>{t({ en: "1, any beginner-friendly class", fr: "1, n’importe quel cours accessible aux débutants", ar: "حصة واحدة، أي حصة مناسبة للمبتدئين", da: "وحدة، أي حصة مناسبة للمبتدئين" })}</td>
            <td data-l={t({ en: "Your month", fr: "Votre mois", ar: "شهرك", da: "الشهر ديالك" })}><b>{money(0)}</b></td>
            <td data-l={L.per}>{usd2(i, 0)}</td>
            <td data-l={L.gym}>{t({ en: "A look round", fr: "Une visite des lieux", ar: "جولة في المكان", da: "دورة ف البلاصة" })}</td>
            <td data-l={L.terms}>{t({ en: "No card. No pitch.", fr: "Sans carte. Sans discours.", ar: "دون بطاقة. دون عروض بيع.", da: "بلا كارطة. بلا بيع." })}</td>
            <td><Link className="fg-btn fg-btn-sm fg-btn-dark" href={`${BASE}/trial`}>{t({ en: "Book it free", fr: "Réserver gratuitement", ar: "احجزها مجانًا", da: "حجزها بلاش" })}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></Link></td>
          </tr>
          {PLANS.map((p, k) => {
            const facts = PLAN_FACTS[p.id];
            const extra = p.id === "core" && classes > 8 ? t({ en: `8 included, ${classes - 8} drop-ins`, fr: `8 inclus, ${classes - 8} à l’unité`, ar: `8 مشمولة، و${classes - 8} منفردة`, da: `8 داخلين، و${classes - 8} بوحدهم` }) : p.id === "pack" ? t({ en: `${classes} from your pack`, fr: `${classes} pris sur votre carnet`, ar: `${classes} من باقتك`, da: `${classes} من الباقة ديالك` }) : p.id === "drop" ? (i.rtl ? `${classes} × ${usd(i, 25)}` : `${classes} × ${usd(i, 25)}`) : p.id === "core" ? t({ en: "All 8 included", fr: "Les 8 inclus", ar: "الحصص الثماني مشمولة", da: "التمنية كاملين داخلين" }) : t({ en: `${classes} classes`, fr: `${classes} cours`, ar: `${classes} حصة`, da: `${classes} حصة` });
            return (
              <tr key={p.id} data-best={best === p.id || undefined}>
                <th scope="row"><b>{t(p.name)}</b>{best === p.id && <em>{t({ en: `Cheapest at ${n} a week`, fr: `Le moins cher à ${n} par semaine`, ar: `الأرخص عند ${n} أسبوعيًا`, da: `الأرخص ب${n} ف السيمانة` })}</em>}</th>
                <td data-l={L.price}><b>{usd(i, p.price)}</b><small>/{t(p.per)}</small></td>
                <td data-l={L.classes}>{p.id === "drop" ? "1" : p.id === "pack" ? t({ en: "10, valid 3 months", fr: "10, valables 3 mois", ar: "10، صالحة 3 أشهر", da: "10، صالحين 3 شهور" }) : p.id === "core" ? t({ en: "8 a month", fr: "8 par mois", ar: "8 شهريًا", da: "8 ف الشهر" }) : t({ en: "Unlimited", fr: "Illimité", ar: "غير محدودة", da: "بلا حدود" })}</td>
                <td data-l={monthAt}><b>{money(costs[k])}</b><small>{extra}</small></td>
                <td data-l={L.per}>{usd2(i, costs[k] / classes)}</td>
                <td data-l={L.gym}>{facts.gym ? t({ en: "5am to 11pm", fr: "5 h – 23 h", ar: "5:00 – 23:00", da: "5:00 – 23:00" }) : t({ en: "Not included", fr: "Non inclus", ar: "غير مشمولة", da: "ما داخلاش" })}</td>
                <td data-l={L.terms}>{t(facts.terms)}</td>
                <td>{p.id === "drop" ? <Link className="fg-btn fg-btn-sm fg-btn-ghost" href={`${BASE}/schedule`}>{t({ en: "Book a class", fr: "Réserver un cours", ar: "احجز حصة", da: "حجز حصة" })}</Link> : <Link className="fg-btn fg-btn-sm fg-btn-ghost" href={`${BASE}/join?plan=${p.id}`}>{p.recurring ? t({ en: `Start ${t(p.name)}`, fr: `Choisir ${t(p.name)}`, ar: `ابدأ ${t(p.name)}`, da: `بدا ${t(p.name)}` }) : t({ en: "Buy a pack", fr: "Acheter un carnet", ar: "اشترِ باقة", da: "شري باقة" })}</Link>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="fg-maths-note">{t({ en: "The maths: four weeks to the month. A pack works out at $21 a class. Core covers eight classes; any more that month are $25 drop-ins. Unlimited is $189 however often you come.", fr: `Le calcul : quatre semaines par mois. Un carnet revient à ${usd(i, 21)} le cours. Core couvre huit cours ; au-delà, ce sont des séances à l’unité à ${usd(i, 25)}. Illimité coûte ${usd(i, 189)} quelle que soit votre fréquence.`, ar: `الحساب: أربعة أسابيع في الشهر. تكلفة الحصة في الباقة ${usd(i, 21)}. تغطي Core ثماني حصص، وأي حصة إضافية في ذلك الشهر منفردة بـ${usd(i, 25)}. أما غير المحدود فبـ${usd(i, 189)} مهما تكرّر حضورك.`, da: `الحساب: ربع سيمانات ف الشهر. الحصة ف الباقة كتجي ب${usd(i, 21)}. Core فيه تمنية حصص؛ وأي حصة زايدة ف داك الشهر بوحدها ب${usd(i, 25)}. وبلا حدود ب${usd(i, 189)} كيفما كان شحال كتجي.` })}</p>
    </div>
  );
}
