"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, CATEGORIES, MONOLITH, PRODUCTS, USD0, cheapestPreset, img, type CategoryId } from "./data";

type Row = { slug: string; name: string; category: CategoryId; image: string; alt: string; line: string; spec: string; price: string };

/** The parts list: one row per product, read across like a bill of materials. */
export function Rack({ filter, only, withPc = false, heading = "h3" }: { filter?: CategoryId | "all"; only?: string[]; withPc?: boolean; heading?: "h2" | "h3" }) {
  const { t, money } = useI18n();
  const H = heading;
  const rows: Row[] = [
    ...(withPc ? [{ slug: MONOLITH.slug, name: MONOLITH.name, category: "pcs" as const, image: MONOLITH.image, alt: t(MONOLITH.imageAlt), line: t(MONOLITH.line), spec: t({ en: "Configured in the builder", fr: "Configuré dans le configurateur", ar: "يُهيّأ في المُجمِّع", da: "كيتّوجد فالمركّب" }), price: t({ en: `from ${money(cheapestPreset(), "USD", USD0)}`, fr: `à partir de ${money(cheapestPreset(), "USD", USD0)}`, ar: `ابتداءً من ${money(cheapestPreset(), "USD", USD0)}`, da: `من ${money(cheapestPreset(), "USD", USD0)}` }) }] : []),
    ...PRODUCTS.map((p) => ({ slug: p.slug, name: p.name, category: p.category, image: p.image, alt: t(p.imageAlt), line: t(p.line), spec: t(p.specs[0][1]), price: money(p.price, "USD", USD0) })),
  ];
  const shown = rows.filter((r) => (!filter || filter === "all" || r.category === filter) && (!only || only.includes(r.slug)));
  return (
    <ul className="hf-rack">
      {shown.map((r) => (
        <li key={r.slug}>
          <Link href={`${BASE}/gear/${r.slug}`} className="hf-rack-row">
            <span className="hf-rack-img"><img src={img(r.image, true)} alt={r.alt} width={1200} height={1200} loading="lazy" decoding="async" /></span>
            <H className="hf-rack-name">{r.name}</H>
            <span className="hf-rack-line">{r.line}</span>
            <span className="hf-rack-spec">{r.spec}</span>
            <span className="hf-rack-price">{r.price}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The gear page: the rack with a category filter. */
export function Catalog() {
  const { t } = useI18n();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  return (
    <>
      <div className="hf-filter" role="group" aria-label={t({ en: "Filter by kind", fr: "Filtrer par type", ar: "التصفية حسب النوع", da: "فلتر على حساب النوع" })}>
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")}>{t({ en: "Everything", fr: "Tout", ar: "الكل", da: "كلشي" })}</button>
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{t(c.name)}</button>
        ))}
      </div>
      <Rack filter={cat} withPc heading="h2" />
    </>
  );
}
