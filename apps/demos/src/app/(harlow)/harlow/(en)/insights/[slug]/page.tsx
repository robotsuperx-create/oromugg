import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L, priceText } from "../../../copy";
import { AREAS, BASE, INSIGHTS, fmt, lawyerById } from "../../../data";
import { I18N } from "../../../i18n";
import { Monogram } from "../../../ui";

export const dynamicParams = false;
export function generateStaticParams() { return INSIGHTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = INSIGHTS.find((x) => x.slug === slug);
  return p ? pageMeta(I18N, `/insights/${p.slug}`, { title: p.title, description: p.dek }) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = INSIGHTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const loc = lang === "en" ? "en-US" : i.locale;
  const l = lawyerById(p.by)!;
  const a = AREAS.find((x) => x.id === p.area)!;
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: t(p.title), description: t(p.dek), inLanguage: lang === "da" ? "ar-MA" : lang, datePublished: p.date, author: { "@type": "Person", name: l.name }, publisher: { "@type": "Organization", name: "Harlow & Price LLP" } };
  const asOf = fmt(p.date, { month: "long", year: "numeric" }, loc);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/insights`, label: t(L.insights) }, { href: `${BASE}/insights/${p.slug}`, label: t(p.title) }]} eyebrow={t(a.name)} title={t(p.title)} intro={t(p.dek)}>
        <p className="hp-byline"><Monogram l={l} size={40} /><span><Link href={`${BASE}/attorneys/${l.slug}`}>{l.name}</Link><small>{fmt(p.date, { month: "long", day: "numeric", year: "numeric" }, loc)} · {p.mins} {t(L.minRead)}</small></span></p>
      </PageHero>
      <article className="hp-article">
        {p.body.map(([h, x]) => <section key={h.en}><h2>{t(h)}</h2><p>{t(x)}</p></section>)}
        <p className="hp-disclaimer">{t({
          en: `This is general information about Massachusetts law as of ${asOf}, not legal advice. Laws change, and the right answer depends on your facts.`,
          fr: `Il s’agit d’une information générale sur le droit du Massachusetts à jour en ${asOf}, et non d’un conseil juridique. Les lois évoluent, et la bonne réponse dépend de votre situation.`,
          ar: `هذه معلومات عامة عن قانون ماساتشوستس كما هو في ${asOf}، وليست استشارة قانونية. القوانين تتغيّر، والجواب الصحيح يتوقف على وقائع حالتك.`,
          da: `هادي معلومات عامة على قانون ماساتشوستس كيف كان ف ${asOf}، ماشي استشارة قانونية. القوانين كيتبدلو، والجواب الصحيح كيتعلق بالوقائع ديال الحالة ديالك.`,
        })}</p>
        <aside className="hp-article-cta">
          <h2>{t({ en: "Want a lawyer to look at your situation?", fr: "Vous voulez qu’un avocat examine votre situation ?", ar: "هل تريد أن ينظر محامٍ في وضعك؟", da: "بغيتي شي محامي يشوف الحالة ديالك؟" })}</h2>
          <p>{t(a.fees[0].name)}: {priceText(i, a.fees[0].price)}. {t({ en: "Reply within one working day.", fr: "Réponse sous un jour ouvré.", ar: "ردّ خلال يوم عمل واحد.", da: "الجواب ف ظرف نهار ديال الخدمة." })}</p>
          <Link className="hp-btn" href={`${BASE}/start?area=${a.id}`}>{t(L.describe)}</Link>
        </aside>
      </article>
    </>
  );
}
