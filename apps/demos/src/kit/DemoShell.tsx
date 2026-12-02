import { ConceptBanner, Motion, caseStudyUrl, hostUrl, siteLang } from "@orom/ui";
import { I18nProvider } from "./i18n/client";
import { KIT, pick, type Lang, type SiteI18n } from "./i18n/core";
import { LangSwitch } from "./i18n/LangSwitch";
import "./kit.css";
import "./i18n/i18n.css";

/**
 * Every example carries the same top strip and links back to the portfolio's contact section.
 * Translated sites pass `i18n`: the strip then speaks the page's language and carries the language
 * switcher, and the whole site gets the language context used by `useI18n()` and the localizing Link.
 */
export function DemoShell({ slug, children, lang = "en", i18n }: { slug: string; children: React.ReactNode; lang?: "en" | "fr"; i18n?: { site: SiteI18n; lang: Lang } }) {
  if (!i18n) {
    return (
      <>
        <ConceptBanner contactHref={caseStudyUrl(slug)} label={lang === "fr" ? "Projet exemple réalisé par OROM UGG" : undefined} />
        {children}
        <Motion />
      </>
    );
  }
  const l = i18n.lang;
  const rtl = l === "ar" || l === "da";
  const contact = `${hostUrl("site")}/${siteLang(l)}#contact`;
  return (
    <I18nProvider site={i18n.site} lang={l}>
      <div role="note" className="kit-strip">
        <span>{pick(l, KIT.label)}</span>
        <a href={contact}>{pick(l, KIT.cta)} {rtl ? "←" : "→"}</a>
        <LangSwitch />
      </div>
      {children}
      <Motion />
    </I18nProvider>
  );
}
