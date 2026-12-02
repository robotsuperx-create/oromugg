"use client";

import { useRef, useState } from "react";
import type { Dict } from "@/i18n/dictionaries";

/** One real piece of work per service, shown beside the row you point at. */
const PREVIEW = [
  "/studio/hyperforge/a01.webp",
  "/studio/sucre-royale/film.jpg",
  "/studio/vantor/r30.jpg",
  "/portfolio/brightsmile-md.webp",
];

export function Services({ t }: { t: Dict["services"] }) {
  const [open, setOpen] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const b = box.current?.getBoundingClientRect();
    const f = float.current;
    if (!b || !f || e.pointerType !== "mouse") return;
    f.style.transform = `translate(${e.clientX - b.left - 130}px, ${e.clientY - b.top - 170}px)`;
  };

  return (
    <section id="services" className="scroll-mt-16 bg-abyss">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h2 className="display text-[clamp(2.4rem,5vw,4.4rem)] text-snow">{t.heading}</h2>
          <p className="mt-5 text-lg text-mist">{t.intro}</p>
        </div>

        <div ref={box} className="svc relative mt-14" onPointerMove={move}>
          <div ref={float} className="svc-float" aria-hidden="true">
            {PREVIEW.map((src, i) => (
              <img key={src} src={src} alt="" loading="lazy" decoding="async" className={i === open ? "is-on" : ""} />
            ))}
          </div>
          <ul>
            {t.items.map((s, i) => (
              <li key={s.title} className={`svc-row ${i === open ? "is-open" : ""}`} onPointerEnter={() => setOpen(i)}>
                <button type="button" className="svc-head" aria-expanded={i === open} onClick={() => setOpen(i)}>
                  <span className="display svc-title">{s.title}</span>
                  <svg className="svc-plus" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </button>
                <div className="svc-body">
                  <div>
                    <p className="text-mist leading-relaxed max-w-[40rem]">{s.text}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li key={p} className="svc-chip">{p}</li>
                      ))}
                    </ul>
                    <img src={PREVIEW[i]} alt="" loading="lazy" decoding="async" className="svc-mobile-img" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
