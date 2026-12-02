import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, COACHES, W, arrow, classById } from "../../data";
import { I18N } from "../../i18n";
import { PageTop, PosterFace, coachLoad } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/coaches", {
  title: { en: "Coaches", fr: "Coachs", ar: "المدرّبون", da: "الكوتشات" },
  description: {
    en: "The four coaches at Forge Fitness: strength, conditioning, mobility and kettlebells.",
    fr: "Les quatre coachs de Forge Fitness : force, conditionnement, mobilité et kettlebells.",
    ar: "مدرّبو Forge Fitness الأربعة: القوة، واللياقة، والمرونة، والكيتلبل.",
    da: "الكوتشات الربعة ديال Forge Fitness: القوة، اللياقة، المرونة والكيتلبل.",
  },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const a = arrow(i);
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/coaches`, label: t(W.coaches) }]} eyebrow={t({ en: "Four coaches, one standard", fr: "Quatre coachs, une seule exigence", ar: "أربعة مدرّبين، ومعيار واحد", da: "ربعة ديال الكوتشات، معيار واحد" })} title={t({ en: "COACHES", fr: "COACHS", ar: "المدرّبون", da: "الكوتشات" })} kind="coaches"
        intro={t({ en: "Every class is led by one of us, and nobody lifts unwatched. We know your name by your second visit and your squat by your third.", fr: "Chaque cours est mené par l’un de nous, et personne ne soulève sans être regardé. Nous connaissons votre prénom dès la deuxième visite et votre squat dès la troisième.", ar: "يقود كل حصة واحد منا، ولا أحد يرفع دون مراقبة. نعرف اسمك في زيارتك الثانية وقرفصاءك في الثالثة.", da: "كل حصة كيديرها واحد فينا، وحتى واحد ما كيهز بلا ما يتشاف. كنعرفو سميتك ف الزيارة التانية والسكوات ديالك ف التالتة." })}
        aside={
          <ol className="fg-roster" aria-label={t({ en: "The roster", fr: "L’équipe", ar: "الفريق", da: "الفرقة" })}>
            {COACHES.map((c, n) => (
              <li key={c.id}><a href={`#${c.slug}`}><b dir="ltr">{String(n + 1).padStart(2, "0")}</b><span>{t(c.name)}<small>{t(c.role)}</small></span><em>{coachLoad(c.id)}<small>{t({ en: "a week", fr: "par semaine", ar: "أسبوعيًا", da: "ف السيمانة" })}</small></em></a></li>
            ))}
          </ol>
        } />
      <section className="fg-coaches fg-coaches-page" aria-label={t(W.coaches)}>
        <div className="fg-coach-list">
          {COACHES.map((c, n) => (
            <article key={c.id} className="fg-coach-row" id={c.slug}>
              <Link href={`${BASE}/coaches/${c.slug}`} className="fg-poster-link" aria-label={t({ en: `${c.name.en}: profile and classes`, fr: `${c.name.fr} : profil et cours`, ar: `${c.name.ar}: الملف والحصص`, da: `${c.name.da}: البروفايل والحصص` })}><PosterFace c={c} no={String(n + 1).padStart(2, "0")} eager={n === 0} /></Link>
              <div className="fg-coach-row-text">
                <p className="fg-poster-role">{t(c.role)}</p>
                <h2><Link href={`${BASE}/coaches/${c.slug}`}>{t(c.name)}</Link></h2>
                <p className="fg-coach-bio">{t(c.bio)}</p>
                <dl className="fg-facts-dl">
                  <div><dt>{t({ en: "Fixes first", fr: "Corrige d’abord", ar: "يبدأ بتصحيح", da: "كيصلح اللول" })}</dt><dd>{t(c.fixes)}</dd></div>
                  <div><dt>{t({ en: "Signature", fr: "Spécialité", ar: "الرفعة المميزة", da: "الرفعة ديالو" })}</dt><dd>{t(c.lift)}</dd></div>
                  <div><dt>{t({ en: "Certified", fr: "Certifications", ar: "الشهادات", da: "الشواهد" })}</dt><dd dir="ltr">{c.certs.map((x) => t(x)).join(" · ")}</dd></div>
                  <div><dt>{t({ en: "Leads", fr: "Encadre", ar: "يقود", da: "كيدير" })}</dt><dd>{t({ en: `${coachLoad(c.id)} classes a week, at Forge since ${c.since}`, fr: `${coachLoad(c.id)} cours par semaine, chez Forge depuis ${c.since}`, ar: `${coachLoad(c.id)} حصة أسبوعيًا، في Forge منذ ${c.since}`, da: `${coachLoad(c.id)} حصة ف السيمانة، ف Forge من ${c.since}` })}</dd></div>
                  <div><dt>{t({ en: "Teaches", fr: "Enseigne", ar: "يدرّس", da: "كيقري" })}</dt><dd className="fg-chips">{c.teaches.map((id) => { const k = classById(id)!; return <Link key={id} href={`${BASE}/classes/${k.slug}`} data-tone={k.tone}><i aria-hidden="true" />{k.name}</Link>; })}</dd></div>
                </dl>
                <Link className="fg-link" href={`${BASE}/coaches/${c.slug}`}>{t({ en: `Classes with ${c.first.en}`, fr: `Les cours avec ${c.first.fr}`, ar: `الحصص مع ${c.first.ar}`, da: `الحصص مع ${c.first.da}` })} <span aria-hidden="true">{a}</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
