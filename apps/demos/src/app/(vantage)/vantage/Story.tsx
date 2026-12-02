"use client";
import { useEffect, useRef, useState } from "react";
import { Shader } from "@/kit/cine";
import { useI18n } from "@/kit/i18n/client";
import { STEPS } from "./data";
import { LIMB } from "./scene";

/**
 * Tasking in three steps. The planet and the orbital diagram stay on screen while the steps scroll
 * past; each step turns the terminator further into day, lights its part of the diagram and moves
 * the rail. The steps are ordinary content, so nothing here depends on the pinning to be read.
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
      for (const e of entries) if (e.isIntersecting) setStep(Number(e.target.getAttribute("data-i") ?? 0));
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  const day = [0.08, 0.5, 1][step] ?? 0;
  return (
    <section ref={root} className="cn-story vt-story" id="tasking" data-step={step} aria-labelledby="tasking-title">
      <div className="cn-story-stage vt-stage" aria-hidden="true" data-no-motion>
        <Shader frag={LIMB} params={[day, 0, 0, 0]} dpr={1} scale={0.8} still={4} />
        <svg className="vt-diagram" viewBox="0 0 600 600" direction="ltr">
          <defs>
            <linearGradient id="vt-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#39d6ff" stopOpacity=".9" /><stop offset="1" stopColor="#39d6ff" stopOpacity="0" /></linearGradient>
          </defs>
          <g className="vt-dg vt-dg-task">
            <path d="M300 300 m-120 0 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0" className="vt-dg-ring" />
            <polygon points="262,270 340,262 350,326 284,342" className="vt-dg-aoi" />
            <g className="vt-dg-vert"><circle cx="262" cy="270" r="4" /><circle cx="340" cy="262" r="4" /><circle cx="350" cy="326" r="4" /><circle cx="284" cy="342" r="4" /></g>
            <path d="M348 300 H436" className="vt-dg-lead" />
            <text x="444" y="297" className="vt-dg-label">{t({ en: "AREA OF INTEREST", fr: "ZONE D’INTÉRÊT", ar: "منطقة الاهتمام", da: "المنطقة" })}</text>
            <text x="444" y="314" className="vt-dg-label vt-dg-ok">{t({ en: "25 KM² · 4 VERTICES", fr: "25 KM² · 4 SOMMETS", ar: "25 كم² · 4 رؤوس", da: "25 كم² · 4 راسات" })}</text>
          </g>
          <g className="vt-dg vt-dg-capture">
            <path d="M80 140 Q 300 60 520 140" className="vt-dg-track" pathLength={100} />
            <polygon points="300,96 300,96 245,300 355,300" fill="url(#vt-beam)" className="vt-dg-cone" />
            <g className="vt-dg-sat"><rect x="288" y="88" width="24" height="12" rx="2" /><rect x="256" y="91" width="28" height="6" rx="1" /><rect x="316" y="91" width="28" height="6" rx="1" /></g>
            <text x="300" y="56" textAnchor="middle" className="vt-dg-label">{t({ en: "PASS 4417 · SLEW 11.2° · 30 CM", fr: "PASSAGE 4417 · DÉPOINTAGE 11,2° · 30 CM", ar: "المرور 4417 · ميل ⁦11.2°⁩ · 30 سم", da: "الدوزة 4417 · ميلان ⁦11.2°⁩ · 30 سم" })}</text>
          </g>
          <g className="vt-dg vt-dg-deliver">
            <path d="M300 300 L 300 470" className="vt-dg-link" pathLength={100} />
            <rect x="168" y="470" width="264" height="76" rx="8" className="vt-dg-box" />
            <text x="300" y="502" textAnchor="middle" className="vt-dg-label">S3://YOUR-BUCKET/</text>
            <text x="300" y="526" textAnchor="middle" className="vt-dg-label vt-dg-ok">{t({ en: "ORTHO · CLOUD MASK · CHANGE FLAGS", fr: "ORTHO · MASQUE NUAGES · CHANGEMENTS", ar: "تصحيح · قناع الغيوم · علامات التغيير", da: "تصحيح · قناع السحاب · علامات التغيير" })}</text>
          </g>
        </svg>
        <div className="vt-stage-fade" />
        <ol className="vt-rail vt-mono">
          {STEPS.map((s, i) => <li key={s.n} data-on={i === step || undefined} data-done={i < step || undefined}><b>{s.n}</b>{t(s.title)}</li>)}
        </ol>
      </div>
      <div className="cn-story-steps vt-steps">
        {STEPS.map((s, i) => (
          <div key={s.n} className="cn-story-step" data-i={i}>
            {i === 0 && (
              <div className="vt-steps-head">
                <p className="vt-mono vt-eyebrow"><span className="vt-dot" />{t({ en: "Tasking", fr: "Programmation", ar: "التكليف", da: "البرمجة" })}</p>
                <h2 id="tasking-title">{t({ en: "From a polygon to pixels in your bucket.", fr: "D’un polygone aux pixels dans votre bucket.", ar: "من مضلّع إلى بكسلات في حاويتك.", da: "من مضلّع حتى لپيكسلات ف الباكيت ديالك." })}</h2>
              </div>
            )}
            <div className="vt-step">
              <p className="vt-mono vt-step-n"><b>{s.n}</b> / 03</p>
              <h3>{t(s.title)}</h3>
              <p className="vt-step-text">{t(s.text)}</p>
              <dl className="vt-step-log">
                {s.log.map(([k, v]) => <div key={k.en}><dt className="vt-mono">{t(k)}</dt><dd>{t(v)}</dd></div>)}
              </dl>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
