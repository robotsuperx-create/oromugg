"use client";
import { useEffect, useRef } from "react";
import { useI18n } from "@/kit/i18n/client";
import { STILLS } from "./data";
import { Still } from "./media";

/** Plays the hero loop only for people who have not asked for less motion, and only while it is on screen. */
export function HeroPlay() {
  useEffect(() => {
    const v = document.querySelector<HTMLVideoElement>("[data-hero-video]");
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return null;
}

/**
 * The page's one scroll scene. The serum stands in its eclipse; as you scroll, a disc of daylight
 * opens from the disc behind the bottle until it fills the screen and the page turns from night to
 * day. The night copy sits under the disc, the day copy inside it, so the light itself reveals it.
 * Without scroll-linked motion the two halves are simply stacked.
 */
export function Eclipse() {
  const { t } = useI18n();
  const box = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current, st = stage.current;
    if (!el || !st || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.live = "";
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (span || 1)));
      st.style.setProperty("--p", p.toFixed(4));
      st.dataset.phase = p > 0.55 ? "day" : "night";
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); delete el.dataset.live; };
  }, []);
  return (
    <section className="ln-eclipse" ref={box} aria-labelledby="ecl-title">
      <div className="ln-ecl-stage" ref={stage} data-phase="night">
        <div className="ln-ecl-night">
          <figure className="ln-ecl-photo">
            <Still id="s10" alt={t(STILLS.s10.alt)} sizes="(min-width: 900px) 40vw, 80vw" />
          </figure>
          <p className="ln-ecl-word" aria-hidden="true" dir="ltr">Noire</p>
          <div className="ln-ecl-copy">
            <h2 id="ecl-title">{t({ en: "At night, skin repairs.", fr: "La nuit, la peau se répare.", ar: "في الليل، تُصلح البشرة نفسها.", da: "فالليل، البشرة كتصلح راسها." })}</h2>
            <p>{t({
              en: "The serum is made for the dark: three drops, then sleep. It works while nothing else asks anything of your skin.",
              fr: "Le sérum est fait pour l’obscurité : trois gouttes, puis le sommeil. Il agit quand plus rien ne sollicite la peau.",
              ar: "السيروم مصنوع للعتمة: ثلاث قطرات، ثم النوم. يعمل حين لا يطلب شيء آخر من بشرتك أيّ شيء.",
              da: "السيروم مصاوب للظلمة: تلاتة ديال القطرات، ومن بعد النعاس. كيخدم ملي حتى حاجة ما كتطلب شي حاجة من البشرة ديالك.",
            })}</p>
          </div>
        </div>
        <div className="ln-ecl-day" data-phase="day">
          <p className="ln-ecl-word" aria-hidden="true" dir="ltr">Lumière</p>
          <div className="ln-ecl-copy">
            <h2>{t({ en: "By day, it defends.", fr: "Le jour, elle se défend.", ar: "في النهار، تُدافع عن نفسها.", da: "فالنهار، كتدافع على راسها." })}</h2>
            <p>{t({
              en: "Morning is for cleansing, protecting and colour: a gel that rinses to nothing, a cream that holds the city off, a red that stays through dinner.",
              fr: "Le matin, on nettoie, on protège, on colore : un gel qui se rince sans trace, une crème qui tient la ville à distance, un rouge qui tient jusqu’au dîner.",
              ar: "الصباح للتنظيف والحماية واللون: جل يُشطف دون أثر، وكريم يُبقي المدينة بعيدًا، وأحمر يصمد حتى العشاء.",
              da: "الصباح للتنقية، الحماية واللون: جيل كيتشلل بلا أثر، كريمة كتبعّد المدينة، وحمر كيبقى حتى للعشا.",
            })}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
