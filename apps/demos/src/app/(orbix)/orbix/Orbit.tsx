"use client";
import { useEffect, useRef } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { Pic, PhoneBack } from "./Art";
import { BASE, COPY, bySlug, type Product } from "./data";

const RING = ["halo-case", "puck-charger", "brick-power-bank", "pebble-earbuds", "arm-mount", "lens-kit", "cord"].map((s) => bySlug(s) as Product);
/** Where each photograph is cropped inside its round window. */
const FOCUS: Record<string, string> = { "arm-mount": "63% 50%", "brick-power-bank": "50% 60%", cord: "30% 50%", "halo-case": "50% 50%", "pebble-earbuds": "50% 55%" };

/**
 * Snap easing: the ring rests on each product, then jumps to the next one, as a magnet would.
 * f is the fraction of the way between two products.
 */
const snap = (f: number) => {
  const a = 0.3, b = 0.7;
  if (f <= a) return 0;
  if (f >= b) return 1;
  const x = (f - a) / (b - a);
  return x * x * (3 - 2 * x);
};

/** Position of moon i when the ring has turned by r steps. The front of the orbit is at the bottom. */
function place(i: number, r: number, n: number) {
  const th = ((i - r) / n) * Math.PI * 2 + Math.PI / 2;
  const depth = Math.sin(th); // 1 = nearest
  return {
    x: 50 + Math.cos(th) * 44,
    y: 50 + Math.sin(th) * 25,
    s: 0.5 + 0.5 * ((depth + 1) / 2),
    z: Math.round((depth + 1) * 50),
    o: 0.35 + 0.65 * ((depth + 1) / 2),
  };
}

const style = (p: ReturnType<typeof place>) => ({ transform: `translate(-50%, -50%) translate3d(0,0,0)`, left: `${p.x}%`, top: `${p.y}%`, scale: `${p.s}`, zIndex: p.z, opacity: p.o });

/**
 * The signature scene. A phone hangs in the middle of a cobalt stage and the range orbits it; each
 * product's copy scrolls past on the side, and the ring clicks round to bring that product to the
 * front. With reduced motion the stage is left out and each step shows its own photograph.
 */
export function Orbit() {
  const { t, money } = useI18n();
  const root = useRef<HTMLElement>(null);
  const moons = useRef<(HTMLDivElement | null)[]>([]);
  const n = RING.length;

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const steps = [...el.querySelectorAll<HTMLElement>(".ox-step")];
    let raf = 0, last = -1;
    const frame = () => {
      raf = 0;
      const mid = innerHeight / 2;
      // progress: 0 when the first step is centred, n-1 when the last one is
      const first = steps[0].getBoundingClientRect(), lastR = steps[n - 1].getBoundingClientRect();
      const a = first.top + first.height / 2, b = lastR.top + lastR.height / 2;
      const p = Math.min(n - 1, Math.max(0, ((mid - a) / (b - a || 1)) * (n - 1)));
      const r = Math.floor(p) + snap(p - Math.floor(p));
      if (Math.abs(r - last) < 0.0005) return;
      last = r;
      const front = Math.round(r) % n;
      moons.current.forEach((m, i) => {
        if (!m) return;
        Object.assign(m.style, style(place(i, r, n)));
        m.toggleAttribute("data-front", i === front && Math.abs(r - Math.round(r)) < 0.02);
      });
      el.style.setProperty("--turn", `${(r / n) * -360}deg`);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    kick();
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", kick); removeEventListener("resize", kick); };
  }, [n]);

  return (
    <section ref={root} className="ox-orbit" id="range" aria-labelledby="orbit-title" data-no-motion>
      <div className="ox-orbit-stage" aria-hidden="true">
        <div className="ox-sky">
          <svg className="ox-sky-path" viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="50" cy="50" rx="44" ry="25" /></svg>
          <div className="ox-core"><PhoneBack layout="disc" /></div>
          {RING.map((p, i) => (
            <div key={p.slug} ref={(e) => { moons.current[i] = e; }} className="ox-moon" style={style(place(i, 0, n))} data-front={i === 0 || undefined}>
              {p.shot && <span className="ox-moon-img" style={{ ["--focus" as string]: FOCUS[p.slug] ?? "50% 50%" }}><Pic id={p.shot} alt="" sizes="(max-width: 860px) 40vw, 20vw" /></span>}
              <span className="ox-moon-tag">{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ox-steps">
        <header className="ox-orbit-head">
          <h2 id="orbit-title">{t({ en: "Seven things, one magnet ring.", fr: "Sept objets, un seul anneau d’aimants.", ar: "سبعة أشياء، وحلقة مغناطيس واحدة.", da: "سبعة ديال الحوايج، وحلقة مغناطيس وحدة." })}</h2>
          <p>{t({ en: "Every Orbix piece finds the same ring on the back of your phone. Scroll, and the range comes round one at a time.", fr: "Chaque pièce Orbix trouve le même anneau au dos de votre téléphone. Faites défiler : la gamme passe devant, une pièce à la fois.", ar: "كل قطعة من Orbix تجد الحلقة نفسها على ظهر هاتفك. مرّر، وستمرّ المجموعة أمامك قطعةً قطعة.", da: "كل حاجة من Orbix كتلقى نفس الحلقة فظهر التيليفون ديالك. نزل، والحوايج غادي يدوزو قدامك وحدة بوحدة." })}</p>
        </header>
        <ol className="ox-steplist">
          {RING.map((p) => (
            <li key={p.slug} className="ox-step">
              <article className="ox-step-card" aria-labelledby={`orbit-${p.slug}`}>
                {p.shot && <span className="ox-step-pic" style={{ ["--focus" as string]: FOCUS[p.slug] ?? "50% 50%" }}><Pic id={p.shot} alt={t(p.alt)} sizes="90vw" /></span>}
                <p className="ox-step-kind">{t(p.kind)}</p>
                <h3 id={`orbit-${p.slug}`}>{p.name}</h3>
                <p className="ox-step-line">{t(p.line)}</p>
                <p className="ox-step-fig"><b dir="ltr">{p.figure.value}</b> <span>{t(p.figure.label)}</span></p>
                <p className="ox-step-buy">
                  <span>{p.options?.list.some((o) => o.price && o.price !== p.price) ? t({ en: "from ", fr: "dès ", ar: "ابتداءً من ", da: "من " }) : ""}{money(Math.min(p.price, ...(p.options?.list.map((o) => o.price ?? p.price) ?? [])), "EUR")}</span>
                  <Link href={`${BASE}/shop/${p.slug}`} className="ox-btn ox-btn-ghost" data-magnetic>{t(COPY.see)}<span className="ox-sr"> — {p.name}</span></Link>
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
