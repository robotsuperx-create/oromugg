import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, PROFILE, TEAM, personBySlug, shortName, treatmentById } from "../../../data";
import { I18N } from "../../../i18n";
import { NextSlots } from "../../../NextSlots";
import { Portrait } from "../../../Portrait";
import { DayMarks, daysText } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return TEAM.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = personBySlug(slug);
  if (!p) return {};
  const title = { en: `${p.name.en}, ${p.role.en}`, fr: `${p.name.fr}, ${p.role.fr}`, ar: `${p.name.ar}، ${p.role.ar}`, da: `${p.name.da ?? p.name.ar}، ${p.role.da ?? p.role.ar}` };
  return pageMeta(I18N, `/dentists/${slug}`, { title, description: p.bio });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = personBySlug((await params).slug);
  if (!p) notFound();
  const i = await getI18n(I18N);
  const { t } = i;
  const look = PROFILE[p.id];
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: t(p.name), jobTitle: t(p.role), worksFor: { "@type": "Dentist", name: "Brightsmile Dental" }, knowsLanguage: p.languages.map((l) => l.en) };
  const s = shortName(i, p);
  const dentist = p.title !== "RDH";
  const comma = i.rtl ? "، " : ", ";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/dentists`, label: t({ en: "Dentists", fr: "Dentistes", ar: "الأطباء", da: "الطبة" }) }, { href: `${BASE}/dentists/${p.slug}`, label: t(p.name) }]} eyebrow={t(p.role)} title={<>{t(p.name)}{p.title && <span className="bs-title-suffix">{comma}<span dir="ltr">{p.title}</span></span>}</>} intro={t(look.creds)} />
      <section className="bs-section bs-profile2" style={{ "--tint": look.tint, "--deep": look.deep } as CSSProperties}>
        <figure className="bs-profile-pic"><Portrait p={p} eager /></figure>
        <div className="bs-profile-main">
          <p className="bs-prof-voice bs-profile-voice">{t(look.voice)}</p>
          <p className="bs-lead">{t(p.bio)}</p>
          <dl className="bs-facts">
            <div><dt>{t({ en: "At Brightsmile since", fr: "Chez Brightsmile depuis", ar: "في Brightsmile منذ", da: "ف Brightsmile من" })}</dt><dd>{p.since}</dd></div>
            <div><dt>{t({ en: "In clinic", fr: "Au cabinet", ar: "أيام العيادة", da: "ف العيادة" })}</dt><dd>{daysText(i, p.days)}</dd></div>
            <div><dt>{t({ en: "Languages", fr: "Langues", ar: "اللغات", da: "اللغات" })}</dt><dd>{p.languages.map((l) => t(l)).join(comma)}</dd></div>
          </dl>
          <DayMarks days={p.days} />
          <h2 className="bs-h3">{t({ en: "Special interests", fr: "Domaines de prédilection", ar: "اهتمامات خاصة", da: "الاهتمامات ديالو" })}</h2>
          <ul className="bs-tags">{p.interests.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
          <h2 className="bs-h3">{dentist
            ? t({ en: `Book with ${s} for`, fr: `Réserver avec ${s} pour`, ar: `احجز مع ${s} من أجل`, da: `حجز مع ${s} باش تدير` })
            : t({ en: `Book a cleaning with ${s} for`, fr: `Réserver un détartrage avec ${s} pour`, ar: `احجز جلسة تنظيف مع ${s} من أجل`, da: `حجز تنظيف مع ${s} باش تدير` })}</h2>
          <ul className="bs-tags bs-tags-links">{p.does.map((d) => { const x = treatmentById(d)!; return <li key={d}><Link href={`${BASE}/book?treatment=${d}&person=${p.id}`}>{t(x.visit.name)}</Link></li>; })}</ul>
        </div>
        <aside className="bs-panel">
          <h2 className="bs-h3">{t({ en: "Next free times", fr: "Prochains créneaux libres", ar: "أقرب المواعيد المتاحة", da: "أقرب الأوقات الخاويين" })}</h2>
          <NextSlots personId={p.id} />
        </aside>
      </section>
    </>
  );
}
