import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, W } from "../../data";
import { I18N } from "../../i18n";
import { ProjectFilter } from "../../ProjectFilter";

export const generateMetadata = () => pageMeta(I18N, "/projects", {
  title: W.projects,
  description: { en: "Recent Keystone kitchens, bathrooms, basements and decks across Denver, with size, timeline and budget.", fr: "Cuisines, salles de bains, sous-sols et terrasses récents de Keystone à Denver, avec surface, durée et budget.", ar: "أحدث مطابخ Keystone وحمّاماتها وأقبيتها وشرفاتها في دنفر، مع المساحة والمدة والميزانية.", da: "آخر الكوزينات، الحمّامات، الكاڤات والتيراسات ديال Keystone ف دنڤر، مع المساحة، الوقت والميزانية." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/projects`, label: t(W.projects) }]} eyebrow={t({ en: "Real sizes, real timelines, real budgets", fr: "Vraies surfaces, vrais délais, vrais budgets", ar: "مساحات حقيقية، ومدد حقيقية، وميزانيات حقيقية", da: "مساحات حقيقية، وقت حقيقي، وميزانيات حقيقية" })} title={t(W.projects)}
        intro={t({ en: "Every project below lists the size, how long we were on site and what it cost, so you can compare with your own plans.", fr: "Chaque projet ci-dessous indique la surface, la durée du chantier et son coût, pour que vous puissiez comparer avec vos propres plans.", ar: "يذكر كل مشروع أدناه المساحة، وكم بقينا في الموقع، وكم كلّف، لتقارن بخططك.", da: "كل مشروع هنا فيه المساحة، شحال بقينا ف الشانطي وشحال كلف، باش تقارن مع المشروع ديالك." })} />
      <section className="ks-section"><ProjectFilter /></section>
    </>
  );
}
