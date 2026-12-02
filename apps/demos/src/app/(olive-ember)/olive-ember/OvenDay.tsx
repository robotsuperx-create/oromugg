"use client";
// The oven's day: a chalk-drawn temperature curve from lighting the fire at noon to the lamb that
// cooks overnight. Seven stops work as tabs (click, hover with a mouse, or arrow keys); the ember on
// the curve follows the chosen stop and the readings change with it. In Arabic and Darija the day runs
// right to left: the drawing is mirrored and the labels are placed on the mirrored side.
import { useEffect, useId, useRef, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { OVEN_DAY } from "./data";
import { nyClock } from "./service";

const W = 1200, H = 430;
const X0 = 18, X1 = 1182, Y0 = 368, Y1 = 52, HOURS = 13, TMAX = 520;
const x = (h: number) => X0 + (h / HOURS) * (X1 - X0);
const y = (t: number) => Y0 - (t / TMAX) * (Y0 - Y1);

// Hours after noon and °C. The stops in OVEN_DAY sit exactly on these points.
const BACK: [number, number][] = [[0, 20], [0.6, 95], [1.3, 215], [2.1, 315], [3, 390], [3.8, 445], [4.6, 478], [5.5, 485], [6.5, 482], [7.3, 474], [8, 455], [9.2, 446], [10.5, 430], [11.2, 362], [11.9, 288], [12.5, 240], [13, 214]];
const FRONT: [number, number][] = [[0, 20], [0.8, 52], [1.6, 98], [2.3, 146], [3, 190], [3.9, 226], [4.7, 246], [5.5, 250], [6.5, 252], [7.4, 262], [8, 300], [8.9, 296], [9.7, 280], [10.5, 265], [11.4, 214], [12.5, 165], [13, 152]];

/** A smooth line through the points (Catmull-Rom), with a slight wobble so it reads as drawn by hand. */
function chalk(points: [number, number][], seed: number) {
  const p = points.map(([h, t], i) => {
    const wob = i === 0 || i === points.length - 1 ? 0 : Math.sin(i * 12.9898 + seed) * 2.6;
    return [x(h), y(t) + wob] as const;
  });
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    const k = 0.18;
    d += ` C${(b[0] + (c[0] - a[0]) * k).toFixed(1)} ${(b[1] + (c[1] - a[1]) * k).toFixed(1)} ${(c[0] - (e[0] - b[0]) * k).toFixed(1)} ${(c[1] - (e[1] - b[1]) * k).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return { d, at: (h: number) => p[points.findIndex(([ph]) => ph === h)] };
}
const back = chalk(BACK, 1.7);
const front = chalk(FRONT, 4.2);
const AXIS: [number, string | Tx][] = [[0, { en: "noon", fr: "midi", ar: "الظهر", da: "الطناش" }], [3, "3"], [5.5, "5:30"], [8, "8"], [10.5, "10:30"], [12.5, { en: "past midnight", fr: "après minuit", ar: "بعد منتصف الليل", da: "من بعد نص الليل" }]];

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
export function OvenDay() {
  const { t, rtl } = useI18n();
  /** Mirrors an x position of the drawing for right-to-left pages. */
  const mx = (px: number) => (rtl ? W - px : px);
  /** Where a point of the drawing sits on the plot, for the markers laid over it. */
  const spot = ([px, py]: readonly [number, number]) => ({ left: pct(mx(px), W), top: pct(py, H) });
  const id = useId();
  const [sel, setSel] = useState(2);
  const [now, setNow] = useState<number | null>(null);
  const [drawn, setDrawn] = useState<"idle" | "armed" | "in">("idle");
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const stop = OVEN_DAY[sel];

  // On a phone the stops scroll sideways: keep the chosen one in view without moving the page.
  useEffect(() => {
    const row = list.current, tab = tabs.current[sel];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rtl) {
      const r = row.getBoundingClientRect(), b = tab.getBoundingClientRect();
      row.scrollBy({ left: b.left + b.width / 2 - (r.left + r.width / 2), behavior: reduce ? "auto" : "smooth" });
      return;
    }
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [sel, rtl]);

  useEffect(() => {
    // Where the oven is in its day right now, New York time (the chart runs noon to 1am).
    const c = nyClock();
    const h = c.minutes / 60 - 12;
    const hours = h < -11 ? h + 24 : h;
    if (hours >= 0 && hours <= HOURS) {
      setNow(hours);
      let nearest = 0;
      OVEN_DAY.forEach((s, i) => { if (s.h <= hours) nearest = i; });
      setSel(nearest);
    }
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.7) return;
    setDrawn("armed");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrawn("in"); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function onKey(e: React.KeyboardEvent) {
    const n = OVEN_DAY.length;
    const fwd = rtl ? "ArrowLeft" : "ArrowRight", back = rtl ? "ArrowRight" : "ArrowLeft";
    const next = e.key === fwd || e.key === "ArrowDown" ? (sel + 1) % n : e.key === back || e.key === "ArrowUp" ? (sel - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setSel(next);
    tabs.current[next]?.focus();
  }

  const at = back.at(stop.h);
  const filter = `${id}-chalk`;
  const clip = `${id}-lit`;
  const lit = drawn === "armed" ? 0 : (at[0] + 6) / W;

  return (
    <div className="oe-day-chart" ref={root} data-no-motion data-drawn={drawn}>
      <div className="oe-day-plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" direction="ltr" role="img" aria-label={t({
          en: "The oven's temperature through the day: it climbs from the fire being lit at noon to 480 degrees at the back by half past five, holds through service, and falls after last orders.",
          fr: "La température du four au fil de la journée : elle monte depuis l’allumage du feu à midi jusqu’à 480 degrés au fond vers dix-sept heures trente, tient pendant le service, puis retombe après les dernières commandes.",
          ar: "حرارة الفرن على مدار اليوم: ترتفع منذ إشعال النار عند الظهر لتبلغ 480 درجة في العمق عند الخامسة والنصف مساءً، وتثبت طوال الخدمة، ثم تنخفض بعد آخر الطلبات.",
          da: "السخانة ديال الفران طول النهار: كتطلع من ملي كتشعل العافية مع الطناش حتى كتوصل 480 درجة اللور مع الخمسة ونص، كتبقى ثابتة طول الخدمة، ومن بعد آخر الطلبات كتهبط.",
        })}>
          <defs>
            <filter id={filter} x="-2%" y="-10%" width="104%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
            </filter>
            <clipPath id={clip}><rect x="0" y="0" width={W} height={H} style={{ transform: `scaleX(${lit})` }} className="oe-day-clip" /></clipPath>
            <linearGradient id={`${id}-heat`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#d9551c" stopOpacity="0" /><stop offset="1" stopColor="#f29a2e" stopOpacity=".2" /></linearGradient>
          </defs>

          <g transform={rtl ? `matrix(-1 0 0 1 ${W} 0)` : undefined}>
          {/* service: doors at 17:30, last orders at 22:30 */}
          <rect x={x(5.5)} y={Y1 - 22} width={x(10.5) - x(5.5)} height={Y0 - Y1 + 22} fill="#efe6d2" opacity=".035" />

          <g filter={`url(#${filter})`} fill="none" strokeLinecap="round">
            {/* guides and axis, drawn like chalk */}
            <path d={`M${X0} ${y(480)} H${X1}`} stroke="#efe6d2" strokeOpacity=".2" strokeWidth="1.4" strokeDasharray="3 9" />
            <path d={`M${X0} ${y(250)} H${X1}`} stroke="#efe6d2" strokeOpacity=".2" strokeWidth="1.4" strokeDasharray="3 9" />
            <path d={`M${X0 - 8} ${Y0 + 2} H${X1 + 8}`} stroke="#efe6d2" strokeOpacity=".5" strokeWidth="1.8" />
            {AXIS.map(([h]) => <path key={h} d={`M${x(h)} ${Y0 - 5} V${Y0 + 9}`} stroke="#efe6d2" strokeOpacity=".5" strokeWidth="1.8" />)}
            {/* the two curves, dim for the whole day */}
            <path d={front.d} stroke="#efe6d2" strokeOpacity=".28" strokeWidth="2.4" strokeDasharray="1 7" />
            <path d={back.d} stroke="#efe6d2" strokeOpacity=".2" strokeWidth="3" />
          </g>

          {/* the day so far, lit */}
          <g clipPath={`url(#${clip})`}>
            <path d={`${back.d} V${Y0} H${X0} Z`} fill={`url(#${id}-heat)`} />
            <g filter={`url(#${filter})`} fill="none" strokeLinecap="round">
              <path d={back.d} stroke="#f29a2e" strokeWidth="4.2" />
              <path d={front.d} stroke="#efe6d2" strokeOpacity=".85" strokeWidth="2.6" strokeDasharray="1 7" />
            </g>
          </g>
          </g>

          <text className="oe-day-hand" x={mx((x(5.5) + x(10.5)) / 2)} y={Y1 - 30} textAnchor="middle">{t({ en: "service", fr: "service", ar: "وقت الخدمة", da: "وقت الخدمة" })}</text>

          <text className="oe-day-hand" x={mx(X1)} y={y(480) - 14} textAnchor={rtl ? "start" : "end"}>{t({ en: "480° at the back", fr: "480° au fond", ar: "480° في العمق", da: "480° اللور" })}</text>
          <text className="oe-day-hand oe-day-hand-dim" x={mx(X1)} y={y(250) - 14} textAnchor={rtl ? "start" : "end"}>{t({ en: "250° at the mouth", fr: "250° à l’entrée", ar: "250° عند الفوهة", da: "250° ف فم الفران" })}</text>
          {AXIS.map(([h, label]) => <text key={h} className="oe-day-hand oe-day-tick" x={mx(h > 12 ? X1 : x(h))} y={Y0 + 40} textAnchor={h === 0 ? (rtl ? "end" : "start") : h > 12 ? (rtl ? "start" : "end") : "middle"}>{t(label)}</text>)}
        </svg>

        {/* markers sit over the drawing so they stay round at any size */}
        <div className="oe-day-marks" aria-hidden="true">
          <span className="oe-day-guide" style={{ top: pct(y(480), H) }}>480°</span>
          <span className="oe-day-guide" style={{ top: pct(y(250), H) }}>250°</span>
          {OVEN_DAY.map((s, i) => <i key={s.time} className="oe-day-dot" data-lit={i <= sel || undefined} data-on={i === sel || undefined} style={spot(back.at(s.h))} />)}
          {now !== null && <span className="oe-day-now" style={{ left: pct(mx(x(now)), W), top: pct(Y0, H) }}>{t({ en: "now", fr: "maintenant", ar: "الآن", da: "دابا" })}</span>}
          <i className="oe-day-ember oe-day-ember-front" style={spot(front.at(stop.h))} />
          <i className="oe-day-ember" style={spot(at)} />
        </div>
      </div>

      <div className="oe-day-tabs" ref={list} role="tablist" aria-label={t({ en: "Stages of the oven's day", fr: "Les étapes de la journée du four", ar: "مراحل يوم الفرن", da: "المراحل ديال النهار ديال الفران" })} onKeyDown={onKey}>
        {OVEN_DAY.map((s, i) => (
          <button
            key={s.time}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === sel}
            aria-controls={`${id}-panel`}
            tabIndex={i === sel ? 0 : -1}
            data-past={i < sel || undefined}
            onClick={() => setSel(i)}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setSel(i); }}
          >
            <b>{s.time}</b>
            <span>{t(s.title)}</span>
          </button>
        ))}
      </div>

      <div className="oe-day-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${sel}`} tabIndex={0}>
        <div className="oe-day-what" key={sel}>
          <p className="oe-day-time"><b>{stop.time}</b><span>{t(stop.title)}</span></p>
          <p className="oe-day-text">{t(stop.text)}</p>
        </div>
        <dl className="oe-day-read">
          <div><dt>{t({ en: "Back of the oven", fr: "Au fond du four", ar: "عمق الفرن", da: "اللور ديال الفران" })}</dt><dd><Degrees value={stop.back} /></dd></div>
          <div><dt>{t({ en: "At the mouth", fr: "À l’entrée", ar: "عند الفوهة", da: "ف فم الفران" })}</dt><dd><Degrees value={stop.front} /></dd></div>
          <div className="oe-day-cooking"><dt>{t({ en: "On the floor", fr: "Sur la sole", ar: "على أرضية الفرن", da: "فوق الأرضية" })}</dt><dd>{stop.cooking.map((x) => t(x)).join(" · ")}</dd></div>
        </dl>
      </div>
    </div>
  );
}

/** A reading that rolls to its new value when the stop changes. */
function Degrees({ value }: { value: number }) {
  const { t } = useI18n();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { from.current = value; setShown(value); return; }
    const start = from.current, t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 420);
      const v = Math.round(start + (value - start) * (1 - Math.pow(1 - k, 3)));
      from.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <><span aria-hidden="true" dir="ltr">{shown}°C</span><span className="oe-sr">{t({ en: `${value} degrees Celsius`, fr: `${value} degrés Celsius`, ar: `${value} درجة مئوية`, da: `${value} درجة` })}</span></>;
}
