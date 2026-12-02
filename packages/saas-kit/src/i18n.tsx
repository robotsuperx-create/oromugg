"use client";
/**
 * Four languages for the SaaS apps: English (en), French (fr), Arabic (ar, Modern Standard) and
 * Moroccan Darija (da, written in Arabic script). Arabic and Darija are right-to-left.
 *
 * ─── Setup (already done in each app) ─────────────────────────────────────────────────────────────
 *   app/layout.tsx   <html {...htmlProps} className={arabicFonts}><head><LangScript /></head>…
 *                    (htmlProps and LangScript from "@orom/saas-kit", arabicFonts from "@orom/saas-kit/fonts")
 *   app/providers.tsx <LangProvider><AuthProvider …>…</AuthProvider></LangProvider>
 *
 * ─── Translating a page ───────────────────────────────────────────────────────────────────────────
 *   "use client";
 *   import { useI18n } from "@orom/saas-kit";
 *
 *   export default function Invoices() {
 *     const { tx, plural, money, date } = useI18n();
 *     return (
 *       <PageHead title={{ en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" }}
 *         sub={tx({ en: "{n} unpaid", fr: "{n} impayées", ar: "{n} غير مدفوعة", da: "{n} ما تخلّصاتش" }, { n: 3 })} />
 *       …<td>{money(1250, "EUR")}</td><td>{date(inv.due, { dateStyle: "medium" })}</td>
 *     );
 *   }
 *
 * - `tx(text, vars?)` returns a string. `text` is a plain string or `{ en, fr?, ar?, da? }`; a missing
 *   `da` falls back to `ar`, any other missing language to `en`. `{name}` placeholders are filled from
 *   `vars` (numbers get Western digits; in Arabic/Darija values are bidi-isolated so a Latin name or an
 *   email inside Arabic text keeps its order).
 * - `rich(text, { link: <Link…>…</Link> })` is the same but placeholders can be React nodes.
 * - `plural(n, { en: { one, other }, fr: …, ar: { one, two, few, many, other }, da: … })` picks the
 *   form by the language's plural rules; `{n}` is the count.
 * - Kit components accept a `Tx` wherever they take visible text as a string prop (PageHead title,
 *   Field label, NavItem label, Section title, Plan name/blurb/features, Notice title, TourStep…), so
 *   an app can pass the object directly. Props typed `ReactNode` take already-translated content.
 * - Outside React (data helpers), use `translate(text, lang, vars)` with the `lang` from `useI18n()`.
 * - Keep translations next to the page that shows them. Darija is real Darija (واش، شنو، دابا، بزاف،
 *   غادي، ديال…), not Modern Standard Arabic with a few words swapped.
 *
 * ─── Numbers, money, dates ────────────────────────────────────────────────────────────────────────
 *   num(1234.5) · num(0.42, { style: "percent" }) · money(99, "USD") · money(1250.5, "MAD", { maximumFractionDigits: 2 })
 *   date(iso, { dateStyle: "long" }) · date(iso, { weekday: "short", hour: "2-digit", minute: "2-digit" }) · ago(iso)
 *   All use the language's locale with Western digits (numberingSystem "latn"), e.g. ar → "1,234.5".
 *   `list(["a", "b"])` joins with the language's "and".
 *
 * ─── RTL-safe CSS ─────────────────────────────────────────────────────────────────────────────────
 *   Use logical properties: margin-inline-start / padding-inline-end / inset-inline-start /
 *   border-inline-start / text-align: start|end / float: inline-start. Never `left`/`right` for layout.
 *   Mirror directional icons: add class `k-flip` (or `[dir="rtl"] .my-chevron { transform: scaleX(-1) }`).
 *   Keep LTR islands LTR: emails, IDs, phone numbers, code → `<bdi>` / `dir="ltr"` / class `k-ltr`.
 *   Transforms that slide things in (translateX) must flip sign under `[dir="rtl"]`.
 *   Don't letter-space Arabic (kit.css resets letter-spacing under :lang(ar)).
 *   Fonts: define app tokens as `--font-body: var(--k-ar,) "Your Font", sans-serif;` and
 *   `--font-display: var(--k-ar-display,) "Your Display", serif;` so Arabic text uses the Arabic fonts.
 */
import { createContext, Fragment, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { fill, htmlLang, isLang, isRtl, LANG_NAMES, LANG_SHORT, LANG_STORAGE_KEY, LANGS, localeOf, pick, type Lang, type Tx, type TxVars } from "./i18n-core";
import { Popover } from "./popover";

// The server-safe pieces (types, LangScript, htmlProps, translate…) live in ./i18n-core and are
// exported from the kit index next to this file's exports.

/** One form per plural category of each language; `other` is required, `{n}` is the count. */
export type PluralTx = { [L in Lang]?: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string } } & { en: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string } };
type DateIn = Date | string | number;

