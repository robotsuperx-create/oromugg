"use client";

import { useState } from "react";
import type { Dict } from "@/i18n/dictionaries";


export function Services({ t }: { t: Dict["services"] }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="scroll-mt-16 bg-abyss">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h2 className="display text-[clamp(2.4rem,5vw,4.4rem)] text-snow">{t.heading}</h2>
          <p className="mt-5 text-lg text-mist">{t.intro}</p>
        </div>

        <div className="svc relative mt-14">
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
