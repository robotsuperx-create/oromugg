"use client";
/**
 * Ledgerly's number, money, hour and date formatting in the four languages. Money is stored in cents.
 * Everything uses the kit's locales (Western digits). The pure functions take a language so they also
 * work outside React (notifications, CSV, the command palette); `useFmt()` binds them to the current one.
 */
import { fill, localeOf, pick, useI18n, type Lang, type Tx, type TxVars } from "@orom/saas-kit";
import { useMemo } from "react";

const rtl = (l: Lang) => l === "ar" || l === "da";

/**
 * In Arabic, Chrome writes the dollar as "US$", which right-to-left text turns into "$US". Use the plain
 * "$" there (what Moroccan price tags show) and keep any other Latin symbol (CA$, €…) in one piece.
 */
export const rtlSymbol = (s: string, lang: Lang) =>
  rtl(lang) ? s.replace("US$", "$").replace(/([A-Z]{1,3}\$)/, "\u2066$1\u2069") : s;

export function fmtMoney(cents: number, cur = "USD", lang: Lang = "en", opts: { compact?: boolean; cents?: boolean } = {}) {
  const v = cents / 100;
  const whole = opts.cents === false || (opts.cents !== true && Number.isInteger(v));
  return rtlSymbol(new Intl.NumberFormat(localeOf(lang), {
    style: "currency", currency: cur,
    ...(rtl(lang) ? { currencyDisplay: "narrowSymbol" as const } : {}),
    maximumFractionDigits: opts.compact || whole ? 0 : 2, minimumFractionDigits: opts.compact || whole ? 0 : 2,
    notation: opts.compact && Math.abs(v) >= 10_000 ? "compact" : "standard",
  }).format(v), lang);
}

/** The symbol and the number apart, for big numerals with a small currency sign. */
export function moneyParts(cents: number, cur = "USD", lang: Lang = "en", opts: { compact?: boolean } = {}) {
  const v = cents / 100;
  const parts = new Intl.NumberFormat(localeOf(lang), {
    style: "currency", currency: cur, currencyDisplay: "narrowSymbol",
    maximumFractionDigits: opts.compact || Number.isInteger(v) ? 0 : 2,
    notation: opts.compact && Math.abs(v) >= 10_000 ? "compact" : "standard",
  }).formatToParts(v);
  const raw = parts.filter((p) => p.type === "currency").map((p) => p.value).join("");
  const symbol = rtl(lang) && raw === "US$" ? "$" : raw;
  const value = parts.filter((p) => p.type !== "currency" && p.type !== "literal").map((p) => p.value).join("");
  const before = parts.findIndex((p) => p.type === "currency") < parts.findIndex((p) => p.type === "integer");
  return { symbol, value, before };
}

export const HOUR_UNIT: Record<Lang, string> = { en: "h", fr: "h", ar: "س", da: "س" };
export const fmtNum = (n: number, lang: Lang = "en", opts?: Intl.NumberFormatOptions) => new Intl.NumberFormat(localeOf(lang), opts).format(n);
/** Minutes as hours: "12.5 h", "12,5 h", "12.5 س". */
export const fmtHours = (min: number, lang: Lang = "en", digits = 1) =>
  `${fmtNum(min / 60, lang, { maximumFractionDigits: min % 60 ? digits : 0 })} ${HOUR_UNIT[lang]}`;
export const fmtHourValue = (min: number, lang: Lang = "en", digits = 1) => fmtNum(min / 60, lang, { maximumFractionDigits: min % 60 ? digits : 0 });

const asDate = (d: string | Date) => (d instanceof Date ? d : new Date(d.length === 10 ? d + "T12:00:00" : d));
/** "Nov 20" or "Nov 20, 2026" in the language. */
export const fmtDay = (d: string | Date, lang: Lang = "en", withYear = false) =>
  new Intl.DateTimeFormat(localeOf(lang), { month: "short", day: "numeric", ...(withYear ? { year: "numeric" } : {}) }).format(asDate(d));
export const fmtDate = (d: string | Date, lang: Lang = "en", opts: Intl.DateTimeFormatOptions = { dateStyle: "medium" }) =>
  new Intl.DateTimeFormat(localeOf(lang), opts).format(asDate(d));

/** Plural forms per language and category; `{n}` is the count. Darija falls back to Arabic. */
export type Forms = { [L in Lang]?: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string } } & { en: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string } };
export function plural(n: number, forms: Forms, lang: Lang, vars?: TxVars) {
  const set = (lang === "da" ? forms.da ?? forms.ar : forms[lang]) ?? forms.en;
  const cat = new Intl.PluralRules(localeOf(lang)).select(n);
  return fill(set[cat] ?? set.other, { ...vars, n }, lang);
}
export const t = (s: Tx, lang: Lang, vars?: TxVars) => fill(pick(s, lang), vars, lang);

/** Formatting bound to the current language. */
export function useFmt() {
  const { lang } = useI18n();
  return useMemo(() => ({
    lang,
    money: (cents: number, cur = "USD", opts?: { compact?: boolean; cents?: boolean }) => fmtMoney(cents, cur, lang, opts),
    parts: (cents: number, cur = "USD", opts?: { compact?: boolean }) => moneyParts(cents, cur, lang, opts),
    hours: (min: number, digits = 1) => fmtHours(min, lang, digits),
    hourValue: (min: number, digits = 1) => fmtHourValue(min, lang, digits),
    num: (n: number, opts?: Intl.NumberFormatOptions) => fmtNum(n, lang, opts),
    day: (d: string | Date, withYear = false) => fmtDay(d, lang, withYear),
    date: (d: string | Date, opts?: Intl.DateTimeFormatOptions) => fmtDate(d, lang, opts),
    month: (d: Date) => new Intl.DateTimeFormat(localeOf(lang), { month: "short" }).format(d),
    hourUnit: HOUR_UNIT[lang],
  }), [lang]);
}
