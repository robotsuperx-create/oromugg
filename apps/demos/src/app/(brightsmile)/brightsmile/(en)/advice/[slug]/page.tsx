import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ARTICLES, BASE, C, fmt, personById } from "../../../data";
import { I18N } from "../../../i18n";
import { AdviceList } from "../../../parts";
import { Face } from "../../../Portrait";

export const dynamicParams = false;
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  return a ? pageMeta(I18N, `/advice/${slug}`, { title: a.title, description: a.dek }) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const i = await getI18n(I18N);
  const { t } = i;
  const p = personById(a.by)!;
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", inLanguage: i.locale, headline: t(a.title), description: t(a.dek), datePublished: a.date, author: { "@type": "Person", name: t(p.name) }, publisher: { "@type": "Organization", name: "Brightsmile Dental" } };
  const read = t({ en: `${a.mins} min read`, fr: `${a.mins} min de lecture`, ar: `قراءة في ${a.mins} دقائق`, da: `${a.mins} دقايق ديال القراية` });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/advice`, label: t(C.advice) }, { href: `${BASE}/advice/${a.slug}`, label: t(a.title) }]} title={t(a.title)} intro={t(a.dek)}>
        <p className="bs-byline"><Face p={p} size={48} /> <span><Link href={`${BASE}/dentists/${p.slug}`}>{t(p.name)}</Link><small>{fmt(i, a.date, { month: "long", day: "numeric", year: "numeric" })} · {read}</small></span></p>
      </PageHero>
      <article className="bs-article">
        {a.body.map(([h, b]) => <section key={h.en}><h2>{t(h)}</h2><p>{t(b)}</p></section>)}
        <aside className="bs-article-cta">
          <p>{t({ en: "Questions about your own teeth? Your dentist can tell you what applies to you.", fr: "Des questions sur vos propres dents ? Votre dentiste vous dira ce qui s’applique à vous.", ar: "لديك أسئلة عن أسنانك أنت؟ يستطيع طبيبك أن يخبرك بما ينطبق عليك.", da: "عندك أسئلة على سنانك نتا؟ الطبيب ديالك يقدر يقول ليك شنو اللي كيخصك." })}</p>
          <Link className="bs-btn" href={`${BASE}/book`}>{t({ en: "Book a visit", fr: "Prendre rendez-vous", ar: "احجز زيارة", da: "حجز زيارة" })}</Link>
        </aside>
      </article>
      <section className="bs-section">
        <h2 className="bs-h2">{t({ en: "More advice", fr: "Autres conseils", ar: "نصائح أخرى", da: "نصايح أخرى" })}</h2>
        <AdviceList skip={a.slug} />
      </section>
    </>
  );
}
