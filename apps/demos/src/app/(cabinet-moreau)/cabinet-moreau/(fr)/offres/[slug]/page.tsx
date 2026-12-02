import Link from "@/kit/i18n/client";
import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, OFFERS, fx, member, offerBySlug, yourContact } from "../../../data";
import { I18N } from "../../../i18n";
import { Faq, Plate } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return OFFERS.map((o) => ({ slug: o.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = offerBySlug(slug);
  if (!o) return {};
  return pageMeta(I18N, `/offres/${slug}`, {
    title: { fr: `Offre ${o.name.fr}`, en: `${o.name.en} package`, ar: `عرض ${o.name.ar}`, da: `العرض ${o.name.da ?? o.name.ar}` },
    description: { fr: `${o.tagline.fr} ${o.priceNote.fr}`, en: `${o.tagline.en} ${o.priceNote.en}`, ar: `${o.tagline.ar} ${o.priceNote.ar}`, da: `${o.tagline.da ?? o.tagline.ar} ${o.priceNote.da ?? o.priceNote.ar}` },
  });
}
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const o = offerBySlug((await params).slug);
  if (!o) notFound();
  const { t, lang } = await getI18n(I18N);
  const { eur, ht } = fx(lang);
  const m = member(o.manager);
  const name = t(o.name);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: o.faqs.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  const service = { "@context": "https://schema.org", "@type": "Service", name, provider: { "@type": "AccountingService", name: "Cabinet Moreau" }, areaServed: "France", offers: { "@type": "Offer", price: o.from, priceCurrency: "EUR", description: t(o.priceNote) } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([faq, service]) }} />
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/offres`, label: t({ fr: "Offres", en: "Packages", ar: "العروض", da: "العروض" }) }, { href: `${BASE}/offres/${o.slug}`, label: name }]} eyebrow={t({ fr: `Dès ${eur(o.from)} HT par mois`, en: `From ${eur(o.from)} excl. VAT a month`, ar: `ابتداءً من ${eur(o.from)} ${ht} شهريًا`, da: `من ${eur(o.from)} ${ht} فالشهر` })} title={name} intro={t(o.intro)}>
        <div className="cm-cta cm-mt-s">
          <Link className="cm-btn" href={`${BASE}/honoraires?statut=${o.statut}`}>{t({ fr: "Calculer mon forfait", en: "Work out my fee", ar: "احسب باقتي", da: "حسب الباقة ديالي" })}</Link>
          <Link className="cm-btn cm-btn-ghost" href={`${BASE}/rendez-vous?type=decouverte`}>{t({ fr: "En parler avec un expert", en: "Talk to an accountant", ar: "ناقشه مع خبير", da: "هضر مع خبير" })}</Link>
        </div>
      </PageHero>
      <section className="cm-section cm-offer-detail">
        <div>
          <h2 className="cm-h3">{t({ fr: "Pour qui", en: "Who it’s for", ar: "لمن", da: "لشكون" })}</h2>
          <ul className="cm-ticks">{o.who.map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>
          <p className="cm-price-note">{t(o.priceNote)}</p>
        </div>
        <div>
          <h2 className="cm-h3">{t({ fr: "Compris", en: "Included", ar: "مشمول", da: "داخل" })}</h2>
          <ul className="cm-ticks">{o.includes.map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>
          <h2 className="cm-h3">{t({ fr: "Non compris", en: "Not included", ar: "غير مشمول", da: "ماشي داخل" })}</h2>
          <ul className="cm-dashes">{o.notIncluded.map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>
        </div>
      </section>
      <section className="cm-band" aria-labelledby="h-year">
        <h2 id="h-year" className="cm-h2">{t({ fr: "Une année avec nous", en: "A year with us", ar: "سنة معنا", da: "عام معانا" })}</h2>
        <ol className="cm-year">{o.year.map(([w, x]) => <li key={w.fr}><b>{t(w)}</b><span>{t(x)}</span></li>)}</ol>
      </section>
      <section className="cm-section cm-split">
        <div className="cm-people">
          {[m, ...(o.also ? [member(o.also)] : [])].map((x, i) => (
            <div className="cm-person" key={x.id}>
              <Plate m={x} size="md" />
              <div>
                <p className="cm-eyebrow">{i === 0 ? t(yourContact(x)) : t({ fr: "Pour la paie", en: "For payroll", ar: "للأجور", da: "للخلاص" })}</p>
                <h2 className="cm-h3">{x.name}</h2>
                <p className="cm-muted">{t(x.role)} · {t({ fr: `au cabinet depuis ${x.since}`, en: `with the firm since ${x.since}`, ar: `في المكتب منذ ${x.since}`, da: `فالمكتب من ${x.since}` })}</p>
                <p>{t(x.bio)}</p>
              </div>
            </div>
          ))}
        </div>
        <div>
          <h2 className="cm-h3">{t({ fr: "Questions fréquentes", en: "Common questions", ar: "أسئلة شائعة", da: "السوالات اللي كيتعاودو" })}</h2>
          <Faq items={o.faqs} />
        </div>
      </section>
      <section className="cm-section cm-endcta">
        <h2 className="cm-h2">{t({ fr: "Prêt à nous confier vos comptes ?", en: "Ready to hand us your books?", ar: "مستعد لتعهد إلينا بحساباتك؟", da: "واجد تخلي عندنا الحسابات ديالك؟" })}</h2>
        <div className="cm-cta"><Link className="cm-btn" href={`${BASE}/devenir-client`}>{t({ fr: "Devenir client en ligne", en: "Become a client online", ar: "كن عميلًا عبر الإنترنت", da: "ولي كليان أونلاين" })}</Link><Link className="cm-btn cm-btn-ghost" href={`${BASE}/offres`}>{t({ fr: "Comparer les offres", en: "Compare the packages", ar: "قارن العروض", da: "قارن العروض" })}</Link></div>
      </section>
    </>
  );
}
