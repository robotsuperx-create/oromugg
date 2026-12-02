import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L, priceText, writeTo } from "../../../copy";
import { AREAS, BASE, INSIGHTS, areaBySlug, fmt, lawyerById } from "../../../data";
import { I18N } from "../../../i18n";
import { FeeSchedule, Portrait } from "../../../parts";
import { ReplyNote } from "../../../ReplyBy";
import { Triage } from "../../../Triage";

export const dynamicParams = false;
export function generateStaticParams() { return AREAS.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaBySlug((await params).slug);
  if (!a) return {};
  const i = await getI18n(I18N);
  const from = priceText(i, a.fees[0].price);
  return pageMeta(I18N, `/practice/${a.slug}`, {
    title: a.law,
    description: {
      en: `${a.short.en} Fixed fees from ${from}. Boston, Massachusetts.`,
      fr: `${a.short.fr} Forfaits à partir de : ${from}. Boston, Massachusetts.`,
      ar: `${a.short.ar} أتعاب ثابتة ابتداءً من: ${from}. بوسطن، ماساتشوستس.`,
      da: `${a.short.da} أثمنة ثابتة من: ${from}. بوسطن، ماساتشوستس.`,
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaBySlug((await params).slug);
  if (!a) notFound();
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const loc = lang === "en" ? "en-US" : i.locale;
  const l = lawyerById(a.lead)!;
  const guides = INSIGHTS.filter((p) => p.area === a.id);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faqs.map(([q, ans]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(ans) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/practice`, label: t(L.practice) }, { href: `${BASE}/practice/${a.slug}`, label: t(a.name) }]} eyebrow={t({ en: `Practice area ${a.numeral}`, fr: `Domaine ${a.numeral}`, ar: `مجال الممارسة ${a.numeral}`, da: `المجال ${a.numeral}` })} title={t(a.law)} intro={t(a.intro)}>
        <div className="hp-cta hp-hero-cta"><Link className="hp-btn" href={`${BASE}/start?area=${a.id}`}>{t(L.start)}</Link><a className="hp-link" href="tel:+16175550136">{t({ en: "or call", fr: "ou appelez le", ar: "أو اتصل على", da: "ولا عيط ل" })} <bdi dir="ltr">(617) 555-0136</bdi></a></div>
        <p className="hp-hero-note"><ReplyNote /></p>
      </PageHero>

      <section className="hp-ask hp-ask-area" aria-labelledby="ask-h">
        <div className="hp-ask-head">
          <p className="hp-kicker">{t(L.beforeSpend)}</p>
          <h2 id="ask-h">{t({ en: "Do you need a lawyer for this?", fr: "Avez-vous besoin d’un avocat pour cela ?", ar: "هل تحتاج إلى محامٍ لهذا الأمر؟", da: "واش محتاج محامي لهادي؟" })}</h2>
          <p>{t({ en: `Choose the line closest to your situation. The answer is the one ${l.first} would give you on the phone.`, fr: `Choisissez la ligne la plus proche de votre situation. La réponse est celle que ${l.first} vous donnerait au téléphone.`, ar: `اختر السطر الأقرب إلى وضعك. والجواب هو ما كان ${l.first} سيقوله لك على الهاتف.`, da: `ختار السطر اللي قريب للحالة ديالك. والجواب هو اللي كان غادي يعطيك ${l.first} ف التيليفون.` })}</p>
        </div>
        <Triage only={a.id} />
      </section>

      <section className="hp-section hp-area-detail">
        <div className="hp-area-main">
          <h2>{t({ en: "What we help with", fr: "Ce sur quoi nous vous aidons", ar: "ما نساعد فيه", da: "فاش كنعاونو" })}</h2>
          <ul className="hp-ticks hp-ticks-2">{a.helps.map((h) => <li key={h.en}>{t(h)}</li>)}</ul>
          <h2>{t({ en: "What it costs", fr: "Ce que cela coûte", ar: "التكلفة", da: "شحال كيكلف" })}</h2>
          <FeeSchedule ids={[a.id]} links={false} />
          <p className="hp-muted hp-small">{t(L.courtFees)} <Link className="hp-link" href={`${BASE}/fees`}>{t({ en: "The full schedule of fees →", fr: "Le barème complet des honoraires →", ar: "جدول الأتعاب الكامل ←", da: "جدول الأتعاب كامل ←" })}</Link></p>
          <h2>{t({ en: "How it works", fr: "Comment cela se passe", ar: "كيف يسير الأمر", da: "كيفاش كتمشي" })}</h2>
          <ol className="hp-flow">{a.steps.map(([h, p], n) => <li key={h.en}><span>{String(n + 1).padStart(2, "0")}</span><div><h3>{t(h)}</h3><p>{t(p)}</p></div></li>)}</ol>
          <h2>{t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" })}</h2>
          <div className="hp-faq">{a.faqs.map(([q, ans]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(ans)}</p></details>)}</div>
        </div>
        <aside className="hp-area-side">
          <div className="hp-panel hp-panel-lawyer">
            <p className="hp-route-label">{t(L.yourLawyer)}</p>
            <div className="hp-lawyer-card">
              <Link href={`${BASE}/attorneys/${l.slug}`} aria-label={t({ en: `${l.name}, profile`, fr: `${l.name}, profil`, ar: `${l.name}، الملف الشخصي`, da: `${l.name}، البروفايل` })}><Portrait l={l} /></Link>
              <div>
                <Link className="hp-lawyer-name" href={`${BASE}/attorneys/${l.slug}`}>{l.name}</Link>
                <small>{t(l.role)}<br />{t({ en: `Admitted ${l.admitted}`, fr: `Inscription au barreau : ${l.admitted}`, ar: `القيد في النقابة: ${l.admitted}`, da: `التسجيل ف الهيئة: ${l.admitted}` })}</small>
              </div>
            </div>
            <p className="hp-lawyer-voice">{t(l.voice)}</p>
            <Link className="hp-link" href={`${BASE}/start?to=${l.id}&area=${a.id}`}>{t(writeTo(l.first))}</Link>
          </div>
          <div className="hp-panel">
            <p className="hp-route-label">{t({ en: "Before you get in touch, gather", fr: "Avant de nous contacter, rassemblez", ar: "قبل أن تتواصل معنا، اجمع", da: "قبل ما تتواصل معانا، جمع" })}</p>
            <ul className="hp-ticks">{a.gather.map((g) => <li key={g.en}>{t(g)}</li>)}</ul>
          </div>
          {guides.length > 0 && (
            <div className="hp-panel">
              <p className="hp-route-label">{t({ en: "Read first", fr: "À lire d’abord", ar: "اقرأ أولًا", da: "قرا هادي اللولة" })}</p>
              {guides.map((g) => <Link key={g.slug} className="hp-guide" href={`${BASE}/insights/${g.slug}`}>{t(g.title)}<small>{fmt(g.date, { month: "long", year: "numeric" }, loc)} · {g.mins} {t(L.minRead)}</small></Link>)}
            </div>
          )}
        </aside>
      </section>
    </>
  );
}
