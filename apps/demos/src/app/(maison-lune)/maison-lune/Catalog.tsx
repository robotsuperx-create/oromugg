"use client";
import Link from "@/kit/i18n/client";
import { useMemo, useState } from "react";
import { BASE, CATEGORIES, CAT_LABEL, PRODUCTS, SIZES, type Category } from "./data";
import { ProductCard, useMl } from "./ui";

const SORTS = {
  featured: { en: "Featured", fr: "Sélection", ar: "المختارات", da: "المختارين" },
  new: { en: "Newest", fr: "Nouveautés", ar: "الأحدث", da: "الجداد" },
  low: { en: "Price, low to high", fr: "Prix croissant", ar: "السعر، من الأقل إلى الأعلى", da: "الثمن، من الرخيص للغالي" },
  high: { en: "Price, high to low", fr: "Prix décroissant", ar: "السعر، من الأعلى إلى الأقل", da: "الثمن، من الغالي للرخيص" },
} as const;

export function Catalog({ cat }: { cat?: Category }) {
  const { t, color: cn } = useMl();
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const [color, setColor] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const base = PRODUCTS.filter((p) => !cat || p.cat === cat);
  const colors = [...new Map(base.flatMap((p) => p.colors).map(([n, c]) => [n, c])).entries()];
  const list = useMemo(() => {
    let l = base.filter((p) => (!color || p.colors.some((c) => c[0] === color)) && (!size || !p.soldOut?.includes(size)));
    if (sort === "new") l = [...l].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [base, color, size, sort]);
  const n = list.length;

  return (
    <section className="ml-section ml-catalog">
      <div className="ml-catalog-top">
        <nav className="ml-subcats" aria-label={t({ en: "Categories", fr: "Catégories", ar: "الفئات", da: "الأصناف" })}>
          <Link href={`${BASE}/shop`} aria-current={!cat ? "page" : undefined}>{t({ en: "All", fr: "Tout", ar: "الكل", da: "كلشي" })}</Link>
          {CATEGORIES.map((c) => <Link key={c.slug} href={`${BASE}/shop/${c.slug}`} aria-current={cat === c.cat ? "page" : undefined}>{t(CAT_LABEL[c.cat])}</Link>)}
        </nav>
        <p className="ml-count" aria-live="polite">{t({ en: `${n} ${n === 1 ? "piece" : "pieces"}`, fr: `${n} ${n === 1 ? "pièce" : "pièces"}`, ar: n === 1 ? "قطعة واحدة" : n === 2 ? "قطعتان" : `${n} قطع`, da: n === 1 ? "حويجة وحدة" : `${n} حوايج` })}{color || size ? <> · <button type="button" className="ml-link" onClick={() => { setColor(null); setSize(null); }}>{t({ en: "Clear filters", fr: "Effacer les filtres", ar: "مسح عوامل التصفية", da: "مسح الفلاتر" })}</button></> : null}</p>
      </div>
      <div className="ml-toolbar">
        <div className="ml-filters" role="group" aria-label={t({ en: "Filter by colour", fr: "Filtrer par couleur", ar: "تصفية حسب اللون", da: "فلتر باللون" })}>
          <span className="ml-filters-l" aria-hidden="true">{t({ en: "Colour", fr: "Couleur", ar: "اللون", da: "اللون" })}</span>
          {colors.map(([code, c]) => (
            <button key={code} type="button" className="ml-dot" aria-pressed={color === code} aria-label={cn(code)} onClick={() => setColor(color === code ? null : code)} title={cn(code)}>
              <i style={{ background: c }} /><span>{cn(code)}</span>
            </button>
          ))}
        </div>
        <div className="ml-filters" role="group" aria-label={t({ en: "Filter by size in stock", fr: "Filtrer par taille disponible", ar: "تصفية حسب المقاس المتوفر", da: "فلتر بالقياس اللي كاين" })}>
          <span className="ml-filters-l" aria-hidden="true">{t({ en: "Size", fr: "Taille", ar: "المقاس", da: "القياس" })}</span>
          {SIZES.map((s) => <button key={s} type="button" className="ml-size-f" aria-pressed={size === s} onClick={() => setSize(size === s ? null : s)}>{s}</button>)}
        </div>
        <label className="ml-sort">
          <span>{t({ en: "Sort", fr: "Trier", ar: "ترتيب", da: "رتّب" })}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}>
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{t(v)}</option>)}
          </select>
        </label>
      </div>
      {list.length ? <div className="ml-grid">{list.map((p, i) => <ProductCard key={p.id} p={p} eager={i < 4} />)}</div>
        : <p className="ml-empty">{t({ en: "No pieces match these filters right now.", fr: "Aucune pièce ne correspond à ces filtres pour le moment.", ar: "لا توجد قطع تطابق عوامل التصفية هذه حاليًا.", da: "حتى حويجة ما كتوافق هاد الفلاتر دابا." })}</p>}
    </section>
  );
}
