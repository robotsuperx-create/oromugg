// Clock helpers. The restaurant keeps New York time, wherever the visitor is.
import type { I18n, Tx } from "@/kit/i18n/core";
import { SERVICE, SLOTS, slotFree } from "./data";

export type Clock = { date: string; day: number; minutes: number };

const fmt = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
export const hhmm = fmt;
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
/** Weekday names, Sunday first. */
export const DAYS: Tx[] = [
  { en: "Sunday", fr: "dimanche", ar: "الأحد", da: "الحد" },
  { en: "Monday", fr: "lundi", ar: "الاثنين", da: "التنين" },
  { en: "Tuesday", fr: "mardi", ar: "الثلاثاء", da: "التلات" },
  { en: "Wednesday", fr: "mercredi", ar: "الأربعاء", da: "لاربع" },
  { en: "Thursday", fr: "jeudi", ar: "الخميس", da: "الخميس" },
  { en: "Friday", fr: "vendredi", ar: "الجمعة", da: "الجمعة" },
  { en: "Saturday", fr: "samedi", ar: "السبت", da: "السبت" },
];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The current date, weekday and minutes after midnight in New York. */
export function nyClock(now = new Date()): Clock {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { date: `${get("year")}-${get("month")}-${get("day")}`, day: day < 0 ? 0 : day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** Calendar days from a New York date, as YYYY-MM-DD with the weekday. */
export function addDays(date: string, n: number): { date: string; day: number } {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return { date: d.toISOString().slice(0, 10), day: d.getUTCDay() };
}

export type Tonight = {
  /** "open" during a service, "soon" before the next one today, "closed" otherwise. */
  state: "open" | "soon" | "closed";
  /** Today's dinner service, or the next day's when today is over or closed. */
  label: string;
  hours: string;
  closes: string;
  status: string;
};

export function tonight(c: Clock, { t }: I18n): Tonight {
  const today = SERVICE[c.day];
  const current = today.find(([a, b]) => c.minutes >= a && c.minutes < b);
  if (current) return {
    state: "open",
    label: current[0] < 900 ? t({ en: "This afternoon", fr: "Cet après-midi", ar: "بعد ظهر اليوم", da: "هاد العشية" }) : t({ en: "Tonight", fr: "Ce soir", ar: "الليلة", da: "هاد الليلة" }),
    hours: `${fmt(current[0])} – ${fmt(current[1])}`, closes: fmt(current[1]),
    status: t({ en: "Open now", fr: "Ouvert", ar: "مفتوح الآن", da: "حالّين دابا" }),
  };
  const later = today.find(([a]) => c.minutes < a);
  if (later) {
    const wait = later[0] - c.minutes;
    const at = fmt(later[0]);
    const status = wait <= 90
      ? t({ en: `Opens in ${wait} min`, fr: `Ouvre dans ${wait} min`, ar: `يفتح بعد ${wait} دقيقة`, da: `غادي نحلّو من دابا ${wait} دقيقة` })
      : t({ en: `Opens at ${at}`, fr: `Ouvre à ${at}`, ar: `يفتح الساعة ${at}`, da: `كنحلّو مع ${at}` });
    return {
      state: "soon",
      label: later[0] < 900 ? t({ en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" }) : t({ en: "Tonight", fr: "Ce soir", ar: "الليلة", da: "هاد الليلة" }),
      hours: `${fmt(later[0])} – ${fmt(later[1])}`, closes: fmt(later[1]), status,
    };
  }
  for (let i = 1; i <= 7; i++) {
    const next = addDays(c.date, i);
    const s = SERVICE[next.day];
    if (s.length) {
      const dinner = s[s.length - 1];
      const first = s[0];
      const day = t(DAYS[c.day]);
      return {
        state: "closed",
        label: i === 1 ? t({ en: "Tomorrow", fr: "Demain", ar: "غدًا", da: "غدّا" }) : cap(t(DAYS[next.day])),
        hours: `${fmt(first[0])} – ${fmt(dinner[1])}`, closes: fmt(dinner[1]),
        status: today.length
          ? t({ en: "Closed for the night", fr: "Fermé pour ce soir", ar: "مغلق لهذه الليلة", da: "سدّينا هاد الليلة" })
          : t({ en: `Closed ${day}s`, fr: `Fermé le ${day}`, ar: `مغلق يوم ${day}`, da: `مسدودين نهار ${day}` }),
      };
    }
  }
  return { state: "closed", label: cap(t(DAYS[2])), hours: "17:30 – 22:30", closes: "22:30", status: t({ en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" }) };
}

/** The first open table for a party, from 30 minutes ahead of the clock. */
export function nextTable(c: Clock, party = 2, i18n?: I18n): { date: string; time: string; when: string } | null {
  const t = i18n?.t ?? ((v: Tx) => v.en);
  for (let i = 0; i < 14; i++) {
    const d = addDays(c.date, i);
    if (!SERVICE[d.day].length) continue;
    for (const s of SLOTS) {
      if (i === 0 && toMin(s) < c.minutes + 30) continue;
      if (slotFree(d.date, s, party)) return { date: d.date, time: s, when: i === 0 ? t({ en: "tonight", fr: "ce soir", ar: "الليلة", da: "هاد الليلة" }) : i === 1 ? t({ en: "tomorrow", fr: "demain", ar: "غدًا", da: "غدّا" }) : t(DAYS[d.day]) };
    }
  }
  return null;
}

/** Open dates for the booking pickers: the next `n` days the restaurant serves dinner. */
export function openDates(c: Clock, i18n: I18n, n = 14): { date: string; label: string }[] {
  const { t } = i18n;
  const out: { date: string; label: string }[] = [];
  for (let i = 0; out.length < n && i < 28; i++) {
    const d = addDays(c.date, i);
    if (!SERVICE[d.day].length) continue;
    const nice = i18n.date(d.date, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
    out.push({ date: d.date, label: i === 0 ? `${t({ en: "Tonight", fr: "Ce soir", ar: "الليلة", da: "هاد الليلة" })} · ${nice}` : i === 1 ? `${t({ en: "Tomorrow", fr: "Demain", ar: "غدًا", da: "غدّا" })} · ${nice}` : nice });
  }
  return out;
}

export const slotPassed = (c: Clock, date: string, time: string) => date === c.date && toMin(time) < c.minutes + 30;
