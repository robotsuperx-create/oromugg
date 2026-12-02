import type { ReactNode } from "react";
import Link from "@/kit/i18n/client";
import { pick, type Lang, type Tx } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { DOCS, DOC_SECTIONS, docAnchor, sectionLabel, type Block } from "./content";
import { BASE } from "./data";
import { I18N } from "./i18n";
import { DocsSearch, type Entry } from "./DocsSearch";

const text = (b: Block[], l: Lang) => b.map((x) => (x[0] === "p" || x[0] === "note" ? pick(l, x[1]) : x[0] === "ul" ? x[1].map((y) => pick(l, y)).join(" ") : "")).join(" ");
/** Search index in the page's language: one entry per page and one per section heading. */
export function searchIndex(l: Lang): Entry[] {
  return DOCS.flatMap((d) => {
    const section = pick(l, sectionLabel(d.section)), title = pick(l, d.title);
    const page: Entry = { href: `${BASE}/docs/${d.slug}`, title, section, text: `${pick(l, d.summary)} ${text(d.body, l)}` };
    const heads: Entry[] = [];
    d.body.forEach((b, i) => {
      if (b[0] !== "h2") return;
      const until = d.body.slice(i + 1).findIndex((x) => x[0] === "h2");
      heads.push({ href: `${BASE}/docs/${d.slug}#${docAnchor(b[1].en)}`, title, section, heading: pick(l, b[1]), text: text(d.body.slice(i + 1, until < 0 ? undefined : i + 1 + until), l) });
    });
    return [page, ...heads];
  });
}

/** The docs frame. `toc` lists the page's headings; anchors come from the English heading. */
export async function DocsShell({ current, toc, children }: { current?: string; toc?: Tx[]; children: ReactNode }) {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="ob-docs">
      <aside className="ob-docs-nav" aria-label={t({ en: "Documentation", fr: "Documentation", ar: "الوثائق", da: "الوثائق" })}>
        <DocsSearch index={searchIndex(lang)} />
        <nav>
          <Link href={`${BASE}/docs`} aria-current={!current ? "page" : undefined} className="ob-docs-home">{t({ en: "Overview", fr: "Vue d’ensemble", ar: "نظرة عامة", da: "نظرة عامة" })}</Link>
          {DOC_SECTIONS.map(([s, label]) => (
            <div key={s}>
              <p>{t(label)}</p>
              <ul>{DOCS.filter((d) => d.section === s).map((d) => <li key={d.slug}><Link href={`${BASE}/docs/${d.slug}`} aria-current={current === d.slug ? "page" : undefined}>{t(d.title)}</Link></li>)}</ul>
            </div>
          ))}
        </nav>
      </aside>
      <div className="ob-docs-main">{children}</div>
      {toc && toc.length > 0 && (
        <aside className="ob-docs-toc" aria-label={t({ en: "On this page", fr: "Sur cette page", ar: "في هذه الصفحة", da: "فهاد الصفحة" })}>
          <p>{t({ en: "On this page", fr: "Sur cette page", ar: "في هذه الصفحة", da: "فهاد الصفحة" })}</p>
          <ul>{toc.map((h) => <li key={h.en}><a href={`#${docAnchor(h.en)}`}>{t(h)}</a></li>)}</ul>
        </aside>
      )}
    </div>
  );
}
