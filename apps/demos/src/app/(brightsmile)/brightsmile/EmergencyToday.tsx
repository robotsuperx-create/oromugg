"use client";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, PHONE, clock, dayWord, nextSlots, personById, shortName, slotHref } from "./data";
import { useAppts, useNow } from "./ui";

const TIMES = { en: "Emergency times", fr: "Créneaux d’urgence", ar: "مواعيد الطوارئ", da: "مواعيد المستعجل" };

/** Same-day emergency times worked out from today's diary; if today is full or over, the next day that has room. */
export function EmergencyToday() {
  const i = useI18n();
  const { t, lang } = i;
  const now = useNow();
  const [appts] = useAppts();
  if (!now) return <div className="bs-sos-times" aria-hidden="true"><p className="bs-sos-when">{t(TIMES)}</p><ol>{[0, 1, 2, 3].map((k) => <li key={k} className="bs-sos-wait"><span /></li>)}</ol></div>;
  const today = nextSlots("emergency", appts, now.today, now.min, 4, 1, now.today);
  const first = today.length ? null : nextSlots("emergency", appts, now.today, now.min, 1, 8)[0];
  const slots = today.length ? today : first ? nextSlots("emergency", appts, now.today, now.min, 4, 8, first.date) : [];
  const next = slots.length ? dayWord(i, slots[0].date, now.today) : "";
  return (
    <div className="bs-sos-times">
      <p className="bs-sos-when">{slots.length === 0 ? t(TIMES) : today.length ? t({ en: "Free today", fr: "Libres aujourd’hui", ar: "متاحة اليوم", da: "خاويين اليوم" }) : t({ en: `Today is full. Next: ${next.toLowerCase()}`, fr: `Complet aujourd’hui. Prochain : ${lang === "fr" ? next.toLowerCase() : next}`, ar: `اليوم ممتلئ. الأقرب: ${next}`, da: `اليوم عامر. اللي من بعد: ${next}` })}</p>
      {slots.length === 0 ? (
        <p className="bs-sos-none">{t({
          en: <>No online times this week. Call <a href="tel:+15035550142" dir="ltr">{PHONE}</a> and we will fit you in.</>,
          fr: <>Aucun créneau en ligne cette semaine. Appelez le <a href="tel:+15035550142" dir="ltr">{PHONE}</a> et nous vous trouverons une place.</>,
          ar: <>لا مواعيد أونلاين هذا الأسبوع. اتصل على <a href="tel:+15035550142" dir="ltr">{PHONE}</a> وسنجد لك مكانًا.</>,
          da: <>ما كاين حتى موعد أونلاين هاد السيمانة. عيّط لـ<a href="tel:+15035550142" dir="ltr">{PHONE}</a> ونلقاو ليك بلاصة.</>,
        })}</p>
      ) : (
        <ol>
          {slots.map((s) => (
            <li key={s.date + s.time}><Link href={slotHref("emergency", s)}><b>{clock(i, s.time)}</b><small>{shortName(i, personById(s.person)!)}</small></Link></li>
          ))}
        </ol>
      )}
      <Link className="bs-link" href={`${BASE}/book?treatment=emergency`}>{t({ en: "All emergency times", fr: "Tous les créneaux d’urgence", ar: "كل مواعيد الطوارئ", da: "كاع المواعيد ديال المستعجل" })}</Link>
    </div>
  );
}
