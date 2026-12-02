"use client";
import { useMemo, useState } from "react";
import type { Tx } from "@/kit/i18n/core";
import { AREAS, HOMES, PRIORITIES, type Home } from "./data";
import { ALL_AREAS, DEFAULT_FILTERS, HomeCard, NeighbourhoodMap, useFilters, useNg } from "./ui";

const SORTS: Record<"match" | "new" | "low" | "high", Tx> = {
  match: { en: "Best match", fr: "Meilleure correspondance", ar: "الأكثر تطابقًا", da: "اللي كيتوافق كثر" },
  new: { en: "Newest", fr: "Les plus récents", ar: "الأحدث", da: "الجداد" },
  low: { en: "Price, low to high", fr: "Prix croissant", ar: "السعر، من الأدنى إلى الأعلى", da: "الثمن، من الرخيص للغالي" },
  high: { en: "Price, high to low", fr: "Prix décroissant", ar: "السعر، من الأعلى إلى الأدنى", da: "الثمن، من الغالي للرخيص" },
};
export const ANY: Tx = { en: "Any", fr: "Tous", ar: "أي عدد", da: "كيفما كان" };
export const BUY: Tx = { en: "Buy", fr: "Acheter", ar: "شراء", da: "نشري" };
export const RENT: Tx = { en: "Rent", fr: "Louer", ar: "إيجار", da: "نكري" };
export const BEDROOMS: Tx = { en: "Bedrooms", fr: "Chambres", ar: "غرف النوم", da: "بيوت النعاس" };

