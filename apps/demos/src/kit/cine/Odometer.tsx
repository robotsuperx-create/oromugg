"use client";
import { useEffect, useRef } from "react";

/**
 * A number that counts up from zero the first time it scrolls into view, with an ease-out curve
 * that spends its last second on the final digits. Server-rendered with the final value, so the
 * figure is there without JavaScript and for crawlers.
 */
export function Odometer({ value, duration = 2600, prefix = "", suffix = "", decimals = 0, locale = "en-US", className = "cn-odo" }: {
  value: number; duration?: number; prefix?: string; suffix?: string; decimals?: number; locale?: string; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (v: number) => `${prefix}${v.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = fmt(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(2, -10 * k);
        el.textContent = fmt(k < 1 ? value * eased : value);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = fmt(value); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, prefix, suffix, decimals, locale]);
  return <span ref={ref} className={className}>{fmt(value)}</span>;
}
