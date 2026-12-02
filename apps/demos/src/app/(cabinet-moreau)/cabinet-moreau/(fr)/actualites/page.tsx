import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ARTICLES, BASE } from "../../data";
import { I18N } from "../../i18n";
import { NewsIndex } from "../../parts";

const TITLE = { fr: "Actualités", en: "News", ar: "المستجدات", da: "الجديد" };
export const generateMetadata = () => pageMeta(I18N, "/actualites", {
  title: { fr: "Actualités comptables et fiscales", en: "Accounting and tax news", ar: "مستجدات المحاسبة والضرائب", da: "الجديد ديال المحاسبة والضرائب" },
  description: { fr: "Facturation électronique, échéances fiscales, création d’entreprise, conservation des documents : l’actualité utile aux indépendants et aux TPE.", en: "E-invoicing, tax deadlines, starting a business, keeping records: the news that matters to freelancers and small businesses.", ar: "الفوترة الإلكترونية، والآجال الضريبية، وتأسيس المقاولات، وحفظ الوثائق: المستجدات المفيدة للمستقلين والمقاولات الصغيرة.", da: "الفاكتورة الإلكترونية، الآجال ديال الضرائب، تأسيس الشركات، الحفاظ على الوراق: الجديد اللي كينفع المستقلين والشركات الصغيرة." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t, rtl } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/actualites`, label: t(TITLE) }]} eyebrow={t({ fr: "Fiscalité · Création · Gestion", en: "Tax · Starting up · Management", ar: "الجبايات · التأسيس · التسيير", da: "الضرائب · التأسيس · التسيير" })} title={t(TITLE)} intro={t({ fr: "Ce qui change pour les indépendants et les petites entreprises, expliqué simplement par l’équipe du cabinet.", en: "What’s changing for freelancers and small businesses, explained simply by the firm’s team.", ar: "ما الذي يتغيّر بالنسبة للمستقلين والمقاولات الصغيرة، بشرح بسيط من فريق المكتب.", da: "شنو اللي كيتبدل للمستقلين والشركات الصغيرة، مشروح بالساهل من الفريق ديال المكتب." })} />
      <section className="cm-section cm-section-tight" aria-label={t({ fr: "Tous les articles", en: "All articles", ar: "كل المقالات", da: "كاع المقالات" })}>
        <NewsIndex items={ARTICLES} lead />
        <p className="cm-fine cm-idx-fine">{t({ fr: "Ces articles donnent le cadre général. Votre situation mérite une réponse à elle\u00a0:", en: "These articles give the general picture. Your situation deserves its own answer:", ar: "تقدم هذه المقالات الإطار العام. ووضعك يستحق جوابًا خاصًا به:", da: "هاد المقالات كيعطيو الإطار العام. والوضعية ديالك خاصها جواب ديالها:" })} <Link className="cm-more" href={`${BASE}/rendez-vous`}>{t({ fr: "le premier échange est offert", en: "the first conversation is free", ar: "اللقاء الأول مجاني", da: "أول لقاء فابور" })} <span aria-hidden="true">{rtl ? "←" : "→"}</span></Link></p>
      </section>
    </>
  );
}
