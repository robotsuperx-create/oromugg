// Server side of the demos' languages: the current language from the route, and page metadata
// with hreflang alternates. `next/root-params` reads `[lang]` from `<site>/[lang]/layout.tsx`; on the
// default-language routes (`<site>/(en)/...`) there is no such segment and it resolves to undefined.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { HREFLANG, LANGS, isLang, localize, makeI18n, pick, type I18n, type Lang, type MaybeTx, type SiteI18n } from "./core";

/** The page's language. A `[lang]` segment that is not a language of this site (or is its default) is a 404. */
export async function getLang(site: SiteI18n): Promise<Lang> {
  const raw: unknown = await rootLang();
  if (raw === undefined) return site.default;
  if (!isLang(raw) || raw === site.default) notFound();
  return raw;
}

/** `const { t, href, money } = await getI18n(SITE)` in any server component of a translated site. */
export async function getI18n(site: SiteI18n): Promise<I18n> {
  return makeI18n(site, await getLang(site));
}

/** Params for `<site>/[lang]/layout.tsx`: every language except the site's default. */
export function langParams(site: SiteI18n) {
  return LANGS.filter((l) => l !== site.default).map((lang) => ({ lang }));
}

/** hreflang alternates for one page of a site. `path` is relative to the site root ("" for home, "/menu"). */
export function alternates(site: SiteI18n, lang: Lang, path: string): NonNullable<Metadata["alternates"]> {
  const full = `/${site.slug}${path}`;
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[HREFLANG[l]] = localize(site, l, full);
  languages["x-default"] = localize(site, site.default, full);
  return { canonical: localize(site, lang, full), languages };
}

/**
 * Metadata for a page in the current language:
 *   export const generateMetadata = () => pageMeta(SITE, "/menu", { title: {...}, description: {...} });
 * Open Graph is left to the site's opengraph-image file, which every language shares.
 */
export async function pageMeta(site: SiteI18n, path: string, m: { title?: MaybeTx; description?: MaybeTx; robots?: Metadata["robots"] }): Promise<Metadata> {
  const lang = await getLang(site);
  return {
    ...(m.title !== undefined && { title: pick(lang, m.title) }),
    ...(m.description !== undefined && { description: pick(lang, m.description) }),
    ...(m.robots && { robots: m.robots }),
    alternates: alternates(site, lang, path),
  };
}
