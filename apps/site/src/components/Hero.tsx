"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { STUDIO } from "@/content/studio";
import { whatsappLink } from "@/lib/site";

/** The three reels of the screening wall: real campaign films from the studio. */
const WALL = ["vantor", "lumiere-noire", "hyperforge"] as const;

function Screen({ slug, name, category, play, className, style }: { slug: string; name: string; category: string; play: boolean; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (play) v.play().catch(() => {});
    else v.pause();
  }, [play]);
  return (
    <figure className={`wall-screen ${className ?? ""}`} style={style}>
      <img src={`/studio/${slug}/r15.jpg`} alt="" width={720} height={1280} decoding="async" />
      {play && <video ref={ref} src={`/studio/${slug}/r15.mp4`} poster={`/studio/${slug}/r15.jpg`} muted loop playsInline autoPlay preload="auto" aria-hidden="true" />}
      <figcaption>
        <b translate="no">{name}</b>
        <span>{category}</span>
      </figcaption>
    </figure>
  );
}

export function Hero({ t, locale }: { t: Dict["hero"]; locale: Locale }) {
  const brands = WALL.map((s) => STUDIO.find((b) => b.slug === s)!);
  const stage = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  // play the reels unless the visitor saves data or prefers less motion
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (!reduce && !saveData) setPlay(true);
  }, []);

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
          <h1 className="display mt-6 text-[clamp(2.6rem,6.4vw,5.6rem)] text-white rise rise-2">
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

        <div ref={stage} className="lg:col-span-6 wall rise rise-2" aria-hidden="true">
          <Screen slug={brands[0].slug} name={brands[0].name} category={brands[0].category[locale]} play={play} className="wall-side wall-a" />
          <Screen slug={brands[1].slug} name={brands[1].name} category={brands[1].category[locale]} play={play} className="wall-main" />
          <Screen slug={brands[2].slug} name={brands[2].name} category={brands[2].category[locale]} play={play} className="wall-side wall-b" />
        </div>
      </div>
    </section>
  );
}
