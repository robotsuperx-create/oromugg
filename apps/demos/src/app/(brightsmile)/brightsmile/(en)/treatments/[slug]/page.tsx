import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, COVER, TEAM, TREATMENTS, fromNum, insuranceEstimate, ppoYou, priceText, treatmentBySlug, usd } from "../../../data";
import { I18N } from "../../../i18n";
import { Avatar, TreatmentCard } from "../../../ui";

export const dynamicParams = false;
export function generateStaticParams() { return TREATMENTS.map((t) => ({ slug: t.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) return {};
  const i = await getI18n(I18N);
  const from = usd(i, t.from);
  return pageMeta(I18N, `/treatments/${slug}`, {
    title: t.name,
    description: {
      en: `${t.short.en} From $${t.from} at Brightsmile Dental, Portland.`,
      fr: `${t.short.fr} Dès ${from} chez Brightsmile Dental, à Portland.`,
      ar: `${t.short.ar} ابتداءً من ${from} في Brightsmile Dental، بورتلاند.`,
      da: `${t.short.da ?? t.short.ar} من ${from} ف Brightsmile Dental، بورتلاند.`,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const x = treatmentBySlug((await params).slug);
  if (!x) notFound();
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const team = TEAM.filter((p) => p.does.includes(x.id));
  const related = TREATMENTS.filter((y) => y.group === x.group && y.id !== x.id).concat(TREATMENTS.filter((y) => y.group !== x.group)).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "MedicalProcedure", inLanguage: i.locale, name: t(x.name), description: t(x.intro), howPerformed: x.steps.map(([h, p]) => `${t(h)}: ${t(p)}`).join(" "),
    followup: t(x.after), availableService: { "@type": "Dentist", name: "Brightsmile Dental" },
  };
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: i.locale, mainEntity: x.faqs.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  const cover = t(COVER[x.cover].label);
  const visit = lang === "en" || lang === "fr" ? t(x.visit.name).toLowerCase() : t(x.visit.name);
  const minutes = t({ en: `${x.visit.mins} minutes`, fr: `${x.visit.mins} minutes`, ar: `${x.visit.mins} دقيقة`, da: `${x.visit.mins} دقيقة` });
  const about = (n: number) => t({ en: `About ${usd(i, n)}`, fr: `Environ ${usd(i, n)}`, ar: `نحو ${usd(i, n)}`, da: `تقريبا ${usd(i, n)}` });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, faq]) }} />
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/treatments`, label: t({ en: "Treatments", fr: "Soins", ar: "العلاجات", da: "العلاجات" }) }, { href: `${BASE}/treatments/${x.slug}`, label: t(x.name) }]}
        eyebrow={t({ en: `${cover} care`, fr: `Soins : ${cover.toLowerCase()}`, ar: cover, da: cover })} title={t(x.name)} intro={t(x.intro)}>
        <div className="bs-cta bs-hero-cta"><Link className="bs-btn" href={`${BASE}/book?treatment=${x.id}`}>{t({ en: `Book ${visit}`, fr: `Réserver : ${visit}`, ar: `احجز ${visit}`, da: `حجز ${visit}` })}</Link><span className="bs-muted">{minutes} · {priceText(i, x)}</span></div>
      </PageHero>
      <section className="bs-section bs-detail">
        <div className="bs-detail-main">
          <h2>{t({ en: "Who it's for", fr: "Pour qui", ar: "لمن هذا العلاج", da: "لمن هاد العلاج" })}</h2>
          <p>{t(x.who)}</p>
          <h2>{t({ en: "What happens", fr: "Comment ça se passe", ar: "ماذا يحدث", da: "شنو كيوقع" })}</h2>
          <ol className="bs-steps-list">{x.steps.map(([h, p], k) => <li key={h.en}><span>{k + 1}</span><div><h3>{t(h)}</h3><p>{t(p)}</p></div></li>)}</ol>
          <h2>{t({ en: "Afterwards", fr: "Après", ar: "بعد ذلك", da: "من بعد" })}</h2>
          <p>{t(x.after)}</p>
          <h2>{t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" })}</h2>
          <div className="bs-faq">{x.faqs.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
        </div>
        <aside className="bs-detail-side">
          <div className="bs-panel bs-pricebox" style={{ background: x.color }}>
            <p className="bs-kicker">{t({ en: "Price without insurance", fr: "Prix sans assurance", ar: "السعر دون تأمين", da: "الثمن بلا تأمين" })}</p>
            <p className="bs-pricebox-big">{t({ en: `From ${usd(i, x.from)}`, fr: `Dès ${usd(i, x.from)}`, ar: `ابتداءً من ${usd(i, x.from)}`, da: `من ${usd(i, x.from)}` })}</p>
            <dl className="bs-pricebox-rows">
              <div><dt>{t({ en: "Typical PPO plan", fr: "Assurance PPO classique", ar: "خطة PPO معتادة", da: "تأمين PPO عادي" })}</dt><dd>{COVER[x.cover].ppo === 0 ? t({ en: "Not covered", fr: "Non remboursé", ar: "غير مشمول", da: "ما مغطّيش" }) : about(ppoYou(fromNum(x), x.cover))}</dd></div>
              <div><dt>{t({ en: "Care plan member", fr: "Adhérent Care", ar: "مشترك Care", da: "مشترك ف Care" })}</dt><dd>{x.cover === "preventive" ? t({ en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" }) : about(insuranceEstimate(fromNum(x), x.cover, "care").you)}</dd></div>
              <div><dt>{t({ en: "First visit", fr: "Première visite", ar: "الزيارة الأولى", da: "أول زيارة" })}</dt><dd>{t({ en: `${x.visit.mins} min`, fr: `${x.visit.mins} min`, ar: `${x.visit.mins} دقيقة`, da: `${x.visit.mins} دقيقة` })} · {priceText(i, x)}</dd></div>
            </dl>
            <p className="bs-small">{t(COVER[x.cover].note)}</p>
            <Link className="bs-link" href={`${BASE}/insurance#estimate`}>{t({ en: "Estimate your own cost", fr: "Estimer votre reste à charge", ar: "قدّر تكلفتك", da: "حسب شحال غادي تخلص" })}</Link>
          </div>
          <div className="bs-panel">
            <h2 className="bs-h3">{t({ en: "Who you'll see", fr: "Qui vous recevra", ar: "من ستقابل", da: "شكون غادي تشوف" })}</h2>
            <ul className="bs-people">{team.map((p) => <li key={p.id}><Avatar p={p} size={40} /><Link href={`${BASE}/dentists/${p.slug}`}>{t(p.name)}</Link><small>{t(p.role)}</small></li>)}</ul>
          </div>
        </aside>
      </section>
      <section className="bs-section">
        <h2 className="bs-h2">{t({ en: "Related treatments", fr: "Soins associés", ar: "علاجات ذات صلة", da: "علاجات قريبين" })}</h2>
        <div className="bs-grid bs-grid-3">{related.map((y) => <TreatmentCard key={y.id} t={y} />)}</div>
      </section>
    </>
  );
}
