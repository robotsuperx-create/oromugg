/**
 * Server-safe half of the kit's i18n (no hooks, no context), so a root `layout.tsx` (a server
 * component) can import it. The client half, with the provider, `useI18n()` and the switcher, is in
 * `i18n.tsx`; read the guide at the top of that file.
 */

/** English, French, Arabic (Modern Standard) and Moroccan Darija (written in Arabic script). */
export type Lang = "en" | "fr" | "ar" | "da";
export const LANGS: readonly Lang[] = ["en", "fr", "ar", "da"];

/** The name of each language, written in that language (what the switcher shows). */
export const LANG_NAMES: Record<Lang, string> = { en: "English", fr: "Français", ar: "العربية", da: "الدارجة" };
/** Short code for compact buttons. */
export const LANG_SHORT: Record<Lang, string> = { en: "EN", fr: "FR", ar: "ع", da: "دارجة" };

/** A translatable string. A plain string is used as is in every language. */
export type TxObj = { en: string; fr?: string; ar?: string; da?: string };
export type Tx = string | TxObj;
/** Variables for `{name}` placeholders. Numbers are formatted for the language (Western digits). */
export type TxVars = Record<string, string | number | null | undefined>;

/** localStorage key holding the chosen language. One key for every app (each app has its own origin). */
export const LANG_STORAGE_KEY = "k-lang";

export const isLang = (v: unknown): v is Lang => v === "en" || v === "fr" || v === "ar" || v === "da";
export const isRtl = (l: Lang) => l === "ar" || l === "da";
/** Value for `<html lang>`: Darija is tagged `ar-MA`, so `:lang(ar)` CSS matches it too. */
export const htmlLang = (l: Lang) => (l === "da" ? "ar-MA" : l);
/** BCP 47 locale for Intl formatting, always with Western (Latin) digits. */
export const localeOf = (l: Lang) => ({ en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" })[l];

/** Picks the text for `lang`. Missing Darija falls back to Arabic; anything else missing falls back to English. */
export function pick(s: Tx | null | undefined, lang: Lang): string {
  if (s == null) return "";
  if (typeof s === "string") return s;
  if (lang === "da") return s.da ?? s.ar ?? s.en;
  return s[lang] ?? s.en;
}

/** Replaces `{name}` placeholders. Unknown placeholders are left as they are. */
export function fill(text: string, vars: TxVars | undefined, lang: Lang): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k: string) => {
    const v = vars[k];
    if (v == null) return k in vars ? "" : m;
    return typeof v === "number" ? new Intl.NumberFormat(localeOf(lang)).format(v) : v;
  });
}

/** Translate outside React (e.g. in a data helper that receives the language). */
export function translate(s: Tx | null | undefined, lang: Lang, vars?: TxVars): string {
  return fill(pick(s, lang), vars, lang);
}

/** Builds a Tx from a function of the language, e.g. `txAll((l) => translate(M.goTo, l, { label: translate(item, l) }))`. */
export function txAll(f: (l: Lang) => string): TxObj {
  return { en: f("en"), fr: f("fr"), ar: f("ar"), da: f("da") };
}

/* ---------- pre-paint script ---------- */

/**
 * Runs before the first paint: reads the saved language and sets `<html lang dir data-k-lang>` so a
 * right-to-left page never flashes left-to-right. For a non-English choice it also sets
 * `data-k-pending`, which keeps the body hidden (max 1.5 s, see kit.css) until React has swapped the
 * English HTML of the static page for the chosen language.
 */
export const LANG_SCRIPT = `(function(){try{var l=localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)});if(l==="fr"||l==="ar"||l==="da"){var d=document.documentElement;d.lang=l==="da"?"ar-MA":l;d.dir=l==="fr"?"ltr":"rtl";d.setAttribute("data-k-lang",l);d.setAttribute("data-k-pending","")}}catch(e){}})();`;

/**
 * Put this first inside `<head>` of the root layout, and give `<html>` the `htmlProps` below:
 *
 *   <html {...htmlProps} className={arabicFonts}>
 *     <head><LangScript /></head>
 *
 * Pages stay static: nothing reads cookies or headers.
 */
export function LangScript() {
  return <script id="k-lang-script" dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />;
}

/** Default attributes for `<html>`; the pre-paint script changes them before React hydrates. */
export const htmlProps = { lang: "en", dir: "ltr", "data-k-lang": "en", suppressHydrationWarning: true } as const;
