import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, INTEGRATIONS, JOIN, KIND_LABEL, KIND_PLURAL, PLAN_REQ, integrationBySlug } from "../../../data";
import { DOCS } from "../../../content";
import { I18N } from "../../../i18n";
import { Code, IntegrationCard } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return INTEGRATIONS.map((i) => ({ slug: i.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = integrationBySlug((await params).slug);
  return i ? pageMeta(I18N, `/integrations/${i.slug}`, { title: { en: `${i.name} integration`, fr: `Intégration ${i.name}`, ar: `تكامل ${i.name}`, da: `الربط مع ${i.name}` }, description: i.desc }) : {};
}
const DOC: Record<string, string> = { javascript: "javascript", "http-api": "http-api", snowflake: "warehouse", bigquery: "warehouse", postgres: "warehouse", redshift: "warehouse" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const i = integrationBySlug((await params).slug);
  if (!i) notFound();
  const { t, lang, rtl } = await getI18n(I18N);
  const doc = DOCS.find((d) => d.slug === DOC[i.slug]);
  const more = INTEGRATIONS.filter((x) => x.kind === i.kind && x.slug !== i.slug).slice(0, 3);
  const MORE: Tx = { en: `More ${i.kind.toLowerCase()} integrations`, fr: `Autres intégrations : ${KIND_PLURAL[i.kind].fr.toLowerCase()}`, ar: `${KIND_PLURAL[i.kind].ar} أخرى`, da: `${KIND_PLURAL[i.kind].da} أخرى` };
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/integrations`, label: t({ en: "Integrations", fr: "Intégrations", ar: "التكاملات", da: "الربط" }) }, { href: `${BASE}/integrations/${i.slug}`, label: i.name }]} eyebrow={`${t(KIND_LABEL[i.kind])} · ${t(PLAN_REQ[i.plan])}`} title={i.name} intro={t(i.desc)} />
      <section className="ob-section ob-section-tight ob-int-detail">
        <div>
          <h2 className="ob-h3">{t({ en: "Set it up", fr: "Mise en place", ar: "الإعداد", da: "التركيب" })}</h2>
          <ol className="ob-setup">{i.setup.map((s) => <li key={s.en}>{t(s)}</li>)}</ol>
          {i.code && <Code lang={i.code.lang} code={i.code.text} />}
        </div>
        <aside className="ob-side-card">
          <dl className="ob-dl">
            <div><dt>{t({ en: "Type", fr: "Type", ar: "النوع", da: "النوع" })}</dt><dd>{t(KIND_LABEL[i.kind])}</dd></div>
            <div><dt>{t({ en: "Available on", fr: "Disponible sur", ar: "متاح في", da: "كاين ف" })}</dt><dd>{t(PLAN_REQ[i.plan])}</dd></div>
            <div><dt>{t({ en: "Setup time", fr: "Temps d’installation", ar: "مدة الإعداد", da: "وقت التركيب" })}</dt><dd>{i.kind === "Warehouse" ? t({ en: "About 15 minutes", fr: "Environ 15 minutes", ar: "نحو 15 دقيقة", da: "تقريبا 15 دقيقة" }) : t({ en: "About 5 minutes", fr: "Environ 5 minutes", ar: "نحو 5 دقائق", da: "تقريبا 5 دقايق" })}</dd></div>
          </dl>
          {doc && <Link className="ob-link" href={`${BASE}/docs/${doc.slug}`}>{t({ en: "Read the docs", fr: "Lire la documentation", ar: "اقرأ الوثائق", da: "قرا الوثائق" })}: {t(doc.title)} {rtl ? "←" : "→"}</Link>}
          <Link className="ob-btn ob-btn-sm" href={`${BASE}/signup`}>{t(JOIN)}</Link>
        </aside>
      </section>
      {more.length > 0 && (
        <section className="ob-section" aria-labelledby="h-more">
          <h2 id="h-more" className="ob-h3">{t(MORE)}</h2>
          <div className="ob-int-grid">{more.map((x) => <IntegrationCard key={x.slug} i={x} lang={lang} />)}</div>
        </section>
      )}
    </>
  );
}
