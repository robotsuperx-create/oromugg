"use client";
import { useEffect, useRef, useState } from "react";
import { Shader } from "@/kit/cine";
import { useI18n } from "@/kit/i18n/client";
import { NOTES } from "./data";
import { SILK } from "./scene";

/**
 * How a scent unfolds on skin. The silk stays on screen while three moments scroll past it; the
 * moment in view sets the scent parameter, so the cloth turns from amber to rose to vetiver, and
 * the clock on the right shows how long the perfume has been worn.
 */
export function Story() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-i]")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setStep(Number(e.target.getAttribute("data-i") ?? 0));
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  const now = NOTES[step] ?? NOTES[0];
  return (
    <section ref={root} className="cn-story nr-story" id="notes" data-step={step} aria-labelledby="notes-title" data-no-motion>
      <div className="cn-story-stage nr-stage" aria-hidden="true">
        <Shader frag={SILK} params={[now.scent, 0, 0, 0]} dpr={1.25} still={30} />
        <div className="nr-stage-veil" />
        <div className="nr-clock">
          <p className="nr-clock-time" key={now.clock}><bdi dir="ltr">{now.clock}</bdi></p>
          <p className="nr-mono">{t(now.clockLabel)}</p>
          <ol className="nr-clock-rail">
            {NOTES.map((n, i) => <li key={n.n} data-on={i <= step || undefined} data-now={i === step || undefined}><span>{t(n.tick)}</span></li>)}
          </ol>
        </div>
      </div>
      <div className="cn-story-steps nr-steps">
        <header className="nr-story-head">
          <p className="nr-mono nr-eyebrow">{t({ en: "On skin", fr: "Sur la peau", ar: "على البشرة", da: "على الجلد" })}</p>
          <h2 id="notes-title">{t({ en: <>A perfume is three scents, <em>one after another.</em></>, fr: <>Un parfum, ce sont trois parfums, <em>l’un après l’autre.</em></>, ar: <>العطر ثلاثة عطور، <em>واحد تلو الآخر.</em></>, da: <>العطر هو تلاتة ديال العطور، <em>واحد من بعد الآخر.</em></> })}</h2>
        </header>
        {NOTES.map((s, i) => (
          <div key={s.n} className="cn-story-step nr-story-step" data-i={i}>
            <div className="nr-step" data-now={i === step || undefined}>
              <p className="nr-mono nr-step-kicker"><b>{s.n}</b> {t(s.kicker)}</p>
              <h3>{t(s.title)}</h3>
              <p className="nr-step-text">{t(s.text)}</p>
              <ul className="nr-step-mats">{t(s.materials).map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
