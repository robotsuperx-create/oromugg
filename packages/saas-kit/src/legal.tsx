"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { pick, type Tx } from "./i18n-core";
import { LanguageSwitcher, useI18n } from "./i18n";
import { M } from "./messages";

/** A section of a legal page. The title translates; the body is shown as given. */
export type LegalSection = { title: Tx; body: ReactNode };
const slug = (s: Tx) => pick(s, "en").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Plain, readable privacy and terms pages that use the app's own fonts and colors.
 * Headings, navigation and the table of contents follow the chosen language. The legal text itself
 * (intro and section bodies) is written in English: in another language a one-line note says so and
 * the text is kept left-to-right. Set `bodyTranslated` once the bodies come translated.
 * `updated` is a date ("2026-10-23", formatted for the language) or text.
 */
export function LegalPage({ product, brand, title, updated, intro, sections, contactHref, bodyTranslated }: {
  product: string; brand: ReactNode; title: Tx; updated: Tx; intro: ReactNode; sections: LegalSection[]; contactHref: string; bodyTranslated?: boolean;
}) {
  const { tx, rich, date, lang } = useI18n();
  const u = pick(updated, "en");
  const updatedText = /^\d{4}-\d{2}-\d{2}$/.test(u) ? date(`${u}T12:00:00`, { dateStyle: "long" }) : !Number.isNaN(Date.parse(u)) && typeof updated === "string" ? date(u, { dateStyle: "long" }) : tx(updated);
  const english = !bodyTranslated && lang !== "en";
  const bodyProps = english ? { lang: "en", dir: "ltr" as const } : {};
  return (
    <div className="k-legal">
      <header className="k-legal-top">
        <Link href="/" className="k-legal-brand" aria-label={tx(M.homeOf, { product })}>{brand}</Link>
        <nav aria-label={tx(M.legalPages)}>
          <Link href="/privacy">{tx(M.privacy)}</Link>
          <Link href="/terms">{tx(M.termsShort)}</Link>
          <Link href="/" className="k-legal-back">{tx(M.backTo, { product })}</Link>
          <LanguageSwitcher variant="compact" />
        </nav>
      </header>
      <main className="k-legal-main" id="main">
        <p className="k-legal-kicker">{product}</p>
        <h1>{tx(title)}</h1>
        <p className="k-legal-updated">{tx(M.lastUpdated, { date: updatedText })}</p>
        {english && <p className="k-legal-note" role="note">{tx(M.legalInEnglish)}</p>}
        <div className="k-legal-intro" {...bodyProps}>{intro}</div>
        <nav className="k-legal-toc" aria-label={tx(M.onThisPage)}>
          <p>{tx(M.onThisPage)}</p>
          <ol>{sections.map((s) => <li key={slug(s.title)}><a href={`#${slug(s.title)}`}>{tx(s.title)}</a></li>)}</ol>
        </nav>
        {sections.map((s) => (
          <section key={slug(s.title)} id={slug(s.title)} className="k-legal-sec">
            <h2>{tx(s.title)}</h2>
            <div {...bodyProps}>{s.body}</div>
          </section>
        ))}
        <p className="k-legal-contact">{rich(M.legalQuestions, { link: <a href={contactHref}>{tx(M.contactDev)}</a> })}</p>
      </main>
    </div>
  );
}