/* ---------- the stored choice (localStorage, shared across tabs) ---------- */
const listeners = new Set<() => void>();
let current: Lang | null = null;
function read(key: string): Lang {
  try { const v = localStorage.getItem(key); return isLang(v) ? v : "en"; } catch { return current ?? "en"; }
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === LANG_STORAGE_KEY || e.key === null) { current = null; cb(); } };
  addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); removeEventListener("storage", onStorage); };
}

let mounted = false;
/**
 * The current language for code outside React (e.g. `timeAgo` without a language). It is English
 * on the server and until the LangProvider has mounted, so hydration always matches the static HTML.
 * Inside components prefer `useI18n()`, which also re-renders when the language changes.
 */
export function currentLang(): Lang {
  return mounted && typeof window !== "undefined" ? (current ?? (current = read(LANG_STORAGE_KEY))) : "en";
}

/** Bidi-isolates a value inside text of the other direction (FSI … PDI). */
export const isolate = (s: string) => `⁨${s}⁩`;

export type I18n = {
  lang: Lang;
  setLang: (l: Lang) => void;
  rtl: boolean;
  dir: "rtl" | "ltr";
  /** BCP 47 locale used for Intl (Western digits). */
  locale: string;
  tx: (s: Tx | null | undefined, vars?: TxVars) => string;
  rich: (s: Tx, vars: Record<string, ReactNode>) => ReactNode;
  plural: (n: number, forms: PluralTx, vars?: TxVars) => string;
  num: (n: number, opts?: Intl.NumberFormatOptions) => string;
  money: (n: number, currency?: string, opts?: Intl.NumberFormatOptions) => string;
  date: (d: DateIn, opts?: Intl.DateTimeFormatOptions) => string;
  /** "3 min ago", "in 2 days", "yesterday"… `short` gives "3 min", "2 d". */
  ago: (d: DateIn, style?: "long" | "short") => string;
  list: (items: string[], type?: "conjunction" | "disjunction") => string;
};

const toDate = (d: DateIn) => (d instanceof Date ? d : new Date(d));

function make(lang: Lang, setLang: (l: Lang) => void): I18n {
  const locale = localeOf(lang);
  const rtl = isRtl(lang);
  const vars = (v?: TxVars) => (rtl && v ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === "string" && x ? isolate(x) : x])) : v);
  const tx = (s: Tx | null | undefined, v?: TxVars) => fill(pick(s, lang), vars(v), lang);
  const rules = new Intl.PluralRules(locale);
  return {
    lang, setLang, rtl, dir: rtl ? "rtl" : "ltr", locale, tx,
    rich: (s, v) => {
      const parts = pick(s, lang).split(/\{(\w+)\}/g);
      return parts.map((p, i) => {
        if (i % 2 === 0) return p ? <Fragment key={i}>{p}</Fragment> : null;
        const x = v[p];
        if (x === undefined) return <Fragment key={i}>{`{${p}}`}</Fragment>;
        return typeof x === "string" || typeof x === "number" ? <bdi key={i}>{typeof x === "number" ? new Intl.NumberFormat(locale).format(x) : x}</bdi> : <Fragment key={i}>{x}</Fragment>;
      });
    },
    plural: (n, forms, v) => {
      const set = (lang === "da" ? forms.da ?? forms.ar : forms[lang]) ?? forms.en;
      const cat = rules.select(n);
      return fill(set[cat] ?? set.other, vars({ ...v, n }), lang);
    },
    num: (n, opts) => new Intl.NumberFormat(locale, opts).format(n),
    // In Arabic, "US$" after the number reorders badly inside right-to-left text ("$US 15"): use the
    // narrow symbol ("15 $"), which is also what Moroccan price tags show.
    // Some engines still write "US$" for the narrow dollar, which right-to-left text shows as "$US".
    money: (n, currency = "USD", opts) => {
      const s = new Intl.NumberFormat(locale, { style: "currency", currency, ...(rtl ? { currencyDisplay: "narrowSymbol" as const } : {}), ...opts }).format(n);
      return rtl ? s.replace("US$", "$") : s;
    },
    date: (d, opts) => new Intl.DateTimeFormat(locale, opts ?? { dateStyle: "medium" }).format(toDate(d)),
    ago: (d, style = "long") => relative(toDate(d), lang, style),
    list: (items, type = "conjunction") => new Intl.ListFormat(locale, { type }).format(items),
  };
}

const Ctx = createContext<I18n | null>(null);
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const FALLBACK = make("en", () => {});

