import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Search } from "../../Search";

export const generateMetadata = () => pageMeta(I18N, "/homes", {
  title: { en: "Homes for sale and rent", fr: "Biens à vendre et à louer", ar: "منازل للبيع وللإيجار", da: "ديور للبيع وللكرا" },
  description: { en: "Every Northgate listing on one map, ranked against what matters to you.", fr: "Toutes les annonces de Northgate sur une carte, classées selon ce qui compte pour vous.", ar: "كل عروض Northgate على خريطة واحدة، مرتّبة حسب ما يهمّك.", da: "كاع الإعلانات ديال Northgate فخريطة وحدة، مرتبين على حساب اللي مهم عندك." },
});

export default async function Homes() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/homes`, label: t({ en: "Homes", fr: "Biens", ar: "المنازل", da: "الديور" }) }]} eyebrow={t({ en: "Search", fr: "Recherche", ar: "البحث", da: "البحث" })} title={t({ en: "Homes in Northgate", fr: "Biens à Northgate", ar: "منازل في Northgate", da: "ديور ف Northgate" })} />
      <Search />
    </>
  );
}
