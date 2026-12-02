"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { BASE, COVER, GROUP_WORD, TREATMENTS, fromNum, fromText, mins, ppoText, priceText } from "./data";

const TABS: [string, Tx][] = [
  ["All", { en: "Everything", fr: "Tout", ar: "الكل", da: "كلشي" }],
  ["Prevent", { en: "Prevention", fr: "Prévention", ar: "الوقاية", da: "الوقاية" }],
  ["Repair", { en: "Repairs", fr: "Réparations", ar: "الإصلاح", da: "الإصلاح" }],
  ["Smile", { en: "Cosmetic", fr: "Esthétique", ar: "التجميل", da: "التجميل" }],
  ["Urgent", { en: "Urgent", fr: "Urgence", ar: "طوارئ", da: "مستعجل" }],
];
const COL = {
  treatment: { en: "Treatment", fr: "Soin", ar: "العلاج", da: "العلاج" },
  what: { en: "What happens", fr: "Déroulement", ar: "ما يحدث", da: "شنو كيوقع" },
  chair: { en: "Chair time", fr: "Au fauteuil", ar: "مدة الجلسة", da: "الوقت ف الكرسي" },
  without: { en: "Without insurance", fr: "Sans assurance", ar: "بدون تأمين", da: "بلا تأمين" },
  noIns: { en: "No insurance", fr: "Sans assurance", ar: "بدون تأمين", da: "بلا تأمين" },
  ppo: { en: "Typical PPO plan", fr: "Assurance PPO type", ar: "تأمين PPO معتاد", da: "تأمين PPO عادي" },
  withPpo: { en: "With a PPO plan", fr: "Avec une assurance PPO", ar: "مع تأمين PPO", da: "مع تأمين PPO" },
  book: { en: "Book", fr: "Réserver", ar: "احجز", da: "حجز" },
} satisfies Record<string, Tx>;

/** The fee schedule: every visit with what happens, chair time and both prices, filtered by kind of care. */
export function PriceSchedule() {
  const i = useI18n();
  const { t, lang } = i;
  const lower = (v: string) => (lang === "en" || lang === "fr" ? v.toLowerCase() : v);
  const [tab, setTab] = useState<string>("All");
  const rows = TREATMENTS.filter((x) => tab === "All" || x.group === tab);
  return (
    <div className="bs-sched">
      <fieldset className="bs-sched-tabs">
        <legend className="bs-sr">{t({ en: "Show treatments for", fr: "Afficher les soins", ar: "اعرض العلاجات", da: "ورّيني العلاجات ديال" })}</legend>
        {TABS.map(([id, label]) => (
          <label key={id}>
            <input type="radio" name="bs-sched" value={id} checked={tab === id} onChange={() => setTab(id)} />
            <span>{t(label)}<i>{id === "All" ? TREATMENTS.length : TREATMENTS.filter((x) => x.group === id).length}</i></span>
          </label>
        ))}
      </fieldset>
      <table className="bs-sched-table">
        <caption className="bs-sr">{t({ en: "Treatments with chair time, price without insurance and typical cost with a PPO plan", fr: "Les soins avec leur durée au fauteuil, leur prix sans assurance et leur coût habituel avec une assurance PPO", ar: "العلاجات مع مدة الجلسة والسعر بدون تأمين والتكلفة المعتادة مع تأمين PPO", da: "العلاجات مع الوقت ف الكرسي، الثمن بلا تأمين وشحال غالبا مع تأمين PPO" })}</caption>
        <thead>
          <tr><th scope="col">{t(COL.treatment)}</th><th scope="col">{t(COL.what)}</th><th scope="col">{t(COL.chair)}</th><th scope="col">{t(COL.without)}</th><th scope="col">{t(COL.ppo)}</th><th scope="col"><span className="bs-sr">{t(COL.book)}</span></th></tr>
        </thead>
        <tbody aria-live="polite">
          {rows.map((x) => {
            const cover = COVER[x.cover];
            const pct = Math.round(cover.ppo * 100);
            return (
              <tr key={x.id}>
                <th scope="row">
                  <Link href={`${BASE}/treatments/${x.slug}`}>{t(x.name)}</Link>
                  <small style={{ ["--dot" as string]: x.color }}>{t(GROUP_WORD[x.group])}</small>
                </th>
                <td data-l={t(COL.what)} className="bs-sched-what">{t(x.short)}</td>
                <td data-l={t(COL.chair)} className="bs-num">{mins(i, x.visit.mins)}</td>
                <td data-l={t(COL.noIns)} className="bs-num"><b>{priceText(i, x)}</b>{fromNum(x) > x.visit.price && <small>{t({ en: `${lower(t(x.visit.name))} · treatment ${fromText(i, x)}`, fr: `${lower(t(x.visit.name))} · soin ${fromText(i, x)}`, ar: `${t(x.visit.name)} · العلاج ${fromText(i, x)}`, da: `${t(x.visit.name)} · العلاج ${fromText(i, x)}` })}</small>}</td>
                <td data-l={t(COL.withPpo)} className="bs-num"><b>{ppoText(i, x)}</b><small>{cover.ppo === 0
                  ? t({ en: "cosmetic care", fr: "soin esthétique", ar: "علاج تجميلي", da: "علاج ديال التجميل" })
                  : t({ en: `${lower(t(cover.label))} · plan pays about ${pct}%`, fr: `${lower(t(cover.label))} · l’assurance paie environ ${pct} %`, ar: `${t(cover.label)} · يدفع التأمين نحو ${pct}%`, da: `${t(cover.label)} · التأمين كيخلص تقريبا ${pct}%` })}</small></td>
                <td className="bs-sched-go"><Link href={`${BASE}/book?treatment=${x.id}`} aria-label={t({ en: `Book ${lower(t(x.visit.name))}`, fr: `Réserver : ${lower(t(x.visit.name))}`, ar: `احجز: ${t(x.visit.name)}`, da: `حجز: ${t(x.visit.name)}` })}>{t(COL.book)}</Link></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="bs-sched-foot">{t({ en: "PPO figures assume $50 of your deductible is left and your plan pays the usual share. We check your own benefits before the visit and give you a written estimate before any treatment.", fr: "Les montants PPO supposent qu’il vous reste 50 $ de franchise et que votre assurance paie sa part habituelle. Nous vérifions vos droits avant la visite et vous remettons un devis écrit avant tout soin.", ar: "تفترض أرقام PPO أن المتبقي من مبلغ التحمّل ⁦$50⁩ وأن خطتك تدفع حصتها المعتادة. نتحقق من مزاياك قبل الزيارة ونعطيك تقديرًا مكتوبًا قبل أي علاج.", da: "الأرقام ديال PPO محسوبين على أساس باقي ليك ⁦$50⁩ ديال الفرانشيز والتأمين كيخلص الحصة العادية ديالو. كنشوفو الحقوق ديالك قبل الزيارة وكنعطيوك تقدير مكتوب قبل أي علاج." })}</p>
    </div>
  );
}
