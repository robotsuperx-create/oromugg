"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";

/** Counts the number part of a value ("+100K", "48h", "100%") up when it comes into view. */
function Count({ value }: { value: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(m ? 0 : null);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!m || !ref.current) return;
    const target = Number(m[2]);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(target);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 1200);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span>{value}</span>;
  return <span ref={ref} dir="ltr">{m[1]}{n}{m[3]}</span>;
}

export function Proof({ items }: { items: Dict["proof"] }) {
  return (
    <section className="proof">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-y-10 py-16 lg:py-20">
        {items.map((it, i) => (
          <div key={i} className="proof-cell">
            <div className="display text-[clamp(2.6rem,5.5vw,4.6rem)] text-snow tabular-nums leading-none"><Count value={it.value} /></div>
            <p className="mt-3 text-[15px] text-mist max-w-[15rem] leading-snug">{it.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
