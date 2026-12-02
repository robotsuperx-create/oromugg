import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { POSTS, postBySlug, readTime } from "../../../content";
import { BASE, JOIN, fmtDate, person } from "../../../data";
import { I18N } from "../../../i18n";
import { Body, Mono } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const meta = await pageMeta(I18N, `/blog/${p.slug}`, { title: p.title, description: p.excerpt });
  return { ...meta, openGraph: { type: "article", publishedTime: p.date } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const { t, lang } = await getI18n(I18N);
  const a = person(p.by);
  const more = POSTS.filter((x) => x.slug !== p.slug);
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: t(p.title), datePublished: p.date, author: { "@type": "Person", name: a.name }, publisher: { "@type": "Organization", name: "Orbit" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="ob-post">
        <header>
          <p className="ob-doc-crumbs"><Link href={`${BASE}/blog`}>{t({ en: "Blog", fr: "Blog", ar: "المدونة", da: "البلوغ" })}</Link></p>
          <h1>{t(p.title)}</h1>
          <p className="ob-byline"><Mono name={a.name} size={36} /><span><b>{a.name}</b><br /><span className="ob-muted">{fmtDate(p.date, undefined, lang)} · {readTime(p.mins, lang)}</span></span></p>
        </header>
        <div className="ob-prose"><Body blocks={p.body} lang={lang} /></div>
        <footer className="ob-post-foot">
          <p className="ob-muted">{t({ en: <><b>{a.name}</b>, {a.role.en} at Orbit. {a.bio.en}</>, fr: <><b>{a.name}</b>, {a.role.fr} chez Orbit. {a.bio.fr}</>, ar: <><b>{a.name}</b>، {a.role.ar} في Orbit. {a.bio.ar}</>, da: <><b>{a.name}</b>، {a.role.da ?? a.role.ar} ف Orbit. {a.bio.da ?? a.bio.ar}</> })}</p>
          <Link className="ob-btn ob-btn-sm" href={`${BASE}/signup`}>{t(JOIN)}</Link>
        </footer>
      </article>
      <section className="ob-section" aria-labelledby="h-more">
        <h2 id="h-more" className="ob-h3">{t({ en: "More from the blog", fr: "À lire aussi", ar: "المزيد من المدونة", da: "كثر من البلوغ" })}</h2>
        <ul className="ob-posts ob-posts-2">{more.map((x) => <li key={x.slug}><Link className="ob-hit" href={`${BASE}/blog/${x.slug}`} aria-label={t(x.title)} /><p className="ob-mono">{fmtDate(x.date, undefined, lang)}</p><h2>{t(x.title)}</h2><p className="ob-muted">{t(x.excerpt)}</p></li>)}</ul>
      </section>
    </>
  );
}
