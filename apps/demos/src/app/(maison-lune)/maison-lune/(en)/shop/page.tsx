import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, PRODUCTS } from "../../data";
import { I18N } from "../../i18n";
import { Catalog } from "../../Catalog";

const N = PRODUCTS.length;
export const generateMetadata = () => pageMeta(I18N, "/shop", {
  title: { en: "Shop all clothing", fr: "Tous les vêtements", ar: "تسوّق كل الملابس", da: "شوف كاع الحوايج" },
  description: { en: `All ${N} pieces from Collection 04: linen shirts, slip dresses, wool trousers and hand-finished coats.`, fr: `Les ${N} pièces de la Collection 04 : chemises en lin, robes nuisette, pantalons en laine et manteaux finis à la main.`, ar: `قطع المجموعة 04 الـ${N}: قمصان كتان، وفساتين انسيابية، وسراويل صوف، ومعاطف مشطّبة يدويًا.`, da: `${N} الحوايج ديال المجموعة 04: قمايج الكتان، الكساوي الخفاف، سراول الصوف، والكبابط المكمّلين باليد.` },
});
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Shop() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/shop`, label: t({ en: "Shop", fr: "Boutique", ar: "المتجر", da: "المحل" }) }]} eyebrow={t({ en: "Collection 04", fr: "Collection 04", ar: "المجموعة 04", da: "المجموعة 04" })} title={t({ en: "All clothing", fr: "Tous les vêtements", ar: "كل الملابس", da: "كاع الحوايج" })} intro={t({ en: "Every piece is made once, in a run of two hundred. When it sells out, it is gone.", fr: "Chaque pièce est fabriquée une seule fois, en une série de deux cents. Une fois épuisée, elle n’existe plus.", ar: "تُصنع كل قطعة مرة واحدة، في دفعة من مئتي قطعة. وحين تنفد، تنتهي.", da: "كل حويجة كتتصاوب مرة وحدة، فدفعة ديال ميتين. وملي كتسالي، راها سالات." })} />
      <Catalog />
    </>
  );
}
