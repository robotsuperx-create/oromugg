"use client";
import { useEffect, useRef, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { LineCar } from "./Car";
import { BASE, MODELS } from "./data";

/**
 * "Every Vantor begins as one line": a pinned scene where scrolling draws each car's line in turn.
 * The drawing is the scroll position (stroke-dashoffset from a CSS variable), so stopping the page stops the pen.
 * Under reduced motion the three drawings simply stack, complete.
 */
export function Lines() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      const n = MODELS.length;
      const seg = Math.min(n - 1, Math.floor(p * n));
      el.querySelectorAll<HTMLElement>("[data-car]").forEach((c, i) => {
        const local = Math.min(1, Math.max(0, p * n - i));
        c.style.setProperty("--d", (Math.min(1, local / 0.7)).toFixed(4));
      });
      setActive(seg);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="vm-lines" ref={root} aria-labelledby="vm-lines-title">
      <div className="vm-lines-stage">
        <div className="vm-lines-copy">
          <h2 id="vm-lines-title">{t({ en: "Every Vantor begins as one line.", fr: "Chaque Vantor commence par une ligne.", ar: "كل سيارة فانتور تبدأ بخطّ واحد.", da: "كل Vantor كتبدا بخط واحد." })}</h2>
          <p>{t({
            en: "Before clay, before metal, a designer draws the car in one stroke without lifting the pen. If the line does not hold, the car is not built.",
            fr: "Avant la glaise, avant le métal, un designer dessine la voiture d’un seul trait, sans lever le crayon. Si la ligne ne tient pas, la voiture n’est pas construite.",
            ar: "قبل الطين وقبل المعدن، يرسم المصمّم السيارة بضربة واحدة دون أن يرفع القلم. إن لم يصمد الخط، لا تُصنع السيارة.",
            da: "قبل الطين وقبل المعدن، المصمّم كيرسم الطوموبيل بضربة وحدة بلا ما يهز القلم. إلا ما وقفش الخط، الطوموبيل ما كتتصاوبش.",
          })}</p>
          <ul className="vm-lines-list">
            {MODELS.map((m, i) => (
              <li key={m.id} data-on={i === active || undefined}>
                <Link href={`${BASE}/models/${m.id}`}><span className="vm-lines-name" dir="ltr">{m.name}</span><span className="vm-lines-say">{t(m.line)}</span></Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="vm-lines-draw">
          {MODELS.map((m, i) => (
            <div key={m.id} className="vm-lines-car" data-car data-on={i === active || undefined}>
              <LineCar model={m.id} label={t({ en: `Line drawing of the ${m.name}`, fr: `Dessin au trait de la ${m.name}`, ar: `رسم خطّي لسيارة ${m.name}`, da: `رسمة بالخط ديال ${m.name}` })} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
