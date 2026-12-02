"use client";
import { useState } from "react";
import { SmartForm } from "@/kit/forms";
import { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { CARE_PLAN, COVER, TREATMENTS, insuranceEstimate, treatmentById, usd, type Cover } from "./data";

const EXTRA: { id: string; name: Tx; price: number; cover: Cover }[] = [
  { id: "filling", price: 180, cover: "basic", name: { en: "One tooth-coloured filling", fr: "Une obturation couleur dent", ar: "حشوة واحدة بلون السن", da: "حشوة وحدة بلون السنة" } },
  { id: "crown", price: 1250, cover: "major", name: { en: "A porcelain crown", fr: "Une couronne en céramique", ar: "تاج من البورسلين", da: "كورونة ديال البورسلين" } },
  { id: "rct", price: 950, cover: "basic", name: { en: "Root canal, front tooth", fr: "Traitement de canal, dent de devant", ar: "علاج عصب لسنّ أمامية", da: "علاج العصب، سنة ديال القدام" } },
  { id: "implant", price: 4200, cover: "major", name: { en: "Single implant with crown", fr: "Un implant avec sa couronne", ar: "زرعة واحدة مع التاج", da: "زرعة وحدة مع الكورونة" } },
  { id: "aligners", price: 3900, cover: "ortho", name: { en: "Clear aligners, full treatment", fr: "Aligneurs transparents, traitement complet", ar: "مقوّمات شفافة، علاج كامل", da: "تقويم شفاف، العلاج كامل" } },
  { id: "trays", price: 295, cover: "cosmetic", name: { en: "Take-home whitening trays", fr: "Gouttières de blanchiment à domicile", ar: "قوالب تبييض منزلية", da: "قوالب ديال التبييض للدار" } },
];

export function Estimator() {
  const i = useI18n();
  const { t } = i;
  const items = [...TREATMENTS.filter((x) => x.visit.price > 0).map((x) => ({ id: x.id, name: x.visit.name, price: x.visit.price, cover: x.cover })), ...EXTRA];
  const [id, setId] = useState("checkup");
  const [pay, setPay] = useState<"ppo" | "care" | "self">("ppo");
  const [ded, setDed] = useState(50);
  const it = items.find((x) => x.id === id)!;
  const e = insuranceEstimate(it.price, it.cover, pay, ded);
  return (
    <div className="bs-est">
      <div className="bs-est-form">
        <div className="bs-field"><label htmlFor="est-t">{t({ en: "Treatment", fr: "Soin", ar: "العلاج", da: "العلاج" })}</label><select id="est-t" value={id} onChange={(x) => setId(x.target.value)}>{items.map((x) => <option key={x.id} value={x.id}>{t(x.name)} · {usd(i, x.price)}</option>)}</select></div>
        <p className="bs-label">{t({ en: "How will you pay?", fr: "Comment allez-vous payer ?", ar: "كيف ستدفع؟", da: "كيفاش غادي تخلص؟" })}</p>
        <div className="bs-seg" role="radiogroup" aria-label={t({ en: "How will you pay", fr: "Mode de paiement", ar: "طريقة الدفع", da: "طريقة الخلاص" })}>
          {([["ppo", { en: "Dental insurance", fr: "Assurance dentaire", ar: "تأمين الأسنان", da: "تأمين السنان" }], ["care", { en: "Care plan", fr: "Forfait Care", ar: "اشتراك Care", da: "اشتراك Care" }], ["self", { en: "Paying myself", fr: "Je paie moi-même", ar: "أدفع بنفسي", da: "كنخلص من جيبي" }]] as const).map(([k, l]) => <button key={k} type="button" role="radio" aria-checked={pay === k} onClick={() => setPay(k)}>{t(l)}</button>)}
        </div>
        {pay === "ppo" && (
          <div className="bs-field">
            <label htmlFor="est-d">{t({ en: "Deductible left this year:", fr: "Franchise restante cette année :", ar: "المتبقي من مبلغ التحمّل هذا العام:", da: "شحال باقي ليك ف الفرانشيز هاد العام:" })} <b>{usd(i, ded)}</b></label>
            <input id="est-d" type="range" min={0} max={100} step={25} value={ded} onChange={(x) => setDed(Number(x.target.value))} />
          </div>
        )}
      </div>
      <div className="bs-est-out" aria-live="polite">
        <p className="bs-kicker">{t({ en: `${t(COVER[it.cover].label)} care`, fr: `Soins : ${t(COVER[it.cover].label).toLowerCase()}`, ar: t(COVER[it.cover].label), da: t(COVER[it.cover].label) })}</p>
        <p className="bs-est-you"><small>{t({ en: "You'd pay about", fr: "Vous paieriez environ", ar: "ستدفع نحو", da: "غادي تخلص تقريبا" })}</small>{usd(i, e.you)}</p>
        <div className="bs-est-bar" aria-hidden="true"><i style={{ width: `${it.price ? (e.plan / it.price) * 100 : 0}%` }} /></div>
        <dl>
          <div><dt>{t({ en: "Full price", fr: "Prix total", ar: "السعر الكامل", da: "الثمن كامل" })}</dt><dd>{usd(i, it.price)}</dd></div>
          <div><dt>{pay === "care" ? t({ en: "Care plan saves", fr: "Économie avec Care", ar: "يوفّر اشتراك Care", da: "الاشتراك ديال Care كيوفّر" }) : pay === "ppo" ? t({ en: "Your plan pays about", fr: "Votre assurance paie environ", ar: "يدفع تأمينك نحو", da: "التأمين ديالك كيخلص تقريبا" }) : t({ en: "Covered", fr: "Pris en charge", ar: "المغطّى", da: "المغطّي" })}</dt><dd>{usd(i, e.plan)}</dd></div>
        </dl>
        <p className="bs-small">{t(e.note)}</p>
        <p className="bs-muted bs-small">{t({
          en: `An estimate based on typical PPO plans${pay === "care" ? ` and the $${CARE_PLAN.monthly} a month Care plan` : ""}. We confirm your actual benefits before your visit${treatmentById(id) ? "" : ", and quote treatment in writing first"}.`,
          fr: `Une estimation fondée sur les assurances PPO habituelles${pay === "care" ? ` et le forfait Care à ${usd(i, CARE_PLAN.monthly)} par mois` : ""}. Nous confirmons vos droits réels avant la visite${treatmentById(id) ? "" : ", et chiffrons le soin par écrit d’abord"}.`,
          ar: `تقدير مبني على خطط PPO المعتادة${pay === "care" ? ` واشتراك Care بسعر ${usd(i, CARE_PLAN.monthly)} شهريًا` : ""}. نؤكد مزاياك الفعلية قبل زيارتك${treatmentById(id) ? "" : "، ونقدّم سعر العلاج مكتوبًا أولًا"}.`,
          da: `تقدير على حساب التأمينات PPO العادية${pay === "care" ? ` والاشتراك ديال Care بـ${usd(i, CARE_PLAN.monthly)} ف الشهر` : ""}. كنأكدو الحقوق ديالك بصح قبل الزيارة${treatmentById(id) ? "" : "، وكنعطيوك الثمن ديال العلاج مكتوب هو اللول"}.`,
        })}</p>
      </div>
    </div>
  );
}

export function CarePlanForm() {
  const i = useI18n();
  const { t } = i;
  return (
    <SmartForm site="brightsmile-care" submitLabel={t({ en: "Join the Care plan", fr: "Adhérer au forfait Care", ar: "اشترك في Care", da: "دخل ف الاشتراك ديال Care" })}
      fields={[
        { name: "name", label: t({ en: "Name of the person joining", fr: "Nom de la personne adhérente", ar: "اسم المشترك", da: "السمية ديال اللي غادي يشترك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "phone", label: t({ en: "Mobile", fr: "Portable", ar: "الجوال", da: "البورطابل" }), type: "tel", autoComplete: "tel", half: true },
        { name: "billing", label: t({ en: "Pay", fr: "Paiement", ar: "الدفع", da: "الخلاص" }), type: "select", required: true, options: [
          t({ en: `Monthly, $${CARE_PLAN.monthly}`, fr: `Mensuel, ${usd(i, CARE_PLAN.monthly)}`, ar: `شهريًا، ${usd(i, CARE_PLAN.monthly)}`, da: `بالشهر، ${usd(i, CARE_PLAN.monthly)}` }),
          t({ en: `Yearly, $${CARE_PLAN.yearly}`, fr: `Annuel, ${usd(i, CARE_PLAN.yearly)}`, ar: `سنويًا، ${usd(i, CARE_PLAN.yearly)}`, da: `بالعام، ${usd(i, CARE_PLAN.yearly)}` }),
        ], half: true },
      ]}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        return t({
          en: <><h3>Welcome to the Care plan, {first}.</h3><p>We&apos;ve emailed {email} a secure link to set up payment. Your plan starts the day it&apos;s paid, and you can book your first checkup straight away.</p></>,
          fr: <><h3>Bienvenue dans le forfait Care, {first}.</h3><p>Nous avons envoyé à {email} un lien sécurisé pour mettre en place le paiement. Votre forfait démarre le jour du paiement, et vous pouvez réserver votre premier bilan tout de suite.</p></>,
          ar: <><h3>مرحبًا بك في اشتراك Care يا {first}.</h3><p>أرسلنا إلى {email} رابطًا آمنًا لإعداد الدفع. يبدأ اشتراكك يوم الدفع، ويمكنك حجز فحصك الأول فورًا.</p></>,
          da: <><h3>مرحبا بيك ف الاشتراك ديال Care، {first}.</h3><p>صيفطنا لـ{email} لينك آمن باش توجد الخلاص. الاشتراك كيبدا نهار تخلص، وتقدر تحجز أول فحص ديالك دغيا.</p></>,
        });
      }}
    />
  );
}
