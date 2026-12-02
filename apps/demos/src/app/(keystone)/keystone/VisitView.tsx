"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { BASE, KINDS, KIND_SHORT, PHONE, WINDOWS, addDays, finishById, fmt, money, sqft, windowFree, windowText, type Visit } from "./data";
import { useToday, useVisits } from "./ui";

function ics(i: I18n, v: Visit) {
  const startH = { "8–10am": 8, "10am–12pm": 10, "1–3pm": 13, "3–5pm": 15 }[v.window] ?? 9;
  const d = v.day.replaceAll("-", "");
  const h = (n: number) => `${String(n).padStart(2, "0")}0000`;
  const room = i.t(KINDS[v.est.kind].name);
  const summary = i.t({ en: `Keystone site visit (${room})`, fr: `Visite technique Keystone (${room})`, ar: `زيارة Keystone الميدانية (${room})`, da: `زيارة Keystone (${room})` });
  const desc = i.t({ en: `Estimator arrives in the ${v.window} window. Ref ${v.ref}.`, fr: `L’estimateur arrive entre ${windowText(i, v.window)}. Réf. ${v.ref}.`, ar: `يصل المقدّر خلال الفترة ${windowText(i, v.window)}. المرجع ${v.ref}.`, da: `المقدر كيوصل ف ${windowText(i, v.window)}. الرقم ${v.ref}.` }).replace(/[⁦-⁩]/g, "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Keystone Renovations//Visits//EN", "BEGIN:VEVENT", `UID:${v.ref}@keystone.example`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}`,
    `DTSTART;TZID=America/Denver:${d}T${h(startH)}`, `DTEND;TZID=America/Denver:${d}T${h(startH + 2)}`, `SUMMARY:${summary}`, `LOCATION:${v.address.replaceAll(",", "\\,")}`,
    `DESCRIPTION:${desc} ${PHONE}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

export function VisitView({ refId }: { refId: string }) {
  const i = useI18n();
  const { t } = i;
  const [visits, setVisits] = useVisits();
  const today = useToday();
  const params = useSearchParams();
  const [moving, setMoving] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const x = setTimeout(() => setLoaded(true), 60); return () => clearTimeout(x); }, []);
  const v = visits.find((x) => x.ref === refId);
  const tel = <a href="tel:+17205550117" dir="ltr">{PHONE}</a>;
  const ref = (r: string) => <bdi dir="ltr">{r}</bdi>;
  const up = (s: string) => (i.lang === "en" ? s.toUpperCase() : s);
  if (!v || !today) {
    if (!loaded || !today) return <div className="ks-section"><div className="ks-skeleton" /></div>;
    return (
      <section className="ks-section ks-narrow">
        <h1 className="ks-h1">{t({ en: <>We couldn&apos;t find visit {ref(refId)}</>, fr: <>Nous n’avons pas trouvé la visite {ref(refId)}</>, ar: <>لم نعثر على الزيارة {ref(refId)}</>, da: <>ما لقيناش الزيارة {ref(refId)}</> })}</h1>
        <p className="ks-lead">{t({ en: <>Visits are kept in the browser they were booked in. Call {tel} and we&apos;ll look it up.</>, fr: <>Les visites sont conservées dans le navigateur où elles ont été réservées. Appelez le {tel} et nous la retrouverons.</>, ar: <>تُحفظ الزيارات في المتصفح الذي حُجزت منه. اتصل على {tel} وسنبحث عنها.</>, da: <>الزيارات كيتحفظو ف البراوزر اللي تحجزو منو. عيّط لـ{tel} ونقلبو عليها.</> })}</p>
        <Link className="ks-btn" href={`${BASE}/estimate`}>{t({ en: "Get an estimate", fr: "Obtenir une estimation", ar: "احصل على تقدير", da: "خود تقدير" })}</Link>
      </section>
    );
  }
  const k = KINDS[v.est.kind];
  const update = (patch: Partial<Visit>) => setVisits((l) => l.map((x) => (x.ref === v.ref ? { ...x, ...patch } : x)));
  const days = Array.from({ length: 16 }, (_, n) => addDays(today, n + 1)).filter((d) => new Date(d + "T12:00:00").getDay() !== 0).slice(0, 12);
  function download() {
    const url = URL.createObjectURL(new Blob([ics(i, v!)], { type: "text/calendar" }));
    const a = document.createElement("a"); a.href = url; a.download = `keystone-visit-${v!.ref}.ics`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const win = windowText(i, v.window);
  const first = v.name.split(" ")[0];
  const comma = i.rtl ? "، " : ", ";
  const estRange = `${money(i, v.est.low)}–${money(i, v.est.high)}`;
  const room = i.lang === "en" || i.lang === "fr" ? t(k.name).toLowerCase() : t(KIND_SHORT[v.est.kind]);
  return (
    <section className="ks-section ks-visit-page">
      <header className="ks-visit-head">
        <p className="ks-mono ks-kicker">{t({ en: "SITE VISIT", fr: "VISITE", ar: "الزيارة الميدانية", da: "الزيارة" })} {ref(v.ref)}{v.status === "cancelled" ? t({ en: " · CANCELLED", fr: " · ANNULÉE", ar: " · ملغاة", da: " · ملغية" }) : t({ en: " · CONFIRMED", fr: " · CONFIRMÉE", ar: " · مؤكَّدة", da: " · مأكَّدة" })}</p>
        <h1 className="ks-h1">{v.status === "cancelled" ? t({ en: "This visit is cancelled.", fr: "Cette visite est annulée.", ar: "أُلغيت هذه الزيارة.", da: "هاد الزيارة تلغات." }) : params.get("new") ? t({ en: `See you ${fmt(i, v.day, { weekday: "long" })}, ${first}.`, fr: `À ${fmt(i, v.day, { weekday: "long" })}, ${first}.`, ar: `نراك يوم ${fmt(i, v.day, { weekday: "long" })} يا ${first}.`, da: `نتشافو نهار ${fmt(i, v.day, { weekday: "long" })}، ${first}.` }) : t({ en: "Your site visit", fr: "Votre visite technique", ar: "زيارتك الميدانية", da: "الزيارة ديالك" })}</h1>
        {v.status === "booked" && <p className="ks-lead">{t({ en: `${fmt(i, v.day, { weekday: "long", month: "long", day: "numeric" })}, between ${win}. Your estimator will text when they're on the way.`, fr: `${fmt(i, v.day, { weekday: "long", month: "long", day: "numeric" })}, entre ${win}. Votre estimateur vous enverra un SMS en chemin.`, ar: `${fmt(i, v.day, { weekday: "long", month: "long", day: "numeric" })}، في الفترة ${win}. سيرسل إليك المقدّر رسالة حين يكون في الطريق.`, da: `${fmt(i, v.day, { weekday: "long", month: "long", day: "numeric" })}، ف ${win}. المقدر غادي يصيفط ليك ميساج ملي يكون جاي ف الطريق.` })}</p>}
      </header>
      <div className="ks-visit-grid">
        <div className="ks-visit-main">
          <dl className="ks-case-facts ks-case-facts-2">
            <div><dt className="ks-mono">{up(t({ en: "When", fr: "Quand", ar: "الموعد", da: "إمتى" }))}</dt><dd>{fmt(i, v.day)} · {win}</dd></div>
            <div><dt className="ks-mono">{up(t({ en: "Where", fr: "Où", ar: "المكان", da: "فين" }))}</dt><dd><bdi>{v.address}</bdi>{comma}<bdi dir="ltr">{v.zip}</bdi></dd></div>
            <div><dt className="ks-mono">{up(t({ en: "Project", fr: "Projet", ar: "المشروع", da: "المشروع" }))}</dt><dd>{t(k.name)}{comma}{sqft(i, v.est.size)}</dd></div>
            <div><dt className="ks-mono">{up(t({ en: "Contact", fr: "Contact", ar: "جهة الاتصال", da: "التواصل" }))}</dt><dd><bdi>{v.name}</bdi> · <bdi dir="ltr">{v.phone}</bdi></dd></div>
          </dl>
          {v.status === "booked" && (
            <>
              <div className="ks-cta"><button type="button" className="ks-btn ks-btn-ghost" onClick={download}>{t({ en: "Add to calendar", fr: "Ajouter au calendrier", ar: "أضف إلى التقويم", da: "زيد للأجندة" })}</button><button type="button" className="ks-btn ks-btn-ghost" onClick={() => setMoving((m) => !m)}>{moving ? t({ en: "Keep this time", fr: "Garder ce créneau", ar: "أبقِ هذا الموعد", da: "خلي هاد الوقت" }) : t({ en: "Change time", fr: "Changer d’horaire", ar: "غيّر الموعد", da: "بدّل الوقت" })}</button><button type="button" className="ks-btn ks-btn-ghost ks-btn-danger" onClick={() => update({ status: "cancelled" })}>{t({ en: "Cancel visit", fr: "Annuler la visite", ar: "ألغِ الزيارة", da: "لغي الزيارة" })}</button></div>
              {moving && (
                <div className="ks-move">
                  <div className="ks-days" role="radiogroup" aria-label={t({ en: "New day", fr: "Nouveau jour", ar: "اليوم الجديد", da: "النهار الجديد" })}>{days.map((d) => <button key={d} type="button" role="radio" aria-checked={day === d} disabled={!WINDOWS.some((w) => windowFree(d, w))} onClick={() => setDay(d)}><small className="ks-mono">{up(fmt(i, d, { weekday: "short" }))}</small><b>{fmt(i, d, { day: "numeric" })}</b></button>)}</div>
                  {day && <div className="ks-windows">{WINDOWS.map((w) => <button key={w} type="button" disabled={!windowFree(day, w)} onClick={() => { update({ day, window: w }); setMoving(false); setDay(null); }}>{windowText(i, w)}</button>)}</div>}
                </div>
              )}
              <h2 className="ks-h3">{t({ en: "Before we come", fr: "Avant notre venue", ar: "قبل أن نأتي", da: "قبل ما نجيو" })}</h2>
              <ul className="ks-ticks">
                <li>{t({ en: `Clear access to the ${room} and, if you can, the electrical panel and water shut-off.`, fr: `Dégagez l’accès à la pièce (${room}) et, si possible, au tableau électrique et au robinet d’arrêt.`, ar: `هيّئ الوصول إلى ${room}، وإن أمكن إلى لوحة الكهرباء ومحبس الماء الرئيسي.`, da: `خلي الطريق خاوية لـ${room}، وإلا قدرتي حتى للكونطور ديال الضو والروبيني الكبير ديال الما.` })}</li>
                <li>{t({ en: "Gather any photos or links of finishes you like. Pinterest boards are fine.", fr: "Rassemblez photos ou liens des finitions qui vous plaisent. Les tableaux Pinterest conviennent.", ar: "اجمع أي صور أو روابط لتشطيبات تعجبك. لوحات Pinterest مناسبة.", da: "جمع شي تصاور ولا ليانات ديال الفينيسيون اللي عجبوك. اللوحات ديال Pinterest مزيانين." })}</li>
                <li>{t({ en: <>Have a rough budget in mind. Your estimate says {estRange}.</>, fr: <>Ayez un budget approximatif en tête. Votre estimation indique {estRange}.</>, ar: <>ضع في ذهنك ميزانية تقريبية. يقول تقديرك {estRange}.</>, da: <>خلي ف بالك شي ميزانية تقريبية. التقدير ديالك كيقول {estRange}.</> })}</li>
                <li>{t({ en: "If an HOA is involved, find its renovation rules.", fr: "S’il y a une association de copropriétaires, retrouvez son règlement sur les travaux.", ar: "إن كانت هناك جمعية ملّاك، فاطّلع على قواعدها الخاصة بالترميم.", da: "إلا كانت شي جمعية ديال السكان، شوف القوانين ديالها على الخدمة." })}</li>
              </ul>
            </>
          )}
          {v.status === "cancelled" && <Link className="ks-btn" href={`${BASE}/estimate/visit?est=${v.est.id}`}>{t({ en: "Book a new time", fr: "Réserver un nouveau créneau", ar: "احجز موعدًا جديدًا", da: "حجز وقت جديد" })}</Link>}
        </div>
        <aside className="ks-result">
          <p className="ks-mono ks-label">{t({ en: `Your estimate · ${t(k.name)}`, fr: `Votre estimation · ${t(k.name)}`, ar: `تقديرك · ${t(k.name)}`, da: `التقدير ديالك · ${t(k.name)}` })}</p>
          <p className="ks-range">{money(i, v.est.low)} – {money(i, v.est.high)}</p>
          <p className="ks-mono ks-sub">{sqft(i, v.est.size)} · {t(finishById(v.est.finish).name)}</p>
          <p className="ks-fine">{t({ en: <>Fixed quote within five working days of the visit. Questions before then: {tel}.</>, fr: <>Devis ferme sous cinq jours ouvrés après la visite. Des questions d’ici là : {tel}.</>, ar: <>عرض السعر الثابت خلال خمسة أيام عمل من الزيارة. ولأي سؤال قبل ذلك: {tel}.</>, da: <>الدوفي الثابت ف ظرف خمسة أيام ديال الخدمة من بعد الزيارة. إلا عندك شي سؤال قبل: {tel}.</> })}</p>
        </aside>
      </div>
    </section>
  );
}
