import { notFound } from "next/navigation";
import { pick } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { PRODUCTS, bySlug, eur } from "../../../data";
import { I18N } from "../../../i18n";
import { ProductView } from "../../../ProductView";

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  const desc = (l: "en" | "fr" | "ar" | "da") => `${pick(l, p.name)}${l === "ar" || l === "da" ? "، " : ", "}${eur(p.price, l)}. ${pick(l, p.blurb).split(/[.،]/)[0]}.`;
  const meta = await pageMeta(I18N, `/product/${slug}`, { title: p.name, description: { en: desc("en"), fr: desc("fr"), ar: desc("ar"), da: desc("da") } });
  return { ...meta, openGraph: { images: [`/img/maison-lune/${p.id}.webp`] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const { t } = await getI18n(I18N);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: t(p.name), description: t(p.blurb), image: `/img/maison-lune/${p.id}.webp`, brand: { "@type": "Brand", name: "Maison Lune" },
    offers: { "@type": "Offer", price: p.price, priceCurrency: "EUR", availability: "https://schema.org/InStock" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductView key={p.id} p={p} />
    </>
  );
}
