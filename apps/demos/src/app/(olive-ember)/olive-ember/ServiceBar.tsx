"use client";
// The strip along the bottom of the hero: tonight's service, read off the restaurant's own clock.
// Rendered with standing facts first, then replaced by live ones once the browser knows the time.
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE } from "./data";
import { nextTable, nyClock, tonight, type Clock } from "./service";

function useClock() {
  const [c, setC] = useState<Clock | null>(null);
  useEffect(() => {
    const tick = () => setC(nyClock());
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);
  return c;
}

export function ServiceBar() {
  const i18n = useI18n();
  const { t, rtl } = i18n;
  const c = useClock();
  const s = c ? tonight(c, i18n) : null;
  const table = c ? nextTable(c, 2, i18n) : null;
  const arrow = rtl ? " ←" : " →";
  return (
    <dl className="oe-service" data-no-motion>
      <div>
        <dt>{s?.label ?? t({ en: "Dinner", fr: "Dîner", ar: "العشاء", da: "العشا" })}</dt>
        <dd><span dir="ltr">{s?.hours ?? "17:30 – 22:30"}</span></dd>
        <dd className="oe-service-note" data-state={s?.state}><i aria-hidden="true" />{s?.status ?? t({ en: "Tuesday to Sunday", fr: "Du mardi au dimanche", ar: "من الثلاثاء إلى الأحد", da: "من التلات حتى للحد" })}</dd>
      </div>
      <div>
        <dt>{t({ en: "Kitchen closes", fr: "Fin du service", ar: "يُغلق المطبخ", da: "الكوزينة كتسدّ" })}</dt>
        <dd>{s?.closes ?? "22:30"}</dd>
        <dd className="oe-service-note">{t({ en: "Last table at 21:30", fr: "Dernière table à 21:30", ar: "آخر طاولة الساعة 21:30", da: "آخر طابلة مع 21:30" })}</dd>
      </div>
      <div>
        <dt>{t({ en: "Next table for two", fr: "Prochaine table pour deux", ar: "أقرب طاولة لشخصين", da: "أقرب طابلة لجوج" })}</dt>
        <dd>
          {table
            ? <Link href={`${BASE}/reservations?party=2&date=${table.date}&time=${table.time}`}>{t({ en: `${table.time} ${table.when}`, fr: `${table.time} ${table.when}`, ar: `${table.when} ${table.time}` })}<span aria-hidden="true">{arrow}</span></Link>
            : <Link href={`${BASE}/reservations`}>{t({ en: "See the book", fr: "Voir les tables", ar: "اطّلع على الحجوزات", da: "شوف الحجوزات" })}<span aria-hidden="true">{arrow}</span></Link>}
        </dd>
        <dd className="oe-service-note">{t({ en: "Booking opens 21 days ahead", fr: "Réservations ouvertes 21 jours à l’avance", ar: "يُفتح الحجز قبل 21 يومًا", da: "الحجز كيتحلّ 21 يوم قبل" })}</dd>
      </div>
      <div>
        <dt>{t({ en: "No booking?", fr: "Sans réservation ?", ar: "بدون حجز؟", da: "ما حجزتيش؟" })}</dt>
        <dd>{t({ en: "Six seats by the oven", fr: "Six places près du four", ar: "ستة مقاعد قرب الفرن", da: "ستة بلايص حدا الفران" })}</dd>
        <dd className="oe-service-note">{t({ en: "Kept for walk-ins, every night", fr: "Gardées pour les clients sans réservation, chaque soir", ar: "مخصّصة لمن يأتي دون حجز، كل ليلة", da: "محضيين للي جا بلا حجز، كل ليلة" })}</dd>
      </div>
    </dl>
  );
}

/** Today's date in New York, written the way it is chalked above the pass. */
export function TonightDate() {
  const { t, date, lang } = useI18n();
  const c = useClock();
  if (!c) return <>{t({ en: "this evening", fr: "ce soir", ar: "هذا المساء", da: "هاد العشية" })}</>;
  const s = date(c.date, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
  return <>{lang === "en" || lang === "fr" ? s.toLowerCase() : s}</>;
}
