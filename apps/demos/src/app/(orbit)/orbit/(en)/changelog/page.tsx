import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CHANGELOG, TAG_LABEL, fmtDate } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Changelog", fr: "Nouveautés", ar: "سجل التغييرات", da: "الجديد" };
export const generateMetadata = () => pageMeta(I18N, "/changelog", {
  title: TITLE,
  description: { en: "New features, improvements and fixes in Orbit, newest first.", fr: "Nouvelles fonctionnalités, améliorations et corrections d’Orbit, des plus récentes aux plus anciennes.", ar: "الميزات الجديدة والتحسينات والإصلاحات في Orbit، الأحدث أولًا.", da: "الميزات الجداد، التحسينات والتصليحات ف Orbit، الجديد هو اللول." },
});

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/changelog`, label: t(TITLE) }]} eyebrow={t(TITLE)} title={t({ en: "What’s new in Orbit", fr: "Quoi de neuf dans Orbit", ar: "ما الجديد في Orbit", da: "شنو الجديد ف Orbit" })} intro={t({ en: "We ship every week. Here are the changes worth knowing about, newest first.", fr: "Nous livrons chaque semaine. Voici les changements à connaître, des plus récents aux plus anciens.", ar: "نُطلق تحديثات كل أسبوع. إليك التغييرات التي تستحق المعرفة، الأحدث أولًا.", da: "كنخرجو الجديد كل سيمانة. ها التبديلات اللي تستاهل تعرفها، الجديد هو اللول." })}>
        <p className="ob-mt-s"><a className="ob-link" href={`${BASE}/changelog/rss.xml`}>{t({ en: "Subscribe with RSS", fr: "S’abonner par RSS", ar: "اشترك عبر RSS", da: "تابع ب RSS" })}</a></p>
      </PageHero>
      <section className="ob-section ob-section-tight">
        <ol className="ob-log">
          {CHANGELOG.map((c) => (
            <li key={c.slug} id={c.slug}>
              <div className="ob-log-meta"><time dateTime={c.date}>{fmtDate(c.date, undefined, lang)}</time><span className="ob-tag" data-tag={c.tag}>{t(TAG_LABEL[c.tag])}</span></div>
              <div className="ob-log-body">
                <h2><a href={`#${c.slug}`}>{t(c.title)}</a></h2>
                <p>{t(c.body)}</p>
                {c.list && <ul>{c.list.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
