"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { Art } from "./Art";
import { ART_DIR, FILM_READY } from "./data";

/**
 * The hero loop: the first gallery, filmed. It plays muted and only while on screen; with reduced
 * motion it stays on its first frame (the poster) until the visitor presses play.
 */
export function Film({ alt }: { alt: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [canToggle, setCanToggle] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    setCanToggle(true);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wanted = !still;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    v.addEventListener("play", on);
    v.addEventListener("pause", off);
    (v as HTMLVideoElement & { _want?: (w: boolean) => void })._want = (w) => { wanted = w; };
    return () => { io.disconnect(); v.removeEventListener("play", on); v.removeEventListener("pause", off); };
  }, []);

  if (!FILM_READY) return <Art id="s01" alt={alt} className="sr-film" eager />;

  const toggle = () => {
    const v = ref.current as (HTMLVideoElement & { _want?: (w: boolean) => void }) | null;
    if (!v) return;
    if (v.paused) { v._want?.(true); v.play().catch(() => {}); } else { v._want?.(false); v.pause(); }
  };

  return (
    <>
      <video ref={ref} className="sr-art sr-film" muted loop playsInline preload="metadata" poster={`${ART_DIR}/s01.webp`} aria-label={alt}>
        <source src={`${ART_DIR}/h01.webm`} type="video/webm" />
        <source src={`${ART_DIR}/h01.mp4`} type="video/mp4" />
      </video>
      {canToggle && (
        <button type="button" className="sr-film-toggle" onClick={toggle} aria-pressed={!playing}>
          {playing ? t({ en: "Pause the film", fr: "Mettre le film en pause", ar: "أوقف الفيلم مؤقتًا", da: "وقّف الفيلم" }) : t({ en: "Play the film", fr: "Lire le film", ar: "شغّل الفيلم", da: "شغّل الفيلم" })}
        </button>
      )}
    </>
  );
}
