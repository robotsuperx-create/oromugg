"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { ASSETS, STUDIO, shot } from "./data";

/**
 * The hero loop: the phone and its ring of accessories drifting in a cobalt void. It plays muted and
 * inline, starts only without reduced motion, pauses off-screen, and has its own pause button.
 * Before the files exist the same frame is a cobalt field with a drawn ring.
 */
export function HeroMedia({ alt }: { alt: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [user, setUser] = useState<boolean | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !ASSETS) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { v.pause(); return; }
      if (user === false || (user === null && reduce)) return;
      v.play().catch(() => {});
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [user]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { setUser(true); v.play().catch(() => {}); } else { setUser(false); v.pause(); }
  };

  if (!ASSETS) {
    return (
      <div className="ox-hero-media ox-hero-ph" role="img" aria-label={alt}>
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <ellipse cx="1080" cy="470" rx="420" ry="150" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="2" transform="rotate(-12 1080 470)" />
          <rect x="1010" y="250" width="140" height="290" rx="26" fill="rgba(10,14,60,.55)" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
          <circle cx="1080" cy="300" r="30" fill="none" stroke="#FF5A1F" strokeWidth="5" />
        </svg>
      </div>
    );
  }
  return (
    <div className="ox-hero-media">
      <video ref={ref} className="ox-hero-video" muted loop playsInline preload="metadata" poster={shot("s01")} aria-label={alt}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={`${STUDIO}/h01.webm`} type="video/webm" />
        <source src={`${STUDIO}/h01.mp4`} type="video/mp4" />
      </video>
      <button type="button" className="ox-hero-pause" onClick={toggle} aria-pressed={!playing}>
        <span aria-hidden="true" data-state={playing ? "pause" : "play"} />
        <span className="ox-sr">{playing ? t({ en: "Pause the film", fr: "Mettre le film en pause", ar: "أوقف الفيلم مؤقتًا", da: "وقّف الفيلم" }) : t({ en: "Play the film", fr: "Lancer le film", ar: "شغّل الفيلم", da: "شغّل الفيلم" })}</span>
      </button>
    </div>
  );
}
