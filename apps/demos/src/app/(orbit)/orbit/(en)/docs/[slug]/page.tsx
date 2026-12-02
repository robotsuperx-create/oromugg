import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { DOCS, docBySlug, sectionLabel } from "../../../content";
import { BASE } from "../../../data";
import { I18N } from "../../../i18n";
import { DocsShell } from "../../../DocsShell";
import { Body } from "../../../parts";
import { Helpful } from "../../../Widgets";

export const dynamicParams = false;
export function generateStaticParams() { return DOCS.map((d) => ({ slug: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = docBySlug((await params).slug);
  if (!d) return {};
  return pageMeta(I18N, `/docs/${d.slug}`, { title: { en: `${d.title.en} · Docs`, fr: `${d.title.fr} · Docs`, ar: `${d.title.ar} · الوثائق`, da: `${d.title.da ?? d.title.ar} · الوثائق` }, description: d.summary });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const d = docBySlug((await params).slug);
  if (!d) notFound();
  const { t, lang } = await getI18n(I18N);
  const i = DOCS.indexOf(d);
  const prev = DOCS[i - 1], next = DOCS[i + 1];
  const toc = d.body.filter((b) => b[0] === "h2").map((b) => b[1] as Tx);
  const ld = { "@context": "https://schema.org", "@type": "TechArticle", headline: t(d.title), description: t(d.summary), publisher: { "@type": "Organization", name: "Orbit" } };
  return (
    <DocsShell current={d.slug} toc={toc}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="ob-doc">
        <nav className="ob-doc-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "مسار التنقل" })}><Link href={`${BASE}/docs`}>{t({ en: "Docs", fr: "Docs", ar: "الوثائق", da: "الوثائق" })}</Link> <span aria-hidden="true">/</span> <span>{t(sectionLabel(d.section))}</span></nav>
        <h1>{t(d.title)}</h1>
        <p className="ob-doc-lead">{t(d.summary)}</p>
        <div className="ob-prose"><Body blocks={d.body} lang={lang} /></div>
        <Helpful page={d.slug} />
        <nav className="ob-doc-pn" aria-label={t({ en: "Previous and next pages", fr: "Pages précédente et suivante", ar: "الصفحة السابقة والتالية", da: "الصفحة اللي قبل واللي من بعد" })}>
          {prev ? <Link href={`${BASE}/docs/${prev.slug}`}><small>{t({ en: "Previous", fr: "Précédent", ar: "السابق", da: "اللي قبل" })}</small>{t(prev.title)}</Link> : <span />}
          {next ? <Link href={`${BASE}/docs/${next.slug}`} data-next><small>{t({ en: "Next", fr: "Suivant", ar: "التالي", da: "اللي من بعد" })}</small>{t(next.title)}</Link> : <span />}
        </nav>
      </article>
    </DocsShell>
  );
}
