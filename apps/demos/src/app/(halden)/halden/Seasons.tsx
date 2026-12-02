"use client";
import { useEffect, useRef, useState } from "react";
import { Shader } from "@/kit/cine";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, RATES, SEASONS, type Season } from "./data";
import { YEAR } from "./scene";

const FR_OF: Record<Season["slug"], string> = { winter: "d’hiver", spring: "de printemps", summer: "d’été", autumn: "d’automne" };

const monthToSeason = (m: number): Season["slug"] => (m <= 2 || m === 11 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn");

/**
 * The same ridge, four ways. Choosing a season eases the scene's four parameters (light, snow,
 * autumn colour, night), so the picture dissolves from one time of year to the next while the
 * panel swaps what is on, how long the light lasts and what a night costs.
 */
export function Seasons() {
  const { t, rtl, money } = useI18n();
  const [slug, setSlug] = useState<Season["slug"]>("winter");
  const [now, setNow] = useState<Season["slug"] | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // open on the season it is today; the server renders winter, the section is far below the fold
  useEffect(() => {
    const s = monthToSeason(new Date().getMonth());
    setNow(s);
    setSlug(s);
  }, []);
  const season = SEASONS.find((s) => s.slug === slug) ?? SEASONS[0];
  const i = SEASONS.indexOf(season);

  const onKey = (e: React.KeyboardEvent) => {
    // right to left, the arrow keys follow the tabs as they are laid out
    const fwd = rtl ? "ArrowLeft" : "ArrowRight", back = rtl ? "ArrowRight" : "ArrowLeft";
    const step = e.key === fwd || e.key === "ArrowDown" ? 1 : e.key === back || e.key === "ArrowUp" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? SEASONS.length - 1 : (i + step + SEASONS.length) % SEASONS.length;
    setSlug(SEASONS[next].slug);
    tabs.current[next]?.focus();
  };

  return (
    <section className="hd-year" id="seasons" data-season={slug} aria-labelledby="year-title">
      <div className="hd-year-scene" aria-hidden="true">
        {/* mounted once the season is known, so the scene opens on today's light instead of dissolving into it */}
        {now && <Shader frag={YEAR} params={season.scene} dpr={1.5} scale={0.8} still={30} />}
      </div>
      <div className="hd-wrap hd-year-in">
        <header className="hd-year-head">
          <p className="hd-mono hd-eyebrow">{t({ en: "Seasons", fr: "Saisons", ar: "الفصول", da: "الفصول" })}</p>
          <h2 id="year-title">{t({
            en: <>The same ridge, <em>four ways.</em></>,
            fr: <>La même crête, <em>de quatre façons.</em></>,
            ar: <>القمّة نفسها، <em>بأربعة وجوه.</em></>,
            da: <>نفس القمة، <em>بربعة ديال الوجوه.</em></>,
          })}</h2>
        </header>

        <div className="hd-year-tabs" role="tablist" aria-label={t({ en: "Season", fr: "Saison", ar: "الفصل", da: "الفصل" })} onKeyDown={onKey}>
          {SEASONS.map((s, k) => (
            <button
              key={s.slug}
              ref={(el) => { tabs.current[k] = el; }}
              type="button"
              role="tab"
              id={`year-tab-${s.slug}`}
              aria-selected={s.slug === slug}
              aria-controls="year-panel"
              tabIndex={s.slug === slug ? 0 : -1}
              onClick={() => setSlug(s.slug)}
            >
              <span className="hd-year-tab-name">{t(s.name)}</span>
              <span className="hd-mono hd-year-tab-months">{s.slug === now ? t({ en: "Now", fr: "En ce moment", ar: "الآن", da: "دابا" }) : t(s.months)}</span>
            </button>
          ))}
        </div>

        <div className="hd-year-panel" role="tabpanel" id="year-panel" aria-labelledby={`year-tab-${slug}`} tabIndex={0} data-no-motion>
          <div className="hd-year-copy" key={slug}>
            <p className="hd-mono hd-year-months">{t(season.months)}</p>
            <p className="hd-year-line">{t(season.line)}</p>
            <ul className="hd-year-on">
              {t(season.on).map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
          <dl className="hd-year-facts" key={`${slug}-facts`}>
            <div><dt>{t({ en: "Daylight", fr: "Lumière du jour", ar: "ضوء النهار", da: "ضو النهار" })}</dt><dd>{t(season.light)}</dd></div>
            <div><dt>{t({ en: "Midday", fr: "À midi", ar: "عند الظهر", da: "مع الطناش" })}</dt><dd><bdi dir="ltr">{season.temp}</bdi></dd></div>
            <div><dt>{t({ en: "The lake", fr: "Le lac", ar: "البحيرة", da: "البحيرة" })}</dt><dd>{t(season.lake)}</dd></div>
            <div><dt>{t({ en: "Bjørk, per night", fr: "Bjørk, la nuit", ar: "Bjørk، لليلة", da: "Bjørk، لليلة" })}</dt><dd>{money(RATES.bjork[slug], "EUR", { maximumFractionDigits: 0 })}</dd></div>
          </dl>
          <Link className="hd-link" href={`${BASE}#rates`}>{t({ en: `All ${season.name.en.toLowerCase()} rates`, fr: `Tous les tarifs ${FR_OF[season.slug]}`, ar: `كل أسعار ${t(season.name)}`, da: `كل الأثمنة ديال ${t(season.name)}` })}</Link>
        </div>
      </div>
    </section>
  );
}
