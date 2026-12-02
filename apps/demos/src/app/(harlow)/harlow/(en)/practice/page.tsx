import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { AREAS, BASE, SITUATIONS, lawyerById } from "../../data";
import { I18N } from "../../i18n";
import { CloseBand, Price } from "../../parts";
import { Monogram } from "../../ui";

export const generateMetadata = () => pageMeta(I18N, "/practice", {
  title: L.practice,
  description: { en: "Employment, property and leases, family, and small-business law in Boston, with fixed fees for most matters.", fr: "Droit du travail, immobilier et baux, famille et petites entreprises à Boston, avec des forfaits pour la plupart des dossiers.", ar: "قانون العمل، والعقارات والإيجار، والأسرة، والشركات الصغيرة في بوسطن، بأتعاب ثابتة لمعظم القضايا.", da: "قانون الشغل، العقار والكرا، العائلة، والمقاولات الصغيرة ف بوسطن، بأثمنة ثابتة لأغلب الملفات." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/practice`, label: t(L.practice) }]}
        eyebrow={t({ en: "Four areas, done well", fr: "Quatre domaines, bien maîtrisés", ar: "أربعة مجالات، بإتقان", da: "ربعة د المجالات، مخدومين مزيان" })}
        title={t(L.practice)}
        intro={t({ en: "We keep to four areas of law so we know them deeply. If your problem falls outside them, we say so and point you to someone who can help.", fr: "Nous nous limitons à quatre domaines du droit pour les connaître à fond. Si votre problème en sort, nous vous le disons et vous orientons vers quelqu’un qui peut vous aider.", ar: "نلتزم بأربعة مجالات قانونية لنعرفها بعمق. وإن كانت مشكلتك خارجها، قلنا لك ذلك وأرشدناك إلى من يستطيع المساعدة.", da: "كنبقاو ف ربعة د المجالات ديال القانون باش نعرفوهم مزيان. إلا كان المشكل ديالك برا منهم، كنقولوها ليك وكنوجهوك لشي حد يقدر يعاونك." })} />
      <section className="hp-section hp-areas-page">
        <nav className="hp-jump" aria-label={t(L.practice)}>
          {AREAS.map((a) => <a key={a.id} href={`#${a.id}`}><i aria-hidden="true">{a.numeral}</i>{t(a.name)}</a>)}
        </nav>
        {AREAS.map((a) => {
          const l = lawyerById(a.lead)!;
          const she = l.id !== "price";
          return (
            <section key={a.id} className="hp-arow" id={a.id} aria-labelledby={`${a.id}-h`}>
              <span className="hp-arow-num" aria-hidden="true">{a.numeral}</span>
              <div className="hp-arow-main">
                <h2 id={`${a.id}-h`}><Link href={`${BASE}/practice/${a.slug}`}>{t(a.name)}</Link></h2>
                <p>{t(a.intro)}</p>
                <ul className="hp-ticks hp-ticks-2">{a.helps.map((h) => <li key={h.en}>{t(h)}</li>)}</ul>
                <p className="hp-arow-asks"><span>{t({ en: "People ask us", fr: "On nous demande", ar: "يسألنا الناس", da: "الناس كيسولونا" })}</span>{SITUATIONS[a.id].slice(0, 3).map((s) => <Link key={s.key} href={`${BASE}/#ask-${a.id}-${s.key}`}>{t(s.label)}</Link>)}</p>
              </div>
              <aside className="hp-arow-side">
                <p className="hp-route-label">{t({ en: "Most common matters", fr: "Dossiers les plus courants", ar: "أكثر القضايا شيوعًا", da: "الملفات اللي كيجيو كثر" })}</p>
                <ul className="hp-leaders">
                  {a.common.map((n) => a.fees[n]).map((f) => <li key={f.name.en}><span>{t(f.name).replace(/\s*:.*$/, "")}</span><i aria-hidden="true" /><Price price={f.price} /></li>)}
                </ul>
                <div className="hp-lawyer-line"><Monogram l={l} size={48} /><span><Link href={`${BASE}/attorneys/${l.slug}`}>{l.name}</Link><small>{t({ en: `Leads ${a.name.en.toLowerCase()} · admitted ${l.admitted}`, fr: `Responsable : ${a.law.fr.toLowerCase()} · inscrit au barreau en ${l.admitted}`, ar: `${she ? "تقود" : "يقود"} ${a.law.ar} · ${she ? "مقيّدة" : "مقيّد"} في النقابة منذ ${l.admitted}`, da: `${she ? "مسؤولة" : "مسؤول"} على ${a.law.da} · ${she ? "مسجّلة" : "مسجّل"} ف الهيئة من ${l.admitted}` })}</small></span></div>
                <Link className="hp-btn hp-btn-ghost hp-btn-full" href={`${BASE}/practice/${a.slug}`}>{t({ en: `${a.law.en} in detail`, fr: `${a.law.fr} en détail`, ar: `${a.law.ar} بالتفصيل`, da: `${a.law.da} بالتفصيل` })}</Link>
              </aside>
            </section>
          );
        })}
      </section>
      <CloseBand />
    </>
  );
}
