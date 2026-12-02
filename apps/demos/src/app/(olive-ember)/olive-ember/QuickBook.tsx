"use client";
// Party, date and time in one line. It is a plain GET form, so it works before the page hydrates;
// once it has, dates and full tables come from the same book the reservations page uses.
import Form from "next/form";
import { useEffect, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { BASE, PARTY_MAX, SLOTS, slotFree } from "./data";
import { nextTable, nyClock, openDates, slotPassed, type Clock } from "./service";

/** "2 guests" in each language. */
export function guests(t: ReturnType<typeof useI18n>["t"], n: number) {
  return t({
    en: n === 1 ? "1 guest" : `${n} guests`,
    fr: n === 1 ? "1 personne" : `${n} personnes`,
    ar: n === 1 ? "شخص واحد" : n === 2 ? "شخصان" : `${n} ${n <= 10 ? "أشخاص" : "شخصًا"}`,
    da: n === 1 ? "شخص واحد" : `${n} ديال الناس`,
  });
}

export function QuickBook() {
  const i18n = useI18n();
  const { t } = i18n;
  const [c, setC] = useState<Clock | null>(null);
  const [party, setParty] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  useEffect(() => {
    const clock = nyClock();
    setC(clock);
    const first = nextTable(clock, 2);
    if (first) setDate(first.date);
  }, []);

  const dates = c ? openDates(c, i18n) : [];
  const free = (s: string) => !c || !date || (slotFree(date, s, party) && !slotPassed(c, date, s));
  const available = SLOTS.filter(free);
  // Keep the guest's time when it is open; otherwise the nearest open table after it, then before it.
  const chosen = free(time) ? time : available.find((s) => s > time) ?? available[available.length - 1] ?? "";
  const full = c !== null && date !== "" && available.length === 0;

  return (
    <Form action={i18n.href(`${BASE}/reservations`)} className="oe-quick" data-no-motion>
      <div className="oe-quick-field">
        <label htmlFor="q-party">{t({ en: "Party", fr: "Couverts", ar: "عدد الأشخاص", da: "شحال من واحد" })}</label>
        <select id="q-party" name="party" value={party} onChange={(e) => setParty(Number(e.target.value))}>
          {Array.from({ length: PARTY_MAX }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{guests(t, n)}</option>)}
        </select>
      </div>
      <div className="oe-quick-field">
        <label htmlFor="q-date">{t({ en: "Date", fr: "Date", ar: "التاريخ", da: "النهار" })}</label>
        <select id="q-date" name="date" value={date} onChange={(e) => setDate(e.target.value)}>
          {dates.length === 0 && <option value="">{t({ en: "Next evening", fr: "Prochaine soirée", ar: "المساء القادم", da: "العشية الجاية" })}</option>}
          {dates.map((d) => <option key={d.date} value={d.date}>{d.label}</option>)}
        </select>
      </div>
      <div className="oe-quick-field">
        <label htmlFor="q-time">{t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الساعة" })}</label>
        <select id="q-time" name="time" value={chosen} onChange={(e) => setTime(e.target.value)} disabled={full}>
          {full && <option value="">{t({ en: "Fully booked", fr: "Complet", ar: "محجوز بالكامل", da: "عامر" })}</option>}
          {SLOTS.map((s) => <option key={s} value={s} disabled={!free(s)}>{s}{free(s) ? "" : t({ en: " · full", fr: " · complet", ar: " · محجوز", da: " · عامر" })}</option>)}
        </select>
      </div>
      <button className="oe-quick-go" type="submit" disabled={full}>{full ? t({ en: "Try another date", fr: "Essayer une autre date", ar: "جرّب تاريخًا آخر", da: "جرّب نهار آخر" }) : t({ en: "Find a table", fr: "Trouver une table", ar: "ابحث عن طاولة", da: "قلّب على طابلة" })}</button>
      <p className="oe-quick-note" role="status">{full
        ? t({ en: "That evening is full for a party of this size. The six counter seats are still kept for walk-ins.", fr: "Cette soirée est complète pour ce nombre de personnes. Les six places au comptoir restent gardées pour les clients sans réservation.", ar: "هذا المساء محجوز بالكامل لهذا العدد. ولا تزال مقاعد الكونتوار الستة مخصّصة لمن يأتي دون حجز.", da: "هاد العشية عامرة لهاد العدد ديال الناس. البلايص الستة ف الكونتوار باقيين محضيين للي جا بلا حجز." })
        : t({ en: "Tables are held for 15 minutes. Free to cancel until 24 hours before.", fr: "Les tables sont gardées 15 minutes. Annulation gratuite jusqu’à 24 heures avant.", ar: "نحتفظ بالطاولة 15 دقيقة. والإلغاء مجاني حتى 24 ساعة قبل الموعد.", da: "كنحضيو الطابلة 15 دقيقة. تقدر تلغي بلاش حتى 24 ساعة قبل." })}</p>
    </Form>
  );
}
