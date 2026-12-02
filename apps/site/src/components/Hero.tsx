"use client";

import { useEffect, useRef } from "react";
import type { Dict } from "@/i18n/dictionaries";
import { PORTFOLIO } from "@/content/portfolio";
import { demoUrl, whatsappLink } from "@/lib/site";

/** The three screens of the hero: our most striking websites, as they look in a browser. */
const WALL = ["hyperforge", "vantor", "sucre-royale"] as const;

function Screen({ slug, className }: { slug: string; className?: string }) {
  const p = PORTFOLIO.find((x) => x.slug === slug)!;
  return (
    <a href={demoUrl(p.demo)} target="_blank" rel="noopener noreferrer" className={`wall-screen ${className ?? ""}`} tabIndex={-1}>
      <span className="wall-bar" aria-hidden="true"><i /><i /><i /><span translate="no">{p.name}</span></span>
      <img src={`/portfolio/${p.poster}-md.webp`} alt={p.name} width={1024} height={640} decoding="async" />
    </a>
  );
}

export function Hero({ t }: { t: Dict["hero"] }) {
  const stage = useRef<HTMLDivElement>(null);

  // as the page scrolls, the side screens fan outward
  useEffect(() => {
    const el = stage.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
        el.style.setProperty("--fan", p.toFixed(3));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero-cinema">
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-14 pb-16 lg:pt-20 lg:pb-24 min-h-[calc(100svh-4rem)]">
        <div className="lg:col-span-6 relative z-10">
          <p className="hero-kicker rise">{t.kicker}</p>
          <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4.6rem)] text-white rise rise-2">
            {t.title.map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </h1>
          <p className="display mt-5 text-[clamp(1.5rem,3vw,2.6rem)] text-[#D1FE17] rise rise-2">{t.tagline}</p>
          <p className="mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/70 rise rise-3">{t.text}</p>
          <div className="mt-10 flex flex-wrap gap-3 rise rise-3">
            <a href={whatsappLink("Salam, OROM UGG — ")} className="btn btn-primary">{t.primary}</a>
            <a href="#portfolio" className="btn hero-ghost">{t.secondary}</a>
          </div>
        </div>

        <div ref={stage} className="lg:col-span-6 wall rise rise-2">
          <Screen slug={WALL[0]} className="wall-side wall-a" />
          <Screen slug={WALL[1]} className="wall-main" />
          <Screen slug={WALL[2]} className="wall-side wall-b" />
        </div>
      </div>
    </section>
  );
}
