import { notFound } from "next/navigation";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ROOMS, roomBySlug } from "../../../data";
import { I18N } from "../../../i18n";
import { RoomView } from "../../../RoomView";

export const dynamicParams = false;
export function generateStaticParams() { return ROOMS.map((r) => ({ slug: r.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const r = roomBySlug((await params).slug);
  if (!r) return {};
  const i = await getI18n(I18N);
  const from = i.money(r.rate, "USD", { maximumFractionDigits: 0 });
  const m2 = Math.round(r.sqft * 0.0929);
  const meta = await pageMeta(I18N, `/rooms/${r.slug}`, {
    title: { en: `${r.name} · ${r.kind.en}`, fr: `${r.name} · ${r.kind.fr}`, ar: `${r.name} · ${r.kind.ar}`, da: `${r.name} · ${r.kind.da ?? r.kind.ar}` },
    description: {
      en: `${r.short.en} Sleeps ${r.sleeps}, ${r.sqft} sq ft, from ${from} a night with breakfast.`,
      fr: `${r.short.fr} ${r.sleeps} personnes, ${m2} m², à partir de ${from} la nuit avec le petit-déjeuner.`,
      ar: `${r.short.ar} يتسع لـ${r.sleeps}، ${m2} م²، ابتداءً من ${from} لليلة مع الفطور.`,
      da: `${r.short.da} كيكفي ${r.sleeps}، ${m2} متر مربع، من ${from} لليلة مع الفطور.`,
    },
  });
  return { ...meta, openGraph: { images: [`/img/alder-house/${r.img}.webp`] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const r = roomBySlug((await params).slug);
  if (!r) notFound();
  const { t } = await getI18n(I18N);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "HotelRoom", name: `${r.name} ${t(r.kind)}`, description: t(r.long), bed: t(r.bed), occupancy: { "@type": "QuantitativeValue", maxValue: r.sleeps },
    floorSize: { "@type": "QuantitativeValue", value: r.sqft, unitCode: "FTK" }, petsAllowed: !!r.dogs,
    containedInPlace: { "@type": "BedAndBreakfast", name: "The Alder House", address: "41 Old Mill Road, Accord, NY 12404" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RoomView key={r.id} id={r.id} />
    </>
  );
}
