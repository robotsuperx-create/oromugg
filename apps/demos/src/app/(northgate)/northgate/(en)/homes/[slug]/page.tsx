import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pick } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { HOMES, floorArea, homeBySlug, money } from "../../../data";
import { I18N } from "../../../i18n";
import { Listing } from "../../../Listing";

export const dynamicParams = false;
export function generateStaticParams() { return HOMES.map((h) => ({ slug: h.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const h = homeBySlug((await params).slug);
  if (!h) return {};
  const { lang } = await getI18n(I18N);
  const first = (s: string) => s.split(/[.。]/)[0];
  const p = money(h.price, h.deal, lang), a = floorArea(h.sqft, lang);
  const meta = await pageMeta(I18N, `/homes/${h.slug}`, {
    title: { en: `${h.title.en}, ${h.area}`, fr: `${h.title.fr}, ${h.area}`, ar: `${h.title.ar}، ${h.area}`, da: `${h.title.da ?? h.title.ar}، ${h.area}` },
    description: {
      en: `${p} · ${h.beds} bed · ${h.baths} bath · ${a}. ${first(h.summary.en)}.`,
      fr: `${p} · ${h.beds} ch. · ${h.baths} sdb · ${a}. ${first(h.summary.fr)}.`,
      ar: `${p} · غرف النوم ${h.beds} · الحمّامات ${h.baths} · ${a}. ${first(h.summary.ar)}.`,
      da: `${p} · بيوت النعاس ${h.beds} · الحمامات ${h.baths} · ${a}. ${first(pick("da", h.summary))}.`,
    },
  });
  return { ...meta, openGraph: { images: [`/img/northgate/${h.id}.webp`] } };
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const h = homeBySlug((await params).slug);
  if (!h) notFound();
  const { t } = await getI18n(I18N);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "SingleFamilyResidence", name: t(h.title), numberOfRooms: h.beds, floorSize: { "@type": "QuantitativeValue", value: h.sqft, unitCode: "FTK" },
    address: { "@type": "PostalAddress", streetAddress: h.address, addressLocality: "Northgate", addressRegion: "IL" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Listing key={h.id} h={h} />
    </>
  );
}
