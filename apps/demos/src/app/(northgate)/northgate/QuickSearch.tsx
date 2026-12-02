"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AREAS, BASE, HOMES } from "./data";
import { ALL_AREAS, Arrow, useFilters, useNg } from "./ui";
import { ANY, BEDROOMS, BUY, RENT } from "./Search";

const BEDS = [0, 1, 2, 3, 4];

/** The search instrument on the home page: three settings and a button that already knows the answer. */
export function QuickSearch() {
  const router = useRouter();
  const { t, href } = useNg();
  const [filters, setFilters] = useFilters();
  const [deal, setDeal] = useState<"buy" | "rent">("buy");
  const [area, setArea] = useState(ALL_AREAS);
  const [beds, setBeds] = useState(0);
  const count = HOMES.filter((h) => h.deal === deal && (area === ALL_AREAS || h.area === area) && h.beds >= beds).length;

  return (
    <form className="ng-quick" data-no-motion aria-label={t({ en: "Search homes", fr: "Rechercher un bien", ar: "ابحث عن منزل", da: "قلّب على دار" })} onSubmit={(e) => { e.preventDefault(); if (!count) return; setFilters({ ...filters, deal, area, beds }); router.push(href(`${BASE}/homes`)); }}>
      <div className="ng-quick-cell">
        <span className="ng-quick-label" id="q-deal">{t({ en: "I want to", fr: "Je veux", ar: "أريد", da: "بغيت" })}</span>
        <div className="ng-seg" role="group" aria-labelledby="q-deal">
          {(["buy", "rent"] as const).map((d) => <button type="button" key={d} aria-pressed={deal === d} onClick={() => setDeal(d)}>{t(d === "buy" ? BUY : RENT)}</button>)}
        </div>
      </div>
      <label className="ng-quick-cell">
        <span className="ng-quick-label">{t({ en: "Neighbourhood", fr: "Quartier", ar: "الحي", da: "الحومة" })}</span>
        <select value={area} onChange={(e) => setArea(e.target.value)}>
          <option value={ALL_AREAS}>{t({ en: "All four", fr: "Les quatre", ar: "الأربعة كلها", da: "الربعة كاملين" })}</option>
          {AREAS.map((a) => <option key={a.slug} value={a.name}>{a.no} {a.name}</option>)}
        </select>
      </label>
      <div className="ng-quick-cell">
        <span className="ng-quick-label" id="q-beds">{t(BEDROOMS)}</span>
        <div className="ng-chips" role="radiogroup" aria-labelledby="q-beds">
          {BEDS.map((b) => <button type="button" role="radio" key={b} aria-checked={beds === b} onClick={() => setBeds(b)}>{b === 0 ? t(ANY) : `${b}+`}</button>)}
        </div>
      </div>
      <button type="submit" className="ng-btn ng-quick-go" aria-disabled={count === 0 || undefined}>
        <span aria-live="polite">{count === 0
          ? t({ en: "Nothing listed, widen it", fr: "Aucun bien, élargissez", ar: "لا شيء معروض، وسّع البحث", da: "والو، وسّع البحث" })
          : t({ en: `Show ${count} ${count === 1 ? "home" : "homes"}`, fr: `Voir ${count} ${count === 1 ? "bien" : "biens"}`, ar: count === 1 ? "اعرض منزلًا واحدًا" : count === 2 ? "اعرض منزلين" : `اعرض ${count} منازل`, da: count === 1 ? "وريني دار وحدة" : `وريني ${count} ديور` })}</span>
        {count > 0 && <Arrow />}
      </button>
    </form>
  );
}
