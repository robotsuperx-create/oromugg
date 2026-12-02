"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { CAP, CLASSES_PER_WEEK, LEVEL, OPEN_GYM, W, addDays, arrow, classById, clock, coachById, hourText, mins as minText, nextSession, spotsLeft, startsAt, weekday } from "./data";
import { Cap, useForge, useNow } from "./ui";

/** Whether the floor is open right now, from the open-gym hours. */
export function OpenNow() {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  if (!now) return <p className="fg-open"><i aria-hidden="true" />{t({ en: "Open gym from 5am, Mon to Fri", fr: "Accès libre dès 5 h, du lundi au vendredi", ar: "الصالة مفتوحة من 5:00، من الاثنين إلى الجمعة", da: "الصالة حرة من 5:00، من التنين حتى للجمعة" })}</p>;
  const d = new Date(now.ms);
  const h = d.getHours() + d.getMinutes() / 60;
  const [from, to] = OPEN_GYM[weekday(now.today)];
  const open = h >= from && h < to;
  const next = OPEN_GYM[weekday(addDays(now.today, 1))][0];
  return <p className="fg-open" data-open={open || undefined}><i aria-hidden="true" />{open
    ? t({ en: `Open gym now, until ${hourText(i, to)}`, fr: `Accès libre en ce moment, jusqu’à ${hourText(i, to)}`, ar: `الصالة مفتوحة الآن، حتى ${hourText(i, to)}`, da: `الصالة حرة دابا، حتى لـ${hourText(i, to)}` })
    : h < from ? t({ en: `Closed. Opens ${hourText(i, from)}`, fr: `Fermé. Ouvre à ${hourText(i, from)}`, ar: `مغلقة. تفتح الساعة ${hourText(i, from)}`, da: `مسدودة. كتحل مع ${hourText(i, from)}` })
    : t({ en: `Closed. Opens ${hourText(i, next)} tomorrow`, fr: `Fermé. Ouvre demain à ${hourText(i, next)}`, ar: `مغلقة. تفتح غدًا الساعة ${hourText(i, next)}`, da: `مسدودة. كتحل غدّا مع ${hourText(i, next)}` })}</p>;
}

/** The next class with room in it, worked out from the timetable when the page loads. */
export function NextClass() {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  const f = useForge();
  const s = now ? nextSession(now.today, now.ms, f.bookings) : null;
  const a = arrow(i);
  if (!now || !s) {
    return (
      <aside className="fg-ticket" aria-label={t({ en: "This week", fr: "Cette semaine", ar: "هذا الأسبوع", da: "هاد السيمانة" })}>
        <p className="fg-ticket-top"><span>{t({ en: "This week", fr: "Cette semaine", ar: "هذا الأسبوع", da: "هاد السيمانة" })}</span><span>{t(W.firstFree)}</span></p>
        <div className="fg-ticket-main">
          <p className="fg-ticket-time">{CLASSES_PER_WEEK}<small>{t({ en: "classes", fr: "cours", ar: "حصة", da: "حصة" })}</small></p>
          <p className="fg-ticket-name">{t({ en: "Twelve spots in each", fr: "Douze places dans chacun", ar: "اثنا عشر مكانًا في كلٍّ منها", da: "تناش بلاصة ف كل وحدة" })}</p>
          <p className="fg-ticket-meta">{t({ en: "Six in the morning to eight at night, seven days a week.", fr: "De six heures du matin à huit heures du soir, sept jours sur sept.", ar: "من السادسة صباحًا حتى الثامنة مساءً، سبعة أيام في الأسبوع.", da: "من الستة ديال الصباح حتى التمنية ديال الليل، سبعة أيام ف السيمانة." })}</p>
        </div>
        <div className="fg-ticket-foot"><Link className="fg-btn fg-btn-sm" href="#schedule">{t({ en: "See the week", fr: "Voir la semaine", ar: "اعرض الأسبوع", da: "شوف السيمانة" })}<span className="fg-arr" aria-hidden="true">{a}</span></Link></div>
      </aside>
    );
  }
  const c = classById(s.classId)!;
  const coach = coachById(s.coach)!;
  const left = spotsLeft(s, f.bookings);
  const mins = Math.max(1, Math.round((startsAt(s) - now.ms) / 6e4));
  const day = s.date === now.today ? t(W.today) : s.date === addDays(now.today, 1) ? t(W.tomorrow) : i.date(startsAt(s), { weekday: "long" });
  const inText = mins < 60 ? minText(i, mins) : mins < 1440 ? t({ en: `${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, "0")} min`, fr: `${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, "0")}`, ar: `${Math.floor(mins / 60)} س ${String(mins % 60).padStart(2, "0")} د`, da: `${Math.floor(mins / 60)} س ${String(mins % 60).padStart(2, "0")} د` }) : t({ en: `${Math.round(mins / 1440)} days`, fr: `${Math.round(mins / 1440)} jours`, ar: `${Math.round(mins / 1440)} أيام`, da: `${Math.round(mins / 1440)} أيام` });
  const time = clock(i, s.time);
  const [tt, ap] = i.lang === "en" ? [time.slice(0, -2), time.slice(-2)] : [time, ""];
  return (
    <aside className="fg-ticket" data-tone={c.tone} aria-label={t({ en: "Next class", fr: "Prochain cours", ar: "الحصة التالية", da: "الحصة الجاية" })}>
      <p className="fg-ticket-top"><span>{t({ en: `Next class · ${day}`, fr: `Prochain cours · ${day}`, ar: `الحصة التالية · ${day}`, da: `الحصة الجاية · ${day}` })}</span><span>{t({ en: `Starts in ${inText}`, fr: `Commence dans ${inText}`, ar: `تبدأ بعد ${inText}`, da: `كتبدا من دابا ${inText}` })}</span></p>
      <div className="fg-ticket-main">
        <p className="fg-ticket-time" dir="ltr">{tt}{ap && <small>{ap}</small>}</p>
        <p className="fg-ticket-name"><i aria-hidden="true" />{c.name}</p>
        <p className="fg-ticket-meta">{t({ en: "with", fr: "avec", ar: "مع", da: "مع" })} {t(coach.name)} · {minText(i, c.mins)} · {t(LEVEL[c.level])}</p>
        <p className="fg-ticket-cap"><Cap taken={CAP - left} /><span>{t({ en: <><b>{left}</b> of {CAP} spots left</>, fr: <><b>{left}</b> places sur {CAP} restantes</>, ar: <><b>{left}</b> من {CAP} أماكن متاحة</>, da: <><b>{left}</b> من {CAP} بلايص باقيين</> })}</span></p>
      </div>
      <div className="fg-ticket-foot">
        <Link className="fg-btn fg-btn-sm" href="#schedule">{f.account ? t({ en: "Book this class", fr: "Réserver ce cours", ar: "احجز هذه الحصة", da: "حجز هاد الحصة" }) : t({ en: "Book it free", fr: "Réserver gratuitement", ar: "احجزها مجانًا", da: "حجزها بلاش" })}<span className="fg-arr" aria-hidden="true">{a}</span></Link>
        <span>{f.account ? t({ en: "It is already selected in the timetable.", fr: "Il est déjà sélectionné dans le planning.", ar: "إنها محدّدة مسبقًا في الجدول.", da: "راها مختارة ف الجدول." }) : t({ en: "No card. It is already selected below.", fr: "Sans carte. Il est déjà sélectionné ci-dessous.", ar: "دون بطاقة. إنها محدّدة مسبقًا في الأسفل.", da: "بلا كارطة. راها مختارة لتحت." })}</span>
      </div>
    </aside>
  );
}
