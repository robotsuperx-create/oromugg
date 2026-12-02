"use client";
import { useEffect, useRef, useState } from "react";
import { Shader } from "@/kit/cine";
import { useI18n } from "@/kit/i18n/client";
import { DAY } from "./data";
import { RIDGES } from "./scene";

/** The sun's arc across the stage: a half ellipse, with the sun at `day` (0 dawn, 1 dusk). */
const ARC = { cx: 300, cy: 300, rx: 270, ry: 250 };
const onArc = (day: number): [number, number] => [ARC.cx - ARC.rx * Math.cos(Math.PI * day), ARC.cy - ARC.ry * Math.sin(Math.PI * day)];

/**
 * A day at Halden. The mountain scene stays on screen while the three moments scroll past it;
 * the step in view sets the time of day the shader renders, so the light moves from dawn to dusk,
 * and the sun climbs and falls along the dial on the right.
 */
export function Story() {
  const { t, rtl } = useI18n();
  // the sun rises on the side the page starts from: left in English and French, right in Arabic and Darija
  const mx = (x: number) => (rtl ? 2 * ARC.cx - x : x);
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [day, setDay] = useState(DAY[0].day);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-i]")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        setStep(Number(e.target.getAttribute("data-i") ?? 0));
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // ease the time of day towards the step's value so the light moves, rather than jumping
  useEffect(() => {
    const target = DAY[step].day;
    let raf = 0;
    const tick = () => {
      setDay((d) => {
        const next = d + (target - d) * 0.06;
        if (Math.abs(target - next) > 0.002) raf = requestAnimationFrame(tick);
        return Math.abs(target - next) > 0.002 ? next : target;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const [sx0, sy] = onArc(day);
  const sx = mx(sx0);
  return (
    <section ref={root} className="cn-story hd-day" id="day" data-step={step} aria-labelledby="day-title">
      <div className="cn-story-stage hd-stage" aria-hidden="true">
        <Shader frag={RIDGES} params={[day, 0, 0, 0]} dpr={1.5} scale={0.8} still={30} />
        <div className="hd-stage-fade" />
        <div className="hd-dial">
          <svg viewBox="0 0 600 340" direction="ltr">
            <path className="hd-dial-arc" d={`M${ARC.cx - ARC.rx} ${ARC.cy}A${ARC.rx} ${ARC.ry} 0 0 1 ${ARC.cx + ARC.rx} ${ARC.cy}`} />
            <path className="hd-dial-horizon" d="M0 300H600" />
            {DAY.map((s, i) => {
              const [x0, y] = onArc(s.day);
              const x = mx(x0);
              return (
                <g key={s.time} className="hd-dial-mark" data-on={i === step || undefined}>
                  <circle cx={x} cy={y} r="4" />
                  <text x={x} y={i === 1 ? y - 18 : ARC.cy + 24} textAnchor="middle">{s.time}</text>
                </g>
              );
            })}
            <circle className="hd-dial-halo" cx={sx} cy={sy} r="26" />
            <circle className="hd-dial-sun" cx={sx} cy={sy} r="9" />
          </svg>
          <p className="hd-clock">{DAY[step].time}</p>
        </div>
      </div>
      <div className="cn-story-steps hd-steps">
        <header className="hd-day-head">
          <p className="hd-mono hd-eyebrow">{t({ en: "A day at Halden", fr: "Une journée à Halden", ar: "يوم في Halden", da: "نهار ف Halden" })}</p>
          <h2 id="day-title">{t({
            en: <>Nothing to plan. <em>Three things to do.</em></>,
            fr: <>Rien à prévoir. <em>Trois choses à faire.</em></>,
            ar: <>لا شيء لتخطّط له. <em>ثلاثة أشياء لتفعلها.</em></>,
            da: <>والو باش توجّد. <em>تلاتة ديال الحوايج باش ديرهم.</em></>,
          })}</h2>
        </header>
        {DAY.map((s, i) => (
          <div key={s.time} className="cn-story-step" data-i={i}>
            <div className="hd-step">
              <p className="hd-mono hd-step-time"><span>{String(i + 1).padStart(2, "0")}</span> {s.time}</p>
              <h3>{t(s.title)}</h3>
              <p className="hd-step-text">{t(s.text)}</p>
              <ul className="hd-step-detail">{t(s.detail).map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
