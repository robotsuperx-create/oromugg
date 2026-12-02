import { notFound } from "next/navigation";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CATEGORIES, CAT_LABEL } from "../../../data";
import { I18N } from "../../../i18n";
import { Catalog } from "../../../Catalog";

export const dynamicParams = false;
export function generateStaticParams() { return CATEGORIES.map((c) => ({ cat: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const c = CATEGORIES.find((x) => x.slug === cat);
  if (!c) return {};
  const n = CAT_LABEL[c.cat];
  return pageMeta(I18N, `/shop/${cat}`, { title: n, description: { en: `${n.en} from Maison Lune. ${c.line.en}`, fr: `${n.fr} Maison Lune. ${c.line.fr}`, ar: `${n.ar} من Maison Lune. ${c.line.ar}`, da: `${n.da} ديال Maison Lune. ${c.line.da}` } });
}
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const c = CATEGORIES.find((x) => x.slug === cat);
  if (!c) notFound();
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/shop`, label: t({ en: "Shop", fr: "Boutique", ar: "المتجر", da: "المحل" }) }, { href: `${BASE}/shop/${c.slug}`, label: t(CAT_LABEL[c.cat]) }]} eyebrow={t({ en: "Collection 04", fr: "Collection 04", ar: "المجموعة 04", da: "المجموعة 04" })} title={t(CAT_LABEL[c.cat])} intro={t(c.line)} />
      <Catalog cat={c.cat} />
    </>
  );
}
