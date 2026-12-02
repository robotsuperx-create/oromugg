"use client";
import type { Tx } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { CLOSINGS, DEFAULT_PROFILE, TAG_LABEL, TVA_DAYS, TVA_LABEL, addDays, daysUntil, deadlines, ics, ym, type Deadline, type Forme, type Profile, type TvaRegime } from "./data";
import { download, useFx, useToday } from "./ui";

const FORMES: [Forme, Tx][] = [
  ["societe", { fr: "Société à l’IS", en: "Company (corporation tax)", ar: "شركة خاضعة للضريبة على الشركات", da: "شركة فالضريبة على الشركات" }],
  ["ei", { fr: "Entreprise individuelle", en: "Sole trader", ar: "مقاولة فردية", da: "شركة فردية" }],
  ["micro", { fr: "Micro-entreprise", en: "Micro-enterprise", ar: "مقاولة ذاتية", da: "مقاول ذاتي" }],
];

/** Calendrier fiscal personnalisé sur douze mois, exportable dans un agenda. */
export function FiscalCalendar() {
  const today = useToday();
  const { l, t, mon, dayMonth, monthLabel, relDays } = useFx();
  const [p, setP] = useDemoStore<Profile>("cm-profile", DEFAULT_PROFILE);
  const set = (x: Partial<Profile>) => setP({ ...p, ...x });
  const list = today ? deadlines(p, today, addDays(today, 365), l) : [];
  const groups = list.reduce<Record<string, Deadline[]>>((acc, d) => { (acc[ym(d.date)] ??= []).push(d); return acc; }, {});
  return (
    <div className="cm-cal">
      <aside className="cm-cal-side" aria-label={t({ fr: "Votre entreprise", en: "Your business", ar: "مقاولتك", da: "الشركة ديالك" })}>
        <fieldset className="cm-fs">
          <legend>{t({ fr: "Forme", en: "Legal form", ar: "الشكل", da: "الشكل" })}</legend>
          <div className="cm-seg cm-seg-col">{FORMES.map(([v, lab]) => <button type="button" key={v} aria-pressed={p.forme === v} onClick={() => set({ forme: v, tva: v === "micro" ? "franchise" : p.tva === "franchise" ? "mensuelle" : p.tva, ...(v === "micro" ? { salaries: 0 } : {}) })}>{t(lab)}</button>)}</div>
        </fieldset>
        <label className="cm-fld"><span>{t({ fr: "Régime de TVA", en: "VAT scheme", ar: "نظام الضريبة على القيمة المضافة", da: "النظام ديال الـTVA" })}</span><select value={p.tva} onChange={(e) => set({ tva: e.target.value as TvaRegime })}>{(Object.keys(TVA_LABEL) as TvaRegime[]).map((x) => <option key={x} value={x}>{t(TVA_LABEL[x])}</option>)}</select></label>
        {p.tva !== "franchise" && <label className="cm-fld"><span>{t({ fr: "Date limite de TVA", en: "VAT deadline", ar: "آخر أجل للضريبة", da: "آخر أجل ديال الـTVA" })}</span><select value={p.tvaDay} onChange={(e) => set({ tvaDay: Number(e.target.value) })}>{TVA_DAYS.map((n) => <option key={n} value={n}>{t({ fr: `le ${n} du mois`, en: `the ${n}${n === 21 ? "st" : n === 22 ? "nd" : n === 23 ? "rd" : "th"} of the month`, ar: `يوم ${n} من الشهر`, da: `نهار ${n} فالشهر` })}</option>)}</select><small>{t({ fr: "Indiquée dans votre espace professionnel sur impots.gouv.fr.", en: "Shown in your business account on impots.gouv.fr.", ar: "مبيَّن في فضائك المهني على impots.gouv.fr.", da: "كتلقاه فالفضاء المهني ديالك ف impots.gouv.fr." })}</small></label>}
        {p.forme === "societe" && <label className="cm-fld"><span>{t({ fr: "Clôture de l’exercice", en: "Year-end", ar: "إقفال السنة المالية", da: "الإغلاق ديال العام المالي" })}</span><select value={p.closing} onChange={(e) => set({ closing: e.target.value })}>{CLOSINGS.map((v) => <option key={v} value={v}>{dayMonth(`2026-${v}`)}</option>)}</select></label>}
        {p.forme === "micro" && (
          <fieldset className="cm-fs"><legend>{t({ fr: "Déclaration URSSAF", en: "URSSAF return", ar: "تصريح URSSAF", da: "التصريح عند URSSAF" })}</legend><div className="cm-seg">{(["mensuelle", "trimestrielle"] as const).map((v) => <button type="button" key={v} aria-pressed={p.microPeriod === v} onClick={() => set({ microPeriod: v })}>{v === "mensuelle" ? t({ fr: "Mensuelle", en: "Monthly", ar: "شهرية", da: "كل شهر" }) : t({ fr: "Trimestrielle", en: "Quarterly", ar: "فصلية", da: "كل تلت شهور" })}</button>)}</div></fieldset>
        )}
        <fieldset className="cm-fs"><legend>{t({ fr: "Salariés", en: "Employees", ar: "الأجراء", da: "الخدامة" })}</legend><div className="cm-seg">{([[0, { fr: "Aucun", en: "None", ar: "لا أحد", da: "حتى واحد" }], [2, { fr: "1 à 49", en: "1 to 49", ar: "من 1 إلى 49", da: "من 1 حتى ل 49" }]] as [number, Tx][]).map(([v, lab]) => <button type="button" key={v} aria-pressed={(p.salaries > 0) === (v > 0)} onClick={() => set({ salaries: v })}>{t(lab)}</button>)}</div></fieldset>
      </aside>
      <div className="cm-cal-main">
        <div className="cm-cal-bar">
          <p aria-live="polite"><b>{list.length}</b> {t({ fr: "échéances dans les douze prochains mois", en: "deadlines in the next twelve months", ar: "أجلًا خلال الأشهر الاثني عشر المقبلة", da: "ديال الآجال ف 12 شهر الجايين" })}</p>
          <button type="button" className="cm-btn cm-btn-sm" disabled={!list.length} onClick={() => download("calendrier-fiscal.ics", ics(list.map((d) => ({ uid: `cal-${d.key}`, date: d.date, title: d.label, detail: d.detail }))))}>{t({ fr: "Ajouter à mon agenda (.ics)", en: "Add to my calendar (.ics)", ar: "أضف إلى رزنامتي (.ics)", da: "زيد للأجندة ديالي (.ics)" })}</button>
          <button type="button" className="cm-btn cm-btn-ghost cm-btn-sm" onClick={() => window.print()}>{t({ fr: "Imprimer", en: "Print", ar: "طباعة", da: "طبع" })}</button>
        </div>
        {!today ? <div className="cm-skel" aria-hidden="true" /> : Object.entries(groups).map(([m, items]) => (
          <section key={m} className="cm-cal-month" aria-labelledby={`cal-${m}`}>
            <h3 id={`cal-${m}`}>{monthLabel(m)}</h3>
            <ul className="cm-dl">
              {items.map((x) => (
                <li key={x.key} data-tag={x.tag}>
                  <span className="cm-date"><b>{Number(x.date.slice(8, 10))}</b>{mon(x.date)}</span>
                  <div><p className="cm-dl-h"><span className="cm-tag">{t(TAG_LABEL[x.tag])}</span>{x.label}</p><p className="cm-dl-d">{x.detail}</p></div>
                  <p className="cm-dl-s"><small>{relDays(daysUntil(today, x.date))}</small></p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="cm-fine">{t({ fr: "Quand une échéance tombe un week-end ou un jour férié, elle est en principe reportée au premier jour ouvré suivant. Les dates des déclarations annuelles sont confirmées chaque année par l’administration fiscale ; vérifiez-les dans votre espace professionnel.", en: "When a deadline falls on a weekend or public holiday, it normally moves to the next working day. Annual return dates are confirmed each year by the tax authority; check them in your business account.", ar: "حين يصادف أجلٌ عطلة نهاية الأسبوع أو يوم عطلة رسمية، يُؤجَّل مبدئيًا إلى أول يوم عمل موالٍ. تؤكد الإدارة الضريبية تواريخ التصريحات السنوية كل سنة؛ تحقق منها في فضائك المهني.", da: "إلا طاح شي أجل نهار السبت، الحد ولا نهار عطلة، كيتأخر عادة لأول نهار ديال الخدمة من بعد. التواريخ ديال التصريحات السنوية كتأكدهم الإدارة ديال الضرائب كل عام؛ تأكد منهم فالفضاء المهني ديالك." })}</p>
      </div>
    </div>
  );
}
