// Time helpers that work in the clinic's time zone, independent of the viewer's, and format in the
// viewer's language (always with Western digits: the kit's locales carry "-u-nu-latn").

export type Parts = { y: number; m: number; d: number; h: number; mi: number; wd: number };

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function fmt(tz: string) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", weekday: "short" });
    fmtCache.set(tz, f);
  }
  return f;
}
const WD: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

export function partsIn(date: Date, tz: string): Parts {
  const p: Record<string, string> = {};
  for (const x of fmt(tz).formatToParts(date)) p[x.type] = x.value;
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, wd: WD[p.weekday] };
}

function offsetMs(date: Date, tz: string) {
  const p = partsIn(date, tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi) - Math.floor(date.getTime() / 60000) * 60000;
}

/** Wall-clock time in `tz` → absolute Date. */
export function zoned(y: number, m: number, d: number, h: number, mi: number, tz: string): Date {
  const guess = Date.UTC(y, m - 1, d, h, mi);
  let t = guess - offsetMs(new Date(guess), tz);
  t = guess - offsetMs(new Date(t), tz);
  return new Date(t);
}

/** Calendar date arithmetic on plain y/m/d. */
export function addDays(y: number, m: number, d: number, n: number) {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}
/** ISO weekday (1 = Monday … 7 = Sunday) of a plain date. */
export const weekdayOf = (x: { y: number; m: number; d: number }) => ((new Date(Date.UTC(x.y, x.m - 1, x.d)).getUTCDay() + 6) % 7) + 1;

/** Locales whose browser cannot tell (no Intl.Locale week info): the CLDR first day of the week. */
const FIRST_DAY_FALLBACK: Record<string, number> = { "en-US": 7, "fr-FR": 1, "ar-u-nu-latn": 6, "ar-MA-u-nu-latn": 1 };
/** First day of the week for a locale (1 = Monday … 7 = Sunday): Sunday in the US, Monday in France and Morocco… */
export function firstDayOf(locale: string): number {
  try {
    const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
    const info = typeof l.getWeekInfo === "function" ? l.getWeekInfo() : l.weekInfo;
    if (info?.firstDay) return info.firstDay;
  } catch { /* older engines */ }
  return FIRST_DAY_FALLBACK[locale] ?? 1;
}

/** The first day of the week that contains `date` in `tz`, for a week starting on `firstDay`. */
export function weekStart(date: Date, tz: string, firstDay = 1) {
  const p = partsIn(date, tz);
  return addDays(p.y, p.m, p.d, -((p.wd - firstDay + 7) % 7));
}

export const dayKey = (x: { y: number; m: number; d: number }) => `${x.y}-${String(x.m).padStart(2, "0")}-${String(x.d).padStart(2, "0")}`;
export const fromKey = (k: string) => { const [y, m, d] = k.split("-").map(Number); return { y, m, d }; };

export function fmtTime(date: Date, tz: string, locale = "en-US", opts: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" }) {
  return date.toLocaleTimeString(locale, { timeZone: tz, ...opts });
}
export function fmtDate(date: Date, tz: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }, locale = "en-US") {
  return date.toLocaleDateString(locale, { timeZone: tz, ...opts });
}
/** A wall-clock time of day (minutes after midnight) in the locale's style: "9:30 AM", "09:30", "9:30 ص". */
export function fmtMinutes(min: number, locale = "en-US") {
  return new Date(Date.UTC(2026, 0, 5, Math.floor(min / 60), min % 60)).toLocaleTimeString(locale, { timeZone: "UTC", hour: "numeric", minute: "2-digit" });
}
/** A date-only ISO string ("2026-10-23") in the locale, read as that calendar day. */
export function fmtDay(iso: string, locale = "en-US", opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) {
  return new Date(iso.slice(0, 10) + "T12:00:00Z").toLocaleDateString(locale, { timeZone: "UTC", ...opts });
}

/**
 * Arabic ICU data writes the dollar as "US$" even when asked for the narrow symbol; inside
 * right-to-left text that reads badly ("$US 85"), so Arabic and Darija show a plain "$".
 */
export const plainDollar = (s: string) => s.replace("US$", "$");

/** Money from cents, in the locale; whole amounts without decimals. RTL locales use the narrow symbol. */
export function money(cents: number, currency: string, locale = "en-US") {
  const rtl = locale.startsWith("ar");
  const out = new Intl.NumberFormat(locale, { style: "currency", currency, ...(rtl ? { currencyDisplay: "narrowSymbol" as const } : {}), maximumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);
  return rtl ? plainDollar(out) : out;
}