/**
 * Holds the language for the whole app. Put it at the top of the client providers. The choice is
 * saved in localStorage (`k-lang`) and applied to `<html lang dir>`.
 */
export function LangProvider({ children, storageKey = LANG_STORAGE_KEY }: { children: ReactNode; storageKey?: string }) {
  const lang = useSyncExternalStore(subscribe, () => current ?? (current = read(storageKey)), () => "en" as Lang);
  const setLang = useCallback((l: Lang) => {
    current = l;
    try { localStorage.setItem(storageKey, l); } catch { /* storage blocked: keep it for this visit */ }
    listeners.forEach((cb) => cb());
  }, [storageKey]);
  useIsoLayoutEffect(() => {
    mounted = true;
    const d = document.documentElement;
    d.lang = htmlLang(lang);
    d.dir = isRtl(lang) ? "rtl" : "ltr";
    d.setAttribute("data-k-lang", lang);
    d.removeAttribute("data-k-pending");
  }, [lang]);
  const value = useMemo(() => make(lang, setLang), [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** The current language and its formatters. Outside a LangProvider it is English and setLang does nothing. */
export function useI18n(): I18n {
  return useContext(Ctx) ?? FALLBACK;
}

/* ---------- relative time ---------- */
type Unit = "min" | "h" | "d";
const REL: Record<Lang, {
  now: string; soon: string; yesterday: string; tomorrow: string;
  past: Record<Unit, PluralTx["en"]>; future: Record<Unit, PluralTx["en"]>; short: Record<Unit, string>; shortPast: string; shortFuture: string; shortNow: string;
}> = {
  en: {
    now: "just now", soon: "in a moment", yesterday: "yesterday", tomorrow: "tomorrow",
    past: { min: { other: "{n} min ago" }, h: { other: "{n} h ago" }, d: { one: "{n} day ago", other: "{n} days ago" } },
    future: { min: { other: "in {n} min" }, h: { other: "in {n} h" }, d: { one: "in {n} day", other: "in {n} days" } },
    short: { min: "{n} min", h: "{n} h", d: "{n} d" }, shortPast: "{v} ago", shortFuture: "in {v}", shortNow: "now",
  },
  fr: {
    now: "à l’instant", soon: "dans un instant", yesterday: "hier", tomorrow: "demain",
    past: { min: { other: "il y a {n} min" }, h: { other: "il y a {n} h" }, d: { one: "il y a {n} jour", other: "il y a {n} jours" } },
    future: { min: { other: "dans {n} min" }, h: { other: "dans {n} h" }, d: { one: "dans {n} jour", other: "dans {n} jours" } },
    short: { min: "{n} min", h: "{n} h", d: "{n} j" }, shortPast: "il y a {v}", shortFuture: "dans {v}", shortNow: "maintenant",
  },
  ar: {
    now: "الآن", soon: "بعد لحظات", yesterday: "أمس", tomorrow: "غدًا",
    past: {
      min: { one: "منذ دقيقة", two: "منذ دقيقتين", few: "منذ {n} دقائق", other: "منذ {n} دقيقة" },
      h: { one: "منذ ساعة", two: "منذ ساعتين", few: "منذ {n} ساعات", other: "منذ {n} ساعة" },
      d: { one: "منذ يوم", two: "منذ يومين", few: "منذ {n} أيام", other: "منذ {n} يومًا" },
    },
    future: {
      min: { one: "بعد دقيقة", two: "بعد دقيقتين", few: "بعد {n} دقائق", other: "بعد {n} دقيقة" },
      h: { one: "بعد ساعة", two: "بعد ساعتين", few: "بعد {n} ساعات", other: "بعد {n} ساعة" },
      d: { one: "بعد يوم", two: "بعد يومين", few: "بعد {n} أيام", other: "بعد {n} يومًا" },
    },
    short: { min: "{n} د", h: "{n} س", d: "{n} ي" }, shortPast: "منذ {v}", shortFuture: "بعد {v}", shortNow: "الآن",
  },
  da: {
    now: "دابا", soon: "دابا شوية", yesterday: "البارح", tomorrow: "غدا",
    past: {
      min: { one: "هادي دقيقة", two: "هادي جوج دقايق", few: "هادي {n} دقايق", other: "هادي {n} دقيقة" },
      h: { one: "هادي ساعة", two: "هادي جوج سوايع", few: "هادي {n} سوايع", other: "هادي {n} ساعة" },
      d: { one: "هادي نهار", two: "هادي يومين", few: "هادي {n} أيام", other: "هادي {n} يوم" },
    },
    future: {
      min: { one: "من هنا دقيقة", two: "من هنا جوج دقايق", few: "من هنا {n} دقايق", other: "من هنا {n} دقيقة" },
      h: { one: "من هنا ساعة", two: "من هنا جوج سوايع", few: "من هنا {n} سوايع", other: "من هنا {n} ساعة" },
      d: { one: "من هنا نهار", two: "من هنا يومين", few: "من هنا {n} أيام", other: "من هنا {n} يوم" },
    },
    short: { min: "{n} د", h: "{n} س", d: "{n} ي" }, shortPast: "هادي {v}", shortFuture: "من هنا {v}", shortNow: "دابا",
  },
};

/** Relative time in `lang` ("3 min ago", "هادي 3 دقايق"…). Also used by the exported `timeAgo`. */
export function relative(d: Date, lang: Lang, style: "long" | "short" = "long", now = Date.now()): string {
  const r = REL[lang];
  const diff = (now - d.getTime()) / 1000;
  const s = Math.abs(diff);
  const future = diff < 0;
  const locale = localeOf(lang);
  const unit: Unit = s < 3600 ? "min" : s < 86400 ? "h" : "d";
  const n = unit === "min" ? Math.floor(s / 60) : unit === "h" ? Math.floor(s / 3600) : Math.floor(s / 86400);
  const fmt = (t: string) => fill(t, { n }, lang);
  if (style === "short") {
    if (s < 60) return r.shortNow;
    return fill(future ? r.shortFuture : r.shortPast, { v: fmt(r.short[unit]) }, lang);
  }
  if (s < 60) return future ? r.soon : r.now;
  if (unit === "d" && n === 1) return future ? r.tomorrow : r.yesterday;
  const forms = (future ? r.future : r.past)[unit];
  return fmt(forms[new Intl.PluralRules(locale).select(n)] ?? forms.other);
}

/* ---------- language switcher ---------- */
const LABEL: Record<Lang, string> = { en: "Language", fr: "Langue", ar: "اللغة", da: "اللغة" };
const LABEL_NOW: Record<Lang, string> = { en: "Language: {name}", fr: "Langue : {name}", ar: "اللغة: {name}", da: "اللغة: {name}" };

const Globe = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" />
  </svg>
);

/**
 * Lets people pick English / Français / العربية / الدارجة.
 * - `compact`: a small globe button with a menu, for a landing-page header.
 * - `row`: four segments (radio buttons), for a settings page.
 * - `select`: a native select with a globe, for the app sidebar.
 */
export function LanguageSwitcher({ variant = "compact", className = "", label: showLabel }: { variant?: "compact" | "row" | "select"; className?: string; label?: boolean }) {
  const { lang, setLang } = useI18n();
  const id = useId();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const label = LABEL[lang];

  if (variant === "select") {
    return (
      <label className={`k-lang-select ${className}`}>
        <Globe />
        {showLabel && <span>{label}</span>}
        <select value={lang} aria-label={label} onChange={(e) => isLang(e.target.value) && setLang(e.target.value)}>
          {LANGS.map((l) => <option key={l} value={l} lang={htmlLang(l)}>{LANG_NAMES[l]}</option>)}
        </select>
      </label>
    );
  }

  if (variant === "row") {
    return (
      <fieldset className={`k-lang-row ${className}`}>
        <legend className={showLabel ? "k-field-label" : "k-sr"}>{label}</legend>
        <div className="k-lang-seg">
          {LANGS.map((l) => (
            <label key={l} data-on={l === lang || undefined}>
              <input type="radio" name={`${id}-lang`} value={l} checked={l === lang} onChange={() => setLang(l)} />
              <span lang={htmlLang(l)} dir={isRtl(l) ? "rtl" : "ltr"}>{LANG_NAMES[l]}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <>
      <button
        ref={btn} type="button" className={`k-lang-btn ${className}`} aria-haspopup="menu" aria-expanded={open}
        aria-label={fill(LABEL_NOW[lang], { name: LANG_NAMES[lang] }, lang)} onClick={() => setOpen((o) => !o)}
      >
        <Globe /><span aria-hidden>{LANG_SHORT[lang]}</span>
      </button>
      <Popover anchor={btn} open={open} onClose={close} placement="bottom-end" label={label} className="k-menu k-lang-menu" width={200}>
        <div role="menu" aria-label={label}>
          {LANGS.map((l) => (
            <button
              key={l} type="button" role="menuitemradio" aria-checked={l === lang} data-menuitem className="k-menu-item"
              lang={htmlLang(l)}
              onClick={() => { setLang(l); close(); btn.current?.focus(); }}
            >
              <span>{LANG_NAMES[l]}</span>
              {l === lang && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
            </button>
          ))}
        </div>
      </Popover>
    </>
  );
}
