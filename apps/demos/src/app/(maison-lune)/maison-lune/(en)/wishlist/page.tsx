import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Wishlist } from "../../Orders";

const TITLE = { en: "Wishlist", fr: "Favoris", ar: "المفضلة", da: "المفضلة" };
export const generateMetadata = () => pageMeta(I18N, "/wishlist", { title: TITLE, robots: { index: false } });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/wishlist`, label: t(TITLE) }]} title={t(TITLE)} eyebrow={t({ en: "Saved", fr: "Enregistrés", ar: "المحفوظات", da: "المحفوظين" })} intro={t({ en: "Pieces you saved. They stay here for today.", fr: "Les pièces que vous avez gardées. Elles restent ici pour la journée.", ar: "القطع التي حفظتها. تبقى هنا طوال اليوم.", da: "الحوايج اللي حفظتي. كيبقاو هنا اليوم كامل." })} />
      <Wishlist />
    </>
  );
}
