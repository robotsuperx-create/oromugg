import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, KINDS, KIND_LIST, PROJECTS, ROOM_PLAIN, ROOM_WORD, W, aboutWeeks, arrow, estimate, kindBySlug, money, sqft, typical, usd, weeks } from "../../../data";
import { I18N } from "../../../i18n";
import { CaseRow, Head } from "../../../parts";
import { RoomGlyph } from "../../../Plans";
import { Estimator } from "../../../ui";

export const dynamicParams = false;
export function generateStaticParams() { return KIND_LIST.map((k) => ({ slug: KINDS[k].slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = kindBySlug(slug);
  if (!k) return {};
  const i = await getI18n(I18N);
  const p = KINDS[k];
  const from = usd(i, p.base).replace(/[⁦-⁩]/g, "");
  return pageMeta(I18N, `/services/${slug}`, {
    title: { en: `${p.name.en} in Denver`, fr: `${p.name.fr} à Denver`, ar: `${p.name.ar} في دنفر`, da: `${p.name.da ?? p.name.ar} ف دنڤر` },
    description: {
      en: `${p.short.en} From $${p.base} per square foot, about ${p.weeks} weeks on site.`,
      fr: `${p.short.fr} Dès ${from} le pied carré, environ ${p.weeks} semaines de chantier.`,
      ar: `${p.short.ar} ابتداءً من ${from} للقدم المربع، ونحو ${p.weeks} أسابيع في الموقع.`,
      da: `${p.short.da ?? p.short.ar} من ${from} للقدم المربع، وتقريبا ${p.weeks} سيمانات ف الشانطي.`,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = kindBySlug(slug);
  if (!k) notFound();
  const i = await getI18n(I18N);
  const { t } = i;
  const p = KINDS[k];
  const work = PROJECTS.filter((x) => x.kind === k);
  const room = t(ROOM_PLAIN[k]);
  const yours = t(ROOM_WORD[k]);
  const a = arrow(i);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: i.locale, mainEntity: p.faqs.map(([q, ans]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(ans) } })) };
  const tag = t({ en: `From ${usd(i, p.base)} per sq ft · ${aboutWeeks(i, p.weeks)}`, fr: `Dès ${usd(i, p.base)} le pi² · ${aboutWeeks(i, p.weeks)}`, ar: `ابتداءً من ${usd(i, p.base)} للقدم المربع · ${aboutWeeks(i, p.weeks)}`, da: `من ${usd(i, p.base)} للقدم المربع · ${aboutWeeks(i, p.weeks)}` });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/services`, label: t(W.services) }, { href: `${BASE}/services/${p.slug}`, label: t(p.name) }]} eyebrow={tag} title={t(p.name)} intro={t(p.intro)} />
      <section className="ks-proof ks-proof-svc" aria-label={t({ en: `${t(p.name)} at a glance`, fr: `${t(p.name)} en bref`, ar: `${t(p.name)} في لمحة`, da: `${t(p.name)} ف لمحة` })}>
        <dl>
          <div><dt className="ks-mono">{t({ en: "From", fr: "Dès", ar: "ابتداءً من", da: "من" })}</dt><dd>{usd(i, p.base)}</dd><p>{t({ en: "Per square foot at Standard finish, everything on the list below included.", fr: "Le pied carré en finition Standard, tout ce qui figure ci-dessous compris.", ar: "للقدم المربع بالتشطيب العادي، مع كل ما في القائمة أدناه.", da: "للقدم المربع بالفينيسيون ستاندار، وكلشي اللي ف اللائحة التحت داخل." })}</p></div>
          <div><dt className="ks-mono">{t({ en: "Typical job", fr: "Chantier type", ar: "عمل معتاد", da: "خدمة عادية" })}</dt><dd>{money(i, estimate(k, typical(k), "pre", []).mid)}</dd><p>{t({ en: `${sqft(i, typical(k))} at Premium finish, before any upgrades.`, fr: `${sqft(i, typical(k))} en finition Premium, avant toute option.`, ar: `${sqft(i, typical(k))} بتشطيب ممتاز، قبل أي إضافات.`, da: `${sqft(i, typical(k))} بفينيسيون پريميوم، قبل أي زيادة.` })}</p></div>
          <div><dt className="ks-mono">{t(W.onSite)}</dt><dd>{weeks(i, p.weeks)}</dd><p>{t({ en: "From the first day of work to the signed walkthrough.", fr: "Du premier jour de travaux à la réception signée.", ar: "من أول يوم عمل حتى التوقيع على جولة الاستلام.", da: "من أول نهار ديال الخدمة حتى للتسليم المسيني." })}</p></div>
          <div className="ks-proof-glyph"><dt className="ks-mono">{t({ en: "Drawn first", fr: "Dessiné d’abord", ar: "يُرسم أولًا", da: "كيترسم هو اللول" })}</dt><dd><RoomGlyph kind={k} /></dd><p>{t({ en: "A measured plan and 3D layout before anything is ordered.", fr: "Un plan coté et une vue 3D avant toute commande.", ar: "مخطط بالمقاسات وتصميم ثلاثي الأبعاد قبل طلب أي شيء.", da: "بلان بالقياسات و3D قبل ما يتطلب والو." })}</p></div>
        </dl>
      </section>
      <section className="ks-section ks-svc-detail">
        <div>
          <h2 className="ks-h3">{t({ en: "What's included", fr: "Ce qui est compris", ar: "ما هو مشمول", da: "شنو داخل" })}</h2>
          <ul className="ks-ticks">{p.includes.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
        </div>
        <div>
          <h2 className="ks-h3">{t({ en: "Permits", fr: "Permis", ar: "التصاريح", da: "الرخص" })}</h2>
          <p className="ks-muted">{t(p.permits)}</p>
          <h2 className="ks-h3">{t({ en: "Popular upgrades", fr: "Options appréciées", ar: "إضافات شائعة", da: "الزيادات اللي كيطلبو الناس" })}</h2>
          <ul className="ks-ticks">{p.extras.map(([id, label, cost]) => <li key={id}>{t(label)} <span className="ks-mono">{t({ en: `from ${usd(i, cost)}`, fr: `dès ${usd(i, cost)}`, ar: `ابتداءً من ${usd(i, cost)}`, da: `من ${usd(i, cost)}` })}</span></li>)}</ul>
        </div>
      </section>
      <section className="ks-section ks-est-sec" aria-labelledby="ks-svc-est-h">
        <Head n="01" label={t(W.estimate)} id="ks-svc-est-h" title={t({ en: `Price your ${room}.`, fr: `Chiffrez votre ${room}.`, ar: `قدّر تكلفة ${yours}.`, da: `حسب الثمن ديال ${yours}.` })}>
          <p>{t({ en: `The same rates our estimators use, starting from a typical ${room} of ${typical(k)} sq ft. Change the size, the finish or the upgrades and every figure follows.`, fr: `Les mêmes tarifs que nos estimateurs, à partir de la surface type (${sqft(i, typical(k))}). Changez la surface, la finition ou les options et chaque chiffre suit.`, ar: `الأسعار نفسها التي يستخدمها مقدّرونا، انطلاقًا من المساحة المعتادة (${sqft(i, typical(k))}). غيّر المساحة أو التشطيب أو الإضافات فيتبعها كل رقم.`, da: `نفس الأثمنة اللي كيخدمو بيها المقدرين ديالنا، من المساحة العادية (${sqft(i, typical(k))}). بدّل المساحة، الفينيسيون ولا الزيادات وكل رقم كيتبع.` })}</p>
        </Head>
        <Estimator initialKind={k} embedded />
      </section>
      {work.length > 0 && (
        <section className="ks-section ks-rows-sec" aria-labelledby="ks-svc-work-h">
          <Head n="02" label={t({ en: `Finished ${room} jobs`, fr: `Chantiers terminés : ${room}`, ar: `أعمال منجزة: ${room}`, da: `خدمات ساليين: ${room}` })} id="ks-svc-work-h" title={t({ en: "What was quoted, and what it cost.", fr: "Ce qui était au devis, et ce que cela a coûté.", ar: "ما كان في عرض السعر، وما كلّفه فعلًا.", da: "شنو كان ف الدوفي، وشحال كلف بصح." })}>
            <p>{t(W.bandKey)}</p>
            <Link className="ks-link" href={`${BASE}/projects`}>{t(W.allProjects)} {a}</Link>
          </Head>
          <ol className="ks-rows-list">{work.map((x) => <CaseRow key={x.slug} p={x} n={PROJECTS.indexOf(x) + 1} />)}</ol>
        </section>
      )}
      <section className="ks-section ks-faq" aria-labelledby="ks-svc-faq-h">
        <Head n={work.length > 0 ? "03" : "02"} label={t(W.questions)} id="ks-svc-faq-h" title={t({ en: `Asked at every ${room} site visit.`, fr: `Posées à chaque visite (${room}).`, ar: "أسئلة نسمعها في كل زيارة ميدانية.", da: "أسئلة كنسمعوها ف كل زيارة." })} />
        {p.faqs.map(([q, ans]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(ans)}</p></details>)}
        <p className="ks-muted">{t({ en: "More questions?", fr: "D’autres questions ?", ar: "أسئلة أخرى؟", da: "أسئلة أخرى؟" })} <Link className="ks-link" href={`${BASE}/contact`}>{t({ en: "Ask us", fr: "Posez-les-nous", ar: "اسألنا", da: "سولنا" })} {a}</Link></p>
      </section>
    </>
  );
}
