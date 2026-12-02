"use client";
// The language links in the top strip: the same page in English, French, Arabic and Darija.
// Plain links (each language has its own root layout, so a switch is a full page load).
import { usePathname } from "next/navigation";
import { HTML_LANG, HREFLANG, KIT, LANGS, LANG_NAME, LANG_TITLE, localize, splitPath } from "./core";
import { useI18n } from "./client";

export function LangSwitch() {
  const i = useI18n();
  const pathname = usePathname() ?? `/${i.site.slug}`;
  const { path } = splitPath(i.site, pathname);
  return (
    <nav className="kit-langs" aria-label={i.t(KIT.language)}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={localize(i.site, l, path)}
          hrefLang={HREFLANG[l]}
          lang={HTML_LANG[l]}
          title={LANG_TITLE[l]}
          aria-current={l === i.lang ? "true" : undefined}
        >
          {LANG_NAME[l]}
        </a>
      ))}
    </nav>
  );
}
