"use client";
import { useState } from "react";
import type { Home } from "./data";
import { HomeCard, NeighbourhoodMap, useNg } from "./ui";

export function AreaHomes({ area, homes }: { area: string; homes: Home[] }) {
  const { t } = useNg();
  const [hover, setHover] = useState<string | null>(null);
  const n = homes.length, buy = homes.filter((h) => h.deal === "buy").length, rent = homes.filter((h) => h.deal === "rent").length;
  return (
    <section className="ng-block" id="homes">
      <div className="ng-block-head">
        <h2>{t({ en: `Homes in ${area}`, fr: `Biens à ${area}`, ar: `منازل في ${area}`, da: `ديور ف ${area}` })}</h2>
        <p className="ng-count">{t({ en: `${n} listed · ${buy} for sale · ${rent} for rent`, fr: `${n} en ligne · ${buy} à vendre · ${rent} à louer`, ar: `${n} معروضة · ${buy} للبيع · ${rent} للإيجار`, da: `${n} معروضين · ${buy} للبيع · ${rent} للكرا` })}</p>
      </div>
      <div className="ng-split">
        <NeighbourhoodMap homes={homes} active={hover} onHover={setHover} focus={area} />
        <ul className="ng-list">{homes.map((h) => <li key={h.id}><HomeCard h={h} active={hover === h.id} onHover={setHover} /></li>)}</ul>
      </div>
    </section>
  );
}
