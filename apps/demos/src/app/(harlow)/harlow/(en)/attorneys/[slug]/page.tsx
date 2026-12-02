import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L, admittedIn, extLine, rateLine, writeTo } from "../../../copy";
import { AREAS, BASE, INSIGHTS, LAWYERS, PHONE, fmt, lawyerBySlug } from "../../../data";
import { I18N } from "../../../i18n";
import { FeeSchedule, Portrait } from "../../../parts";
import { ReplyNote } from "../../../ReplyBy";

export const dynamicParams = false;
export function generateStaticParams() { return LAWYERS.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const l = lawyerBySlug((await params).slug);
  if (!l) return {};
  return pageMeta(I18N, `/attorneys/${l.slug}`, { title: { en: `${l.name}, ${l.role.en}`, fr: `${l.name}, ${l.role.fr}`, ar: `${l.name}، ${l.role.ar}`, da: `${l.name}، ${l.role.da ?? l.role.ar}` }, description: l.bio });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const l = lawyerBySlug((await params).slug);
  if (!l) notFound();
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const loc = lang === "en" ? "en-US" : i.locale;
  const areas = AREAS.filter((a) => l.areas.includes(a.id));
  const writing = INSIGHTS.filter((p) => p.by === l.id);
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: l.name, jobTitle: t(l.role), worksFor: { "@type": "LegalService", name: "Harlow & Price LLP" }, knowsLanguage: l.languages.map((x) => x.en) };
  const and = t({ en: " and ", fr: " et ", ar: " و", da: " و" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/attorneys`, label: t(L.attorneys) }, { href: `${BASE}/attorneys/${l.slug}`, label: l.name }]} eyebrow={`${t(l.role)} · ${areas.map((a) => t(a.name)).join(and)}`} title={l.name} />
      <section className="hp-section hp-profile">
        <aside className="hp-profile-side">
          <Portrait l={l} eager />
          <dl className="hp-mini">
            <div><dt>{t(L.admitted)}</dt><dd>{t(admittedIn(l.admitted))}</dd></div>
            <div><dt>{t(L.practiceLbl)}</dt><dd>{areas.map((a) => <Link key={a.id} href={`${BASE}/practice/${a.slug}`}>{t(a.name)}</Link>)}</dd></div>
            <div><dt>{t(L.speaks)}</dt><dd>{l.languages.map((x) => t(x)).join(t({ en: ", ", fr: ", ", ar: "، ", da: "، " }))}</dd></div>
            <div><dt>{t(L.hourly)}</dt><dd>{rateLine(i, l.rate)}</dd></div>
            <div><dt>{t({ en: "Direct line", fr: "Ligne directe", ar: "الخط المباشر", da: "الخط المباشر" })}</dt><dd><a href="tel:+16175550136">{t(extLine(PHONE, l.ext))}</a></dd></div>
          </dl>
          <Link className="hp-btn hp-btn-full" href={`${BASE}/start?to=${l.id}&area=${areas[0].id}`}>{t(writeTo(l.first, false))}</Link>
          <p className="hp-muted hp-small"><ReplyNote /></p>
        </aside>
        <div className="hp-profile-main">
          <blockquote className="hp-profile-voice"><p>{t(l.voice)}</p></blockquote>
          <p className="hp-lead">{t(l.bio)}</p>
          <div className="hp-profile-cols">
            <div><h2>{t(L.focus)}</h2><ul className="hp-ticks">{l.focus.map((f) => <li key={f.en}>{t(f)}</li>)}</ul></div>
            <div><h2>{t({ en: "Typical matters", fr: "Dossiers types", ar: "قضايا نموذجية", da: "ملفات بحال هادو" })}</h2><ul className="hp-ticks">{l.typical.map((f) => <li key={f.en}>{t(f)}</li>)}</ul></div>
          </div>
          <h2>{t({ en: `What ${l.first}'s work costs`, fr: `Ce que coûte le travail de ${l.first}`, ar: `كم تكلّف خدمات ${l.first}`, da: `شحال كتكلف الخدمة ديال ${l.first}` })}</h2>
          <FeeSchedule ids={areas.map((a) => a.id)} />
          {writing.length > 0 && (
            <>
              <h2>{t({ en: `Guides by ${l.first}`, fr: `Guides de ${l.first}`, ar: `أدلة بقلم ${l.first}`, da: `أدلة كتبهم ${l.first}` })}</h2>
              <div className="hp-profile-writing">{writing.map((w) => <Link key={w.slug} className="hp-guide" href={`${BASE}/insights/${w.slug}`}>{t(w.title)}<small>{fmt(w.date, { month: "long", year: "numeric" }, loc)} · {w.mins} {t(L.minRead)}</small></Link>)}</div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
