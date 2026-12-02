import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { CartView } from "../../CartView";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Cart", fr: "Panier", ar: "السلة", da: "الپانيي" };
export const generateMetadata = () => pageMeta(I18N, "/cart", { title: TITLE, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/cart`, label: t(TITLE) }]} title={t({ en: "Your cart", fr: "Votre panier", ar: "سلتك", da: "الپانيي ديالك" })} />
      <div className="hf-wrap hf-cartpage">
        <CartView />
      </div>
    </>
  );
}
