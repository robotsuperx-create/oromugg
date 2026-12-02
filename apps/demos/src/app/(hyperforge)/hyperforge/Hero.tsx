"use client";
import { useEffect, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, HERO_VIDEO } from "./data";

/**
 * The opening scene. The video loops behind a wordmark that is forged by the scroll: it starts as a
 * narrow, white-hot ingot and is hammered out to the full width of the screen as it cools to steel.
 * The scene is pinned for a little over one screen so the scroll has something to work on.
 * Reduced motion: the wordmark sits finished and cool, the video waits on its poster.
 */
export function Hero() {
  const { t } = useI18n();
  const scene = useRef<HTMLElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scene.current, w = word.current;
    if (!el || !w) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { setPaused(true); video.current?.pause(); }
    let size = 0, raf = 0, last = -1;
    // fit the finished (widest) wordmark to the width of the scene once, then only its width changes
    const fit = () => {
      const box = w.parentElement!.clientWidth;
      w.style.fontStretch = "150%";
      w.style.fontSize = "100px";
      const at100 = w.scrollWidth || 1;
      size = Math.floor((box / at100) * 100 * 0.995);
      w.style.fontSize = `${size}px`;
      last = -1;
      paint();
    };
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const travel = Math.max(1, r.height - innerHeight);
      const p = still ? 1 : Math.min(1, Math.max(0, -r.top / travel));
      if (Math.abs(p - last) < 0.002) return;
      last = p;
      // ease out: most of the shaping happens in the first strikes
      const e = 1 - Math.pow(1 - p, 2.2);
      w.style.fontStretch = `${(50 + e * 100).toFixed(1)}%`;
      el.style.setProperty("--heat", (1 - e).toFixed(3));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    if (!still) addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("scroll", onScroll); };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); setPaused(false); } else { v.pause(); setPaused(true); }
  };

  return (
    <section className="hf-hero" ref={scene} aria-labelledby="hf-hero-title">
      <div className="hf-hero-pin">
        <video ref={video} className="hf-hero-video" autoPlay muted loop playsInline preload="metadata" poster={HERO_VIDEO.poster} aria-hidden="true" tabIndex={-1}>
          <source src={HERO_VIDEO.webm} type="video/webm" />
          <source src={HERO_VIDEO.mp4} type="video/mp4" />
        </video>
        <div className="hf-hero-shade" aria-hidden="true" />
        <div className="hf-hero-copy">
          <h1 id="hf-hero-title">{t({ en: "Forged, not assembled.", fr: "Forgé, pas assemblé.", ar: "مطروق، لا مُجمَّع.", da: "مطروق، ماشي مركّب." })}</h1>
          <p>{t({
            en: "Hand-built gaming PCs, keyboards milled from solid aluminium and the gear that sits around them. Made at one bench, tested before it leaves.",
            fr: "Des PC de jeu montés à la main, des claviers fraisés dans l’aluminium massif et le matériel qui les entoure. Faits sur un seul établi, testés avant de partir.",
            ar: "حواسيب ألعاب مجمّعة يدويًا، ولوحات مفاتيح مخروطة من الألمنيوم الصلب، والعتاد الذي يحيط بها. تُصنع على طاولة واحدة وتُختبر قبل أن تغادر.",
            da: "بيسيات ديال اللعب مركّبين باليد، كلافيات مخروطين من الألومينيوم، والعتاد اللي داير بيهم. كيتصنعو فطابلة وحدة وكيتجرّبو قبل ما يخرجو.",
          })}</p>
          <div className="hf-hero-cta">
            <Link className="hf-btn hf-btn-hot" href={`${BASE}/builder`}>{t({ en: "Build a PC", fr: "Configurer un PC", ar: "جمّع حاسوبك", da: "ركّب البيسي ديالك" })}</Link>
            <Link className="hf-btn hf-btn-line" href={`${BASE}/gear`}>{t({ en: "Shop the gear", fr: "Voir le matériel", ar: "تسوّق العتاد", da: "شوف العتاد" })}</Link>
          </div>
        </div>
        <button type="button" className="hf-hero-pause" onClick={toggle} aria-pressed={paused}>
          {paused ? t({ en: "Play the film", fr: "Lire le film", ar: "شغّل الفيلم", da: "شغّل الفيلم" }) : t({ en: "Pause the film", fr: "Mettre le film en pause", ar: "أوقف الفيلم", da: "وقّف الفيلم" })}
        </button>
        <div className="hf-hero-word" aria-hidden="true" dir="ltr">
          <span ref={word}>HYPERFORGE</span>
        </div>
      </div>
    </section>
  );
}
