import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { BagView } from "../../BagView";

const TITLE = { en: "Your bag", fr: "Votre panier", ar: "سلتك", da: "السلة ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/bag", { title: TITLE, robots: { index: false } });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/bag`, label: t({ en: "Bag", fr: "Panier", ar: "السلة", da: "السلة" }) }]} title={t(TITLE)} />
      <BagView />
    </>
  );
}
