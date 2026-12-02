import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { Platform, View } from "react-native";
import { usePref } from "./store";

/**
 * Four languages in every app: English, French, Arabic and Moroccan Darija (written in Arabic script).
 * Arabic and Darija are right-to-left. On the web the document gets dir="rtl", so flex rows,
 * text and logical styles (start/end, marginStart, paddingEnd…) flip on their own.
 * react-native-web resolves start/end (marginStart, paddingEnd, start/end positions) from its own direction context,
 * not from the document's dir, so the provider also wraps the app in a View with dir: start/end then flip too.
 * Use start/end instead of left/right in styles; use `flip` for the few things that must mirror by hand (chevrons, arrows).
 */
export type Lang = "en" | "fr" | "ar" | "da";
export const LANGS: { key: Lang; label: string; native: string }[] = [
  { key: "en", label: "English", native: "English" },
  { key: "fr", label: "French", native: "Français" },
  { key: "ar", label: "Arabic", native: "العربية" },
  { key: "da", label: "Darija", native: "الدارجة" },
];

/** A translatable string: a plain string (same in every language) or one entry per language (missing ones fall back to English). */
export type Tx = string | { en: string; fr?: string; ar?: string; da?: string };

/** Arabic-script fonts loaded by AppRoot for every app; themes may override with displayAr/bodyAr/bodyBoldAr. */
export const AR_FONTS = {
  IBMPlexSansArabic_400Regular: require("@expo-google-fonts/ibm-plex-sans-arabic/400Regular/IBMPlexSansArabic_400Regular.ttf"),
  IBMPlexSansArabic_600SemiBold: require("@expo-google-fonts/ibm-plex-sans-arabic/600SemiBold/IBMPlexSansArabic_600SemiBold.ttf"),
  IBMPlexSansArabic_700Bold: require("@expo-google-fonts/ibm-plex-sans-arabic/700Bold/IBMPlexSansArabic_700Bold.ttf"),
  NotoKufiArabic_800ExtraBold: require("@expo-google-fonts/noto-kufi-arabic/800ExtraBold/NotoKufiArabic_800ExtraBold.ttf"),
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; rtl: boolean };
const I18nCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, rtl: false });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = usePref<Lang>("lang", "en");
  const rtl = lang === "ar" || lang === "da";
  useEffect(() => {
    if (Platform.OS !== "web" || typeof document === "undefined") return;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.documentElement.lang = lang === "da" ? "ar-MA" : lang;
  }, [lang, rtl]);
  const value = useMemo(() => ({ lang, setLang, rtl }), [lang, setLang, rtl]);
  return (
    <I18nCtx.Provider value={value}>
      {/* dir on a View sets react-native-web's direction context (a no-op prop on native) */}
      <View style={{ flex: 1 }} {...({ dir: rtl ? "rtl" : "ltr" } as object)}>{children}</View>
    </I18nCtx.Provider>
  );
}

/** Locale for numbers and dates. Darija uses Moroccan Arabic formatting with Western digits, as people write it. */
export const localeOf = (l: Lang) => ({ en: "en-US", fr: "fr-FR", ar: "ar-MA", da: "ar-MA" })[l];

export function useI18n() {
  const { lang, setLang, rtl } = useContext(I18nCtx);
  /** Pick the string for the current language; `{name}` placeholders are filled from vars. */
  const tx = useCallback((s: Tx, vars?: Record<string, string | number>) => {
    let out = typeof s === "string" ? s : (s[lang] ?? (lang === "da" ? s.ar : undefined) ?? s.en);
    if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(String(v));
    return out;
  }, [lang]);
  const locale = localeOf(lang);
  const num = useCallback((n: number, o?: Intl.NumberFormatOptions) => n.toLocaleString(locale, { numberingSystem: "latn", ...o }), [locale]);
  return { lang, setLang, rtl, tx, locale, num, flip: rtl ? -1 : 1 };
}

/** Strings the shared kit itself shows. */
export const KIT = {
  example: { en: "Example app by OROM UGG", fr: "Application exemple par OROM UGG", ar: "تطبيق نموذجي من OROM UGG", da: "تطبيق نموذج من عند OROM UGG" },
  skip: { en: "Skip", fr: "Passer", ar: "تخطّ", da: "دوز" },
  skipIntro: { en: "Skip the introduction", fr: "Passer l'introduction", ar: "تخطَّ المقدمة", da: "دوز التقديم" },
  next: { en: "Next", fr: "Suivant", ar: "التالي", da: "اللي من بعد" },
  start: { en: "Get started", fr: "Commencer", ar: "ابدأ", da: "يلاه نبداو" },
  edit: { en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" },
  save: { en: "Save", fr: "Enregistrer", ar: "حفظ", da: "سجّل" },
  close: { en: "Close", fr: "Fermer", ar: "إغلاق", da: "سدّ" },
  language: { en: "Language", fr: "Langue", ar: "اللغة", da: "اللغة" },
  step: { en: "Step {i} of {n}", fr: "Étape {i} sur {n}", ar: "الخطوة {i} من {n}", da: "الخطوة {i} من {n}" },
} satisfies Record<string, Tx>;
