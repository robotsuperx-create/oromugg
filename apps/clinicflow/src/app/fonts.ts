/**
 * ClinicFlow's Latin type, self-hosted from the woff2 files in src/fonts (the @fontsource builds of
 * the Google Fonts families, OFL; licences next to the files), so builds never call a font CDN.
 *
 * - Newsreader (variable weight, roman and italic): a quiet text serif for headings. Its default
 *   optical size is the text cut, which keeps the contrast low and the letters calm at large sizes.
 * - Source Sans 3 (variable weight): a humanist sans for the interface, with tabular figures for
 *   times and money.
 *
 * Arabic and Darija use the kit's Arabic fonts (see @orom/saas-kit/fonts), which app.css puts in
 * front of these through --k-ar / --k-ar-display.
 */
import localFont from "next/font/local";

export const newsreader = localFont({
  src: [
    { path: "../fonts/newsreader-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const sourceSans = localFont({
  src: [{ path: "../fonts/source-sans-3-latin-wght-normal.woff2", weight: "200 900", style: "normal" }],
  variable: "--font-source-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
