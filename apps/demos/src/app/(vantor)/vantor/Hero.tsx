"use client";
import { useEffect, useRef, useState } from "react";
import { ASSET, shot } from "./data";

/**
 * The home page's film: a light strip travelling along the Kestrel's shoulder, looping.
 * Under reduced motion the poster stands still and the video is never fetched.
 */
export function HeroFilm({ label }: { label: string }) {
  const [still, setStill] = useState(true);
  useEffect(() => { setStill(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  if (still) return <img className="vm-hero-media" src={shot("s01")} srcSet={`${shot("s01", "sm")} 1200w, ${shot("s01")} 2400w`} sizes="100vw" alt={label} width={2400} height={1340} fetchPriority="high" />;
  return (
    <video className="vm-hero-media" autoPlay muted loop playsInline poster={shot("s01")} aria-label={label}>
      <source src={`${ASSET}/h01.webm`} type="video/webm" />
      <source src={`${ASSET}/h01.mp4`} type="video/mp4" />
    </video>
  );
}

/**
 * The wordmark on the showroom floor, with its reflection. It widens with scroll speed (the variable
 * width axis runs 100 % → 125 %) and settles back when the page stops: the type reacts like the car would.
 */
export function Wordmark() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = scrollY, lastT = performance.now(), v = 0, raf = 0;
    const tick = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastT);
      const inst = Math.abs(scrollY - last) / dt; // px per ms
      last = scrollY; lastT = now;
      v += (Math.min(inst, 4) - v) * 0.18;
      el.current?.style.setProperty("--speed", v.toFixed(3));
      raf = v > 0.002 || inst > 0 ? requestAnimationFrame(tick) : 0;
    };
    const on = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); } };
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="vm-mark" ref={el} aria-hidden="true" dir="ltr">
      <span>VANTOR</span>
      <span className="vm-mark-floor">VANTOR</span>
    </div>
  );
}
