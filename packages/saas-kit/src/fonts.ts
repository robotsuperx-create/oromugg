/**
 * Arabic-script fonts for the three SaaS apps, self-hosted through `next/font` so they are served
 * from the app's own origin with long-lived caching and no request to a third party.
 *
 * Usage, in a root `layout.tsx`:
 *
 *   import { arabicFonts } from "@orom/saas-kit/fonts";
 *   <html {...htmlProps} className={arabicFonts}>
 *
 * This declares `--font-ar` (IBM Plex Sans Arabic 400/600/700, body text) and `--font-ar-display`
 * (Noto Kufi Arabic 700/800, headings). kit.css picks them up under `:lang(ar)` (Arabic and Darija);
 * see "Fonts" in the package README for how an app's own font tokens include them.
 *
 * The files are the Arabic-script subsets only (with a matching unicode-range), so Latin text keeps
 * the app's own fonts and an English page never downloads them. `preload` is off for the same reason.
 * (These are the Google Fonts families, bundled from the @fontsource packages rather than
 * `next/font/google` so builds do not depend on reaching fonts.googleapis.com.)
 */
import localFont from "next/font/local";

// Font loader options must be literals, so the Arabic unicode-range is written out in both calls.

const plexArabic = localFont({
  src: [
    { path: "../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ar",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0898-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC" }],
});

const kufiArabic = localFont({
  src: [
    { path: "../node_modules/@fontsource/noto-kufi-arabic/files/noto-kufi-arabic-arabic-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../node_modules/@fontsource/noto-kufi-arabic/files/noto-kufi-arabic-arabic-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-ar-display",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0898-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC" }],
});

/** Class names that declare `--font-ar` and `--font-ar-display`; put them on `<html>`. */
export const arabicFonts = `${plexArabic.variable} ${kufiArabic.variable}`;
