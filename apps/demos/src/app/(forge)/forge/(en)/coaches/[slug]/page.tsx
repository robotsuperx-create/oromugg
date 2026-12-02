import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { notFound } from "next/navigation";
import { BASE, COACHES, W, classById, coachBySlug } from "../../../data";
import { I18N } from "../../../i18n";
import { PageTop, PosterFace, coachLoad } from "../../../parts";
import { Upcoming } from "../../../Upcoming";

export const dynamicParams = false;
export function generateStaticParams() { return COACHES.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = coachBySlug(slug);
  return c ? pageMeta(I18N, `/coaches/${slug}`, { title: c.name, description: c.bio }) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = coachBySlug(slug);
  if (!c) notFound();
  const i = await getI18n(I18N);
  const { t } = i;
  const first = t(c.first);
  const at = COACHES.indexOf(c);
  const others = COACHES.filter((x) => x.id !== c.id);
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/coaches`, label: t(W.coaches) }, { href: `${BASE}/coaches/${c.slug}`, label: t(c.name) }]} eyebrow={t(c.role)} title={t(c.name).toUpperCase()} intro={t(c.bio)} kind="coach"
        aside={<PosterFace c={c} no={String(at + 1).padStart(2, "0")} eager bare />} />
      <section className="fg-section fg-section-tight fg-coach-sheet" aria-labelledby="h-first">
        <div className="fg-coach-first">
          <h2 id="h-first" className="fg-k">{t({ en: `In your first month, ${first} fixes`, fr: `Le premier mois, ${first} corrige`, ar: `ما يُصحَّح مع ${first} في شهرك الأول`, da: `اللي كيتصلح مع ${first} ف الشهر اللول` })}</h2>
          <p className="fg-quote">{t(c.fixes)}</p>
        </div>
        <dl className="fg-facts-dl fg-coach-facts">
          <div><dt>{t({ en: "At Forge", fr: "Chez Forge", ar: "في Forge", da: "ف Forge" })}</dt><dd>{t({ en: `Since ${c.since}`, fr: `Depuis ${c.since}`, ar: `منذ ${c.since}`, da: `من ${c.since}` })}</dd></div>
          <div><dt>{t({ en: "Signature", fr: "Spécialité", ar: "الرفعة المميزة", da: "الرفعة ديالو" })}</dt><dd className="fg-coach-lift">{t(c.lift)}</dd></div>
          <div><dt>{t({ en: "Certified", fr: "Certifications", ar: "الشهادات", da: "الشواهد" })}</dt><dd dir="ltr">{c.certs.map((x) => t(x)).join(" · ")}</dd></div>
          <div><dt>{t({ en: "Leads", fr: "Encadre", ar: "يقود", da: "كيدير" })}</dt><dd>{t({ en: `${coachLoad(c.id)} classes in a normal week`, fr: `${coachLoad(c.id)} cours dans une semaine normale`, ar: `${coachLoad(c.id)} حصة في الأسبوع العادي`, da: `${coachLoad(c.id)} حصة ف السيمانة العادية` })}</dd></div>
          <div><dt>{t({ en: "Teaches", fr: "Enseigne", ar: "يدرّس", da: "كيقري" })}</dt><dd className="fg-chips">{c.teaches.map((id) => { const k = classById(id)!; return <Link key={id} href={`${BASE}/classes/${k.slug}`} data-tone={k.tone}><i aria-hidden="true" />{k.name}</Link>; })}</dd></div>
        </dl>
      </section>
      <section className="fg-section fg-section-tight" aria-labelledby="h-with">
        <h2 id="h-with" className="fg-h2">{t({ en: `Classes with ${first}, this week`, fr: `Les cours avec ${first} cette semaine`, ar: `الحصص مع ${first} هذا الأسبوع`, da: `الحصص مع ${first} هاد السيمانة` })}</h2>
        <Upcoming coachId={c.id} limit={9} />
      </section>
      <nav className="fg-section fg-others" aria-label={t({ en: "The other coaches", fr: "Les autres coachs", ar: "المدرّبون الآخرون", da: "الكوتشات الآخرين" })}>
        <p className="fg-k">{t({ en: "The other coaches", fr: "Les autres coachs", ar: "المدرّبون الآخرون", da: "الكوتشات الآخرين" })}</p>
        <ul>
          {others.map((x) => (
            <li key={x.id}>
              <Link href={`${BASE}/coaches/${x.slug}`} className="fg-poster-link" aria-label={`${t(x.name)}${i.lang === "en" || i.lang === "fr" ? ", " : "، "}${t(x.role).replace(" · ", i.lang === "en" || i.lang === "fr" ? ", " : "، ")}`}><PosterFace c={x} no={String(COACHES.indexOf(x) + 1).padStart(2, "0")} /></Link>
              <p className="fg-poster-role">{t(x.role)}</p>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