export function Search() {
  const { t } = useNg();
  const [f, setF] = useFilters();
  const [sort, setSort] = useState<keyof typeof SORTS>("match");
  const [hover, setHover] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "map">("list");

  const results = useMemo(() => {
    const list = HOMES.filter((h) => h.deal === f.deal && (f.area === ALL_AREAS || h.area === f.area) && h.beds >= f.beds);
    const score = (h: Home) => (f.prio.length ? Math.round((h.tags.filter((x) => f.prio.includes(x)).length / f.prio.length) * 100) : null);
    const out = list.map((h) => ({ h, score: score(h) }));
    if (sort === "match") out.sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || a.h.days - b.h.days);
    if (sort === "new") out.sort((a, b) => a.h.days - b.h.days);
    if (sort === "low") out.sort((a, b) => a.h.price - b.h.price);
    if (sort === "high") out.sort((a, b) => b.h.price - a.h.price);
    return out;
  }, [f, sort]);

  const n = results.length;
  const where = f.area !== ALL_AREAS ? f.area : "";
  const count = f.deal === "buy"
    ? t({ en: `${n} ${n === 1 ? "home" : "homes"} for sale${where ? ` in ${where}` : ""}`, fr: `${n} ${n === 1 ? "bien" : "biens"} à vendre${where ? ` à ${where}` : ""}`, ar: `${n} ${n === 1 ? "منزل" : n === 2 ? "منزلان" : "منازل"} للبيع${where ? ` في ${where}` : ""}`, da: `${n} ${n === 1 ? "دار" : "ديور"} للبيع${where ? ` ف ${where}` : ""}` })
    : t({ en: `${n} ${n === 1 ? "home" : "homes"} for rent${where ? ` in ${where}` : ""}`, fr: `${n} ${n === 1 ? "bien" : "biens"} à louer${where ? ` à ${where}` : ""}`, ar: `${n} ${n === 1 ? "منزل" : n === 2 ? "منزلان" : "منازل"} للإيجار${where ? ` في ${where}` : ""}`, da: `${n} ${n === 1 ? "دار" : "ديور"} للكرا${where ? ` ف ${where}` : ""}` });

  return (
    <section className="ng-search">
      <div className="ng-filters" role="group" aria-label={t({ en: "Filters", fr: "Filtres", ar: "عوامل التصفية", da: "الفلاتر" })}>
        <div className="ng-seg" role="group" aria-label={t({ en: "Buy or rent", fr: "Acheter ou louer", ar: "شراء أو إيجار", da: "شرا ولا كرا" })}>
          {(["buy", "rent"] as const).map((d) => <button key={d} aria-pressed={f.deal === d} onClick={() => setF({ ...f, deal: d })}>{t(d === "buy" ? BUY : RENT)}</button>)}
        </div>
        <label className="ng-field"><span>{t({ en: "Area", fr: "Quartier", ar: "الحي", da: "الحومة" })}</span>
          <select value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })}><option value={ALL_AREAS}>{t({ en: "All areas", fr: "Tous les quartiers", ar: "كل الأحياء", da: "كاع الحومات" })}</option>{AREAS.map((a) => <option key={a.slug} value={a.name}>{a.name}</option>)}</select>
        </label>
        <label className="ng-field"><span>{t(BEDROOMS)}</span>
          <select value={f.beds} onChange={(e) => setF({ ...f, beds: Number(e.target.value) })}>{[0, 1, 2, 3, 4].map((b) => <option key={b} value={b}>{b === 0 ? t(ANY) : `${b}+`}</option>)}</select>
        </label>
        <label className="ng-field"><span>{t({ en: "Sort", fr: "Trier", ar: "الترتيب", da: "الترتيب" })}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{t(v)}</option>)}</select>
        </label>
        <div className="ng-seg ng-view-toggle" role="group" aria-label={t({ en: "View", fr: "Affichage", ar: "طريقة العرض", da: "العرض" })}>
          <button aria-pressed={view === "list"} onClick={() => setView("list")}>{t({ en: "List", fr: "Liste", ar: "قائمة", da: "لائحة" })}</button>
          <button aria-pressed={view === "map"} onClick={() => setView("map")}>{t({ en: "Map", fr: "Carte", ar: "خريطة", da: "خريطة" })}</button>
        </div>
      </div>
      <div className="ng-prio">
        <span>{t({ en: "What matters to you?", fr: "Qu’est-ce qui compte pour vous ?", ar: "ما الذي يهمّك؟", da: "شنو اللي مهم عندك؟" })}</span>
        {PRIORITIES.map(([k, label]) => (
          <button key={k} aria-pressed={f.prio.includes(k)} onClick={() => setF({ ...f, prio: f.prio.includes(k) ? f.prio.filter((x) => x !== k) : [...f.prio, k] })}>{t(label)}</button>
        ))}
        {(f.prio.length > 0 || f.area !== ALL_AREAS || f.beds > 0) && <button className="ng-clear" onClick={() => setF({ ...DEFAULT_FILTERS, deal: f.deal })}>{t({ en: "Clear all", fr: "Tout effacer", ar: "مسح الكل", da: "مسح كلشي" })}</button>}
      </div>
      <p className="ng-count" aria-live="polite">{count}</p>
      <div className="ng-split" data-view={view}>
        <NeighbourhoodMap homes={results.map((r) => r.h)} active={hover} onHover={setHover} focus={f.area} />
        <ul className="ng-list">
          {results.length === 0 && <li className="ng-empty">{t({ en: "No homes match. Try another area or fewer bedrooms.", fr: "Aucun bien ne correspond. Essayez un autre quartier ou moins de chambres.", ar: "لا توجد منازل مطابقة. جرّب حيًّا آخر أو عددًا أقل من غرف النوم.", da: "حتى دار ما كتوافق. جرّب حومة أخرى ولا بيوت أقل." })}</li>}
          {results.map(({ h, score }) => <li key={h.id}><HomeCard h={h} score={score} active={hover === h.id} onHover={setHover} /></li>)}
        </ul>
      </div>
      {f.prio.length > 0 && <p className="ng-note">{t({ en: "Match score = how many of your priorities each listing meets.", fr: "Correspondance = la part de vos priorités que remplit chaque bien.", ar: "نسبة التطابق = عدد أولوياتك التي يستوفيها كل عرض.", da: "نسبة التوافق = شحال من حاجة من الأولويات ديالك كتلقاها فكل دار." })}</p>}
    </section>
  );
}
