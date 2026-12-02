import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, KINDS, PAPERWORK, PHOTOS, PHOTO_META, PROJECTS, STREET, TOWNS_TEXT, W, arrow, img, shortArea } from "../../data";
import { AreaMap } from "../../AreaMap";
import { I18N } from "../../i18n";
import { ZipCheck } from "../../ZipCheck";

export const generateMetadata = () => pageMeta(I18N, "/about", {
  title: W.about,
  description: { en: "Keystone Renovations: a Denver general contractor for kitchens, bathrooms, basements and decks since 2012.", fr: "Keystone Renovations : entrepreneur général à Denver pour cuisines, salles de bains, sous-sols et terrasses depuis 2012.", ar: "Keystone Renovations: مقاول عام في دنفر للمطابخ والحمّامات والأقبية والشرفات الخشبية منذ 2012.", da: "Keystone Renovations: مقاول عام ف دنڤر ديال الكوزينات، الحمّامات، الكاڤات والتيراسات من 2012." },
});

const TEAM: [Tx, Tx][] = [
  [{ en: "Estimating", fr: "Estimation", ar: "التقدير", da: "التقدير" }, { en: "Two estimators who measure every job themselves and write every quote line by line.", fr: "Deux estimateurs qui mesurent eux-mêmes chaque chantier et rédigent chaque devis ligne par ligne.", ar: "مقدّران يقيسان كل عمل بنفسيهما ويكتبان كل عرض سعر بندًا بندًا.", da: "جوج مقدرين كيقيسو كل خدمة براسهم وكيكتبو كل دوفي سطر بسطر." }],
  [{ en: "Project management", fr: "Gestion de projet", ar: "إدارة المشاريع", da: "تسيير المشاريع" }, { en: "One project manager per job, from the first day of demolition to the final walkthrough.", fr: "Un chef de projet par chantier, du premier jour de démolition à la réception finale.", ar: "مدير مشروع واحد لكل عمل، من أول يوم هدم حتى جولة الاستلام النهائية.", da: "مسؤول واحد على كل خدمة، من أول نهار ديال الهدان حتى للتسليم الأخير." }],
  [{ en: "Our crews", fr: "Nos équipes", ar: "فرقنا", da: "الفرقات ديالنا" }, { en: "Carpenters, tilers and finishers on our payroll, plus licensed electricians and plumbers we've worked with for years.", fr: "Menuisiers, carreleurs et finisseurs salariés, plus des électriciens et plombiers agréés avec qui nous travaillons depuis des années.", ar: "نجّارون ومبلّطون وعمّال تشطيب على رواتبنا، إضافة إلى كهربائيين وسبّاكين مرخّصين نعمل معهم منذ سنوات.", da: "نجارة، زلايجية وصحاب الفينيسيون خدامين عندنا، زايد ضوّاية وپلومبية مرخّصين خدمنا معاهم سنين." }],
  [{ en: "Design", fr: "Conception", ar: "التصميم", da: "التصميم" }, { en: "A designer for layouts, 3D views and the showroom day where you choose finishes.", fr: "Un designer pour les plans, les vues 3D et la journée en showroom où vous choisissez les finitions.", ar: "مصمّم للمخططات والمشاهد ثلاثية الأبعاد ويوم صالة العرض الذي تختار فيه التشطيبات.", da: "مصمم ديال البلانات، الـ3D والنهار ديال الشوروم فين كتختار الفينيسيون." }],
];

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const a = arrow(i);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/about`, label: t(W.about) }]} eyebrow={t({ en: "Denver, since 2012", fr: "Denver, depuis 2012", ar: "دنفر، منذ 2012", da: "دنڤر، من 2012" })} title={t({ en: "Builders who write things down", fr: "Des bâtisseurs qui mettent tout par écrit", ar: "بنّاؤون يكتبون كل شيء", da: "بنايين كيكتبو كلشي" })}
        intro={t({ en: "Keystone started with one truck and a promise that the price on the quote would be the price you paid. That's still the promise.", fr: "Keystone a commencé avec un camion et une promesse : le prix du devis serait le prix payé. C’est toujours la promesse.", ar: "بدأت Keystone بشاحنة واحدة ووعد بأن يكون السعر في عرض السعر هو ما تدفعه. وما زال هذا هو الوعد.", da: "Keystone بدات بكاميو واحد ووعد بلي الثمن اللي ف الدوفي هو اللي غادي تخلص. وباقي هو الوعد." })} />
      <section className="ks-section ks-about">
        {PHOTOS.crew
          ? <img src={img("crew")} alt={t(PHOTO_META.crew.alt)} width={PHOTO_META.crew.w} height={PHOTO_META.crew.h} />
          : <img src={img("basement")} alt={t(PHOTO_META.basement.alt)} width={PHOTO_META.basement.w} height={PHOTO_META.basement.h} />}
        <div>
          <h2 className="ks-h3">{t({ en: "Who does the work", fr: "Qui fait le travail", ar: "من ينفّذ العمل", da: "شكون كيدير الخدمة" })}</h2>
          <dl className="ks-team">{TEAM.map(([h, p]) => <div key={h.en}><dt>{t(h)}</dt><dd>{t(p)}</dd></div>)}</dl>
          <div className="ks-cta"><Link className="ks-btn" href={`${BASE}/estimate`}>{t(W.getEstimate)}</Link><Link className="ks-link" href={`${BASE}/projects`}>{t({ en: "See our projects", fr: "Voir nos réalisations", ar: "شاهد مشاريعنا", da: "شوف المشاريع ديالنا" })} {a}</Link></div>
        </div>
      </section>
      <section className="ks-band" aria-labelledby="ks-paper-h">
        <div className="ks-band-in">
          <header className="ks-head">
            <p className="ks-mono ks-head-tag"><span className="ks-bubble" aria-hidden="true">A</span>{t({ en: "Paperwork", fr: "Documents", ar: "الأوراق", da: "الوراق" })}</p>
            <h2 className="ks-h2" id="ks-paper-h">{t({ en: "Licensed, insured, and written down.", fr: "Agréés, assurés, et tout par écrit.", ar: "مرخّصون، ومؤمَّنون، وكل شيء مكتوب.", da: "مرخّصين، عندنا التأمين، وكلشي مكتوب." })}</h2>
          </header>
          <div className="ks-crew-grid">
            <dl className="ks-ledger">
              {PAPERWORK.map(([term, fact, note]) => <div key={term.en}><dt className="ks-mono">{t(term)}</dt><dd><b>{t(fact)}</b><span>{t(note)}</span></dd></div>)}
            </dl>
            <figure className="ks-area">
              <div className="ks-area-sheet">
                <AreaMap />
                <ol className="ks-area-key ks-mono">
                  {PROJECTS.map((p, n) => <li key={p.slug}><b>{n + 1}</b><Link href={`${BASE}/projects/${p.slug}`}>{shortArea(i, p)} · {i.lang === "en" ? p.kind : t(KINDS[p.kind].name)}</Link></li>)}
                </ol>
              </div>
              <figcaption>
                <p>{t({
                  en: <><strong>Where we work.</strong> {t(TOWNS_TEXT)}, from the yard at {STREET}.</>,
                  fr: <><strong>Où nous intervenons.</strong> {t(TOWNS_TEXT)}, depuis notre dépôt au {STREET}.</>,
                  ar: <><strong>أين نعمل.</strong> {t(TOWNS_TEXT)}، انطلاقًا من مستودعنا في <bdi dir="ltr">{STREET}</bdi>.</>,
                  da: <><strong>فين كنخدمو.</strong> {t(TOWNS_TEXT)}، من الدپو ديالنا ف <bdi dir="ltr">{STREET}</bdi>.</>,
                })}</p>
                <ZipCheck />
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
