import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { POSTS, readTime } from "../../content";
import { BASE, fmtDate, person } from "../../data";
import { I18N } from "../../i18n";
import { Mono } from "../../parts";

const TITLE = { en: "Blog", fr: "Blog", ar: "المدونة", da: "البلوغ" };
export const generateMetadata = () => pageMeta(I18N, "/blog", {
  title: TITLE,
  description: { en: "Notes from the Orbit team on product analytics, activation, retention and designing tools people trust.", fr: "Notes de l’équipe Orbit sur l’analyse produit, l’activation, la rétention et la conception d’outils dignes de confiance.", ar: "ملاحظات من فريق Orbit عن تحليلات المنتج والتفعيل والاحتفاظ وتصميم أدوات يثق بها الناس.", da: "ملاحظات من الفريق ديال Orbit على تحليلات المنتوج، التفعيل، الاحتفاظ وتصميم أدوات كيتيقو فيها الناس." },
});

export default async function Page() {
  const { t, lang, rtl } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/blog`, label: t(TITLE) }]} eyebrow={t(TITLE)} title={t({ en: "Notes on product analytics", fr: "Notes sur l’analyse produit", ar: "ملاحظات عن تحليلات المنتج", da: "ملاحظات على تحليلات المنتوج" })} intro={t({ en: "How we think about activation, retention and tools that explain themselves.", fr: "Notre vision de l’activation, de la rétention et des outils qui s’expliquent.", ar: "كيف نفكّر في التفعيل والاحتفاظ والأدوات التي تشرح نفسها.", da: "كيفاش كنفكرو فالتفعيل، الاحتفاظ والأدوات اللي كتشرح راسها." })} />
      <section className="ob-section ob-section-tight">
        <ul className="ob-posts">
          {POSTS.map((p, i) => {
            const a = person(p.by);
            return (
              <li key={p.slug} data-lead={i === 0 || undefined}>
                <Link className="ob-hit" href={`${BASE}/blog/${p.slug}`} aria-label={t(p.title)} />
                <p className="ob-mono">{fmtDate(p.date, undefined, lang)} · {readTime(p.mins, lang)}</p>
                <h2>{t(p.title)}</h2>
                <p className="ob-muted">{t(p.excerpt)}</p>
                <p className="ob-byline"><Mono name={a.name} size={28} />{a.name}{rtl ? "، " : ", "}{t(a.role)}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
