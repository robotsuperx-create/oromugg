import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { AREAS, BASE, INSIGHTS, fmt, lawyerById } from "../../data";
import { I18N } from "../../i18n";
import { CloseBand } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/insights", {
  title: L.insights,
  description: { en: "Plain-English guides to Massachusetts employment, housing, family and business law from the lawyers at Harlow & Price.", fr: "Des guides en langage clair sur le droit du travail, du logement, de la famille et des entreprises au Massachusetts, par les avocats de Harlow & Price.", ar: "أدلة بلغة واضحة عن قوانين العمل والسكن والأسرة والشركات في ماساتشوستس، يكتبها محامو Harlow & Price.", da: "أدلة بكلام واضح على قوانين الشغل، السكن، العائلة والمقاولات ف ماساتشوستس، كيكتبوهم المحامين ديال Harlow & Price." },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const loc = lang === "en" ? "en-US" : i.locale;
  const mins = (n: number) => `${n} ${t(L.minRead)}`;
  const [lead, ...rest] = INSIGHTS;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/insights`, label: t(L.insights) }]}
        eyebrow={t({ en: "Plain English, no jargon", fr: "En langage clair, sans jargon", ar: "بلغة واضحة، بلا مصطلحات معقدة", da: "بكلام واضح، بلا تعقيد" })}
        title={t({ en: "Guides", fr: "Guides", ar: "أدلة", da: "الأدلة" })}
        intro={t({ en: "Short answers to the questions we are asked most, written by the lawyer who answers them. General information about Massachusetts law, not advice on your situation.", fr: "De courtes réponses aux questions qu’on nous pose le plus, écrites par l’avocat qui y répond. Information générale sur le droit du Massachusetts, et non un conseil sur votre situation.", ar: "أجوبة قصيرة عن أكثر الأسئلة التي تُطرح علينا، يكتبها المحامي الذي يجيب عنها. معلومات عامة عن قانون ماساتشوستس، وليست استشارة بشأن وضعك.", da: "أجوبة قصيرة على الأسئلة اللي كيسولونا عليها كثر، كيكتبهم المحامي اللي كيجاوب عليها. معلومات عامة على قانون ماساتشوستس، ماشي استشارة على الحالة ديالك." })} />
      <section className="hp-section hp-read hp-read-page">
        <div className="hp-read-grid">
          <div className="hp-read-lead">
            <p className="hp-read-meta"><span>{t(AREAS.find((a) => a.id === lead.area)!.name)}</span><time dateTime={lead.date}>{fmt(lead.date, { month: "long", day: "numeric", year: "numeric" }, loc)}</time><span>{mins(lead.mins)}</span></p>
            <h2><Link href={`${BASE}/insights/${lead.slug}`}>{t(lead.title)}</Link></h2>
            <p className="hp-read-dek">{t(lead.dek)}</p>
            <p className="hp-read-excerpt">{t(lead.body[0][1])}</p>
            <p className="hp-read-by">{t({ en: "By", fr: "Par", ar: "بقلم", da: "كتبها" })} {lawyerById(lead.by)?.name} <Link className="hp-link" href={`${BASE}/insights/${lead.slug}`}>{t(L.readGuide)}</Link></p>
          </div>
          <ol className="hp-read-list">
            {rest.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.date}><b>{fmt(p.date, { day: "numeric" }, loc)}</b>{fmt(p.date, { month: "short", year: "numeric" }, loc)}</time>
                <div>
                  <p className="hp-read-meta"><span>{t(AREAS.find((a) => a.id === p.area)!.name)}</span><span>{mins(p.mins)}</span><span>{lawyerById(p.by)?.short}</span></p>
                  <h2><Link href={`${BASE}/insights/${p.slug}`}>{t(p.title)}</Link></h2>
                  <p>{t(p.dek)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CloseBand />
    </>
  );
}
