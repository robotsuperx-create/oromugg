"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MEDIA } from "./data";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The hero loop: the Halo hanging in the concrete hall while its chalk burst drifts. Plays muted and
 * inline; with reduced motion it stays on the poster frame. The button pauses and resumes it.
 */
export function HeroVideo({ label }: { label: { play: string; pause: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced()) { v.pause(); return; }
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else { v.pause(); setPlaying(false); }
  };
  return (
    <>
      <video ref={ref} className="ns-hero-video" muted loop playsInline preload="metadata" poster={`${MEDIA}/s01-sm.webp`} aria-hidden="true" tabIndex={-1}>
        <source src={`${MEDIA}/h01.webm`} type="video/webm" />
        <source src={`${MEDIA}/h01.mp4`} type="video/mp4" />
      </video>
      <button type="button" className="ns-hero-toggle" onClick={toggle} aria-pressed={!playing} aria-label={playing ? label.pause : label.play}>
        <span aria-hidden="true" data-state={playing ? "playing" : "paused"} />
      </button>
    </>
  );
}

/**
 * Sets --p on its element: 0 when its top reaches the top of the screen, 1 when its bottom reaches the
 * bottom. Children translate, scale or clip from it. Scroll position drives it, so it moves only when
 * the visitor moves; with reduced motion the CSS ignores it.
 */
export function Scrub({ as: Tag = "section", className = "", style, children, id, labelledBy }: { as?: "section" | "div"; className?: string; style?: CSSProperties; children: ReactNode; id?: string; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const T = Tag as "section";
  return <T ref={ref} id={id} className={className} style={style} aria-labelledby={labelledBy}>{children}</T>;
}

/**
 * A loupe over the knit macro: wherever the pointer (or a finger) rests, a circle shows the
 * 2400 px photograph at full size, so the loops of yarn read as they would under a glass.
 */
export function Loupe({ alt, hint }: { alt: string; hint: string }) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const [pos, setRaw] = useState<{ x: number; y: number; bg: CSSProperties } | null>(null);
  const ZOOM = 2.6;
  const lensStyle = (pos: { x: number; y: number }): CSSProperties => {
    const el = box.current, im = img.current, d = lens.current?.offsetWidth ?? 200;
    if (!el) return {};
    const w = el.clientWidth, h = el.clientHeight;
    const iw = im?.naturalWidth || 21, ih = im?.naturalHeight || 9;
    // object-fit: cover, then zoomed: the point under the pointer sits in the middle of the lens
    const k = Math.max(w / iw, h / ih), dw = iw * k, dh = ih * k, ox = (w - dw) / 2, oy = (h - dh) / 2;
    const ix = pos.x * w - ox, iy = pos.y * h - oy;
    return { backgroundSize: `${dw * ZOOM}px ${dh * ZOOM}px`, backgroundPosition: `${d / 2 - ix * ZOOM}px ${d / 2 - iy * ZOOM}px` };
  };
  const setPos = (p: { x: number; y: number } | null) => setRaw(p ? { ...p, bg: lensStyle(p) } : null);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  };
  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const d = 0.04;
    const p = pos ?? { x: 0.5, y: 0.5 };
    const map: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
    const m = map[e.key];
    if (!m) { if (e.key === "Escape") setPos(null); return; }
    e.preventDefault();
    setPos({ x: Math.min(1, Math.max(0, p.x + m[0])), y: Math.min(1, Math.max(0, p.y + m[1])) });
  };
  return (
    <div
      ref={box}
      className="ns-loupe-box"
      role="img"
      aria-label={alt}
      tabIndex={0}
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setPos(null); }}
      onKeyDown={key}
      onFocus={() => { if (!pos) setPos({ x: 0.5, y: 0.5 }); }}
      onBlur={() => setPos(null)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} className="ns-photo" src={`${MEDIA}/s02-sm.webp`} srcSet={`${MEDIA}/s02-sm.webp 1200w, ${MEDIA}/s02.webp 2400w`} sizes="100vw" alt="" loading="lazy" decoding="async" />
      <span
        ref={lens}
        className="ns-loupe"
        data-on={pos ? "" : undefined}
        style={{ ["--x" as string]: pos?.x ?? 0.5, ["--y" as string]: pos?.y ?? 0.5, backgroundImage: pos ? `url(${MEDIA}/s02.webp)` : undefined, ...pos?.bg } as CSSProperties}
        aria-hidden="true"
      />
      <span className="ns-loupe-hint" aria-hidden="true">{hint}</span>
    </div>
  );
}

/** Which step of a sticky story is in the middle of the screen. */
export function useStep(count: number) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setStep(Number(e.target.getAttribute("data-i") ?? 0));
    }, { rootMargin: "-45% 0px -45% 0px" });
    el.querySelectorAll("[data-i]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [count]);
  return { ref, step };
}
