import Link from "@/kit/i18n/client";
import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ARTICLES, BASE, CAT_LABEL, articleBySlug, fx, member } from "../../../data";
import { I18N } from "../../../i18n";
import { Avatar, Body, NewsIndex } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleBySlug(slug);
  if (!a) return {};
  const meta = await pageMeta(I18N, `/actualites/${slug}`, { title: a.title, description: a.excerpt });
  return { ...meta, openGraph: { type: "article" as const, publishedTime: a.date } };
}
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const { t, lang } = await getI18n(I18N);
  const { fmt } = fx(lang);
  const m = member(a.by);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: t(a.title), datePublished: a.date, author: { "@type": "Person", name: m.name }, publisher: { "@type": "Organization", name: "Cabinet Moreau" }, inLanguage: lang === "fr" ? "fr-FR" : HTML_LANG[lang] };
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
  const cat = t(CAT_LABEL[a.cat]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/actualites`, label: t({ fr: "Actualités", en: "News", ar: "المستجدات", da: "الجديد" }) }, { href: `${BASE}/actualites/${a.slug}`, label: cat }]} eyebrow={`${cat} · ${fmt(a.date)} · ${t({ fr: `${a.mins} min de lecture`, en: `${a.mins} min read`, ar: `${a.mins} دقائق قراءة`, da: `${a.mins} دقايق ديال القراية` })}`} title={t(a.title)} intro={t(a.excerpt)} />
      <article className="cm-section cm-article">
        <div className="cm-prose"><Body blocks={a.body} /></div>
        <aside className="cm-article-side">
          <div className="cm-person cm-person-s"><Avatar m={m} size="md" /><div><p className="cm-eyebrow">{t({ fr: "Rédigé par", en: "Written by", ar: "بقلم", da: "كتبو" })}</p><b>{m.name}</b><p className="cm-muted">{t(m.role)}</p></div></div>
          <p className="cm-muted">{t({ fr: "Une question sur votre situation ? Le premier échange est offert.", en: "A question about your situation? The first conversation is free.", ar: "لديك سؤال حول وضعك؟ اللقاء الأول مجاني.", da: "عندك سؤال على الوضعية ديالك؟ أول لقاء فابور." })}</p>
          <Link className="cm-btn" href={`${BASE}/rendez-vous`}>{t({ fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" })}</Link>
        </aside>
      </article>
      <section className="cm-section" aria-labelledby="h-more">
        <h2 id="h-more" className="cm-h2">{t({ fr: "À lire aussi", en: "Also worth reading", ar: "اقرأ أيضًا", da: "قرا حتى" })}</h2>
        <NewsIndex items={more} />
      </section>
    </>
  );
}
