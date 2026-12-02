"use client";

import { useCallback, useMemo, useState } from "react";
import { RingShowcase } from "./RingShowcase";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { PORTFOLIO, type PortfolioKind } from "@/content/portfolio";
import { demoUrl, whatsappLink } from "@/lib/site";

type Filter = "all" | PortfolioKind;
const FILTERS: Filter[] = ["all", "web", "app", "saas"];

export function Portfolio({ t, locale }: { t: Dict["portfolio"]; locale: Locale }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [all, setAll] = useState(false);
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: PORTFOLIO.length, web: 0, app: 0, saas: 0 };
    for (const p of PORTFOLIO) c[p.kind]++;
    return c;
  }, []);
  const items = filter === "all" ? PORTFOLIO : PORTFOLIO.filter((p) => p.kind === filter);
  const highlight = useCallback((it: (typeof PORTFOLIO)[number]) => filter === "all" || it.kind === filter, [filter]);

  return (
    <section id="portfolio" className="rule scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="display text-4xl sm:text-5xl text-snow">{t.heading}</h2>
          <p className="mt-5 text-mist leading-relaxed">{t.intro}</p>
          <p className="mt-3 text-sm text-dim">{t.note}</p>
          <p className="mt-3 text-[15px] text-pistachio leading-relaxed">{t.built}</p>
        </div>

        <RingShowcase items={PORTFOLIO} locale={locale} t={t} highlight={highlight} />

        <div role="tablist" className="mt-14 inline-flex flex-wrap rounded-full border border-line-strong p-1 bg-night">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={filter === f}
              onClick={() => { setFilter(f); setAll(false); }}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-[15px] font-medium transition-colors ${
                filter === f ? "bg-lime text-black" : "text-snow hover:bg-panel"
              }`}
            >
              {t.filters[f]} <span className="tabular-nums opacity-70">{counts[f]}</span>
            </button>
          ))}
        </div>

        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(all ? items : items.slice(0, 9)).map((p) => {
            const live = demoUrl(p.demo);
            return (
              <li key={p.slug} className="flex flex-col rounded-2xl overflow-hidden bg-panel border border-line">
                <div className="relative aspect-[16/10] bg-abyss">
                  <img
                    src={`/portfolio/${p.poster}-sm.webp`}
                    srcSet={`/portfolio/${p.poster}-sm.webp 640w, /portfolio/${p.poster}-md.webp 1024w`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={p.name}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute top-3 start-3 rounded-full bg-black/65 px-2.5 py-1 text-[12px] text-white backdrop-blur">
                    {t.kinds[p.kind]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-snow">{p.name}</h3>
                  <p className="mt-2 text-[15px] text-mist leading-relaxed">{p.line[locale]}</p>
                  <p className="mt-3 text-[13px] text-dim" dir="ltr">{p.stack}</p>
                  <div className="flex-1" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {live && (
                      <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary !py-2.5 !px-4 text-sm">
                        {t.view}
                      </a>
                    )}
                    <a href={whatsappLink(`OROM UGG — ${t.likeThis}: ${p.name}`)} className="btn btn-outline !py-2.5 !px-4 text-sm">
                      {t.likeThis}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {!all && items.length > 9 && (
          <div className="mt-8 flex justify-center">
            <button type="button" className="btn btn-outline" onClick={() => setAll(true)}>
              {t.showAll} <span className="tabular-nums opacity-70">{items.length}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
