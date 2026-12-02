"use client";
import { useEffect, useRef } from "react";
import { useI18n } from "@/kit/i18n/client";
import { STEPS } from "./data";

/** A gear outline: N trapezoid teeth between root radius r and tip radius R. */
function gear(cx: number, cy: number, R: number, r: number, N: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / N;
  for (let i = 0; i < N; i++) {
    const a = i * step;
    for (const [k, rad] of [[0, r], [0.22, R], [0.5, R], [0.72, r]] as const) {
      const t = a + step * k;
      pts.push(`${(cx + rad * Math.cos(t)).toFixed(1)} ${(cy + rad * Math.sin(t)).toFixed(1)}`);
    }
  }
  return `M${pts.join(" L")}Z`;
}

/** An Archimedean spiral, for the mainspring and the hairspring. */
function spiral(cx: number, cy: number, r0: number, r1: number, turns: number) {
  const n = Math.round(turns * 48);
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * turns * Math.PI * 2;
    const r = r0 + (r1 - r0) * (i / n);
    pts.push(`${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];

const BARREL = gear(290, 320, 126, 116, 36);
const SPRING = spiral(290, 320, 14, 104, 5.5);
const HAIR = spiral(725, 300, 6, 48, 4);
const BRIDGE = "M560 120 C 640 110, 700 170, 760 160 L 790 190 L 780 420 C 720 450, 640 430, 580 460 L 540 430 L 530 150 Z";
const WHEELS = [
  { cx: 500, cy: 250, R: 78, r: 66, n: 24, spokes: 5, cls: "fr-gear-1" },
  { cx: 600, cy: 380, R: 54, r: 44, n: 16, spokes: 4, cls: "fr-gear-2" },
  { cx: 405, cy: 400, R: 40, r: 32, n: 12, spokes: 3, cls: "fr-gear-3" },
];
const MONO = { fontFamily: "var(--mono)", letterSpacing: ".08em", textTransform: "uppercase" as const };

function Screw({ x, y, r = 5.5, turn = 30 }: { x: number; y: number; r?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <circle r={r + 1.4} fill="rgba(0,0,0,.55)" />
      <circle r={r} fill="url(#fr-blue)" />
      <path d={`M${-r + 0.8} 0H${r - 0.8}`} stroke="rgba(5,8,16,.85)" strokeWidth="1.3" />
    </g>
  );
}

function Jewel({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 4.2} fill="url(#fr-brass)" />
      <circle r={r + 1} fill="#1a0507" />
      <circle r={r} fill="url(#fr-ruby)" />
      <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.24} fill="#fff" opacity=".7" />
    </g>
  );
}

/**
 * The calibre stays on screen while three steps scroll past. The step in view sets data-step on the
 * section; CSS moves the drawing so that step's part fills the stage, lights it and dims the rest.
 */
export function Story() {
  const { t } = useI18n();
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>(".cn-story-step")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) el.setAttribute("data-step", e.target.getAttribute("data-i") ?? "0");
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
    // the wheels only turn while the calibre is on screen
    const live = new IntersectionObserver(([e]) => el.toggleAttribute("data-live", e.isIntersecting), { rootMargin: "120px" });
    live.observe(el);
    return () => { io.disconnect(); live.disconnect(); };
  }, []);
  return (
    <section ref={root} className="cn-story fr-story" id="movement" data-step="0" aria-labelledby="mv-title">
      <div className="cn-story-stage fr-stage" aria-hidden="true">
        <svg className="fr-movement" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <pattern id="fr-cotes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
              <rect width="13" height="26" fill="rgba(232,220,196,.055)" />
              <rect x="13" width="1" height="26" fill="rgba(232,220,196,.09)" />
            </pattern>
            <pattern id="fr-perlage" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="9.6" fill="none" stroke="rgba(232,220,196,.06)" />
              <circle cx="0" cy="0" r="9.6" fill="none" stroke="rgba(232,220,196,.045)" />
              <circle cx="20" cy="0" r="9.6" fill="none" stroke="rgba(232,220,196,.045)" />
              <circle cx="0" cy="20" r="9.6" fill="none" stroke="rgba(232,220,196,.045)" />
              <circle cx="20" cy="20" r="9.6" fill="none" stroke="rgba(232,220,196,.045)" />
            </pattern>
            <radialGradient id="fr-plate" cx=".5" cy=".45" r=".7"><stop offset="0" stopColor="#1a1611" /><stop offset="1" stopColor="#070707" /></radialGradient>
            <linearGradient id="fr-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6cf9a" /><stop offset=".5" stopColor="#9c7d46" /><stop offset="1" stopColor="#d9bd82" /></linearGradient>
            <linearGradient id="fr-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6f9fe6" /><stop offset=".5" stopColor="#2c5cb0" /><stop offset="1" stopColor="#152f66" /></linearGradient>
            <radialGradient id="fr-ruby" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#f0586a" /><stop offset=".6" stopColor="#a8172b" /><stop offset="1" stopColor="#5c0812" /></radialGradient>
            <path id="fr-bridge-line" d="M574 153 C 642 146, 700 200, 756 191" />
          </defs>
          <rect width="1000" height="600" fill="url(#fr-plate)" />

          <g className="fr-mv">
            <circle cx="500" cy="300" r="372" fill="#0c0a08" stroke="rgba(232,220,196,.14)" strokeWidth="1.2" />
            <circle cx="500" cy="300" r="372" fill="url(#fr-perlage)" />
            <circle cx="500" cy="300" r="356" fill="none" stroke="rgba(232,220,196,.07)" strokeWidth="1" strokeDasharray="2 9" />

            <g className="fr-part fr-part-barrel">
              <path d={BARREL} fill="url(#fr-brass)" opacity=".94" />
              <circle cx="290" cy="320" r="112" fill="#0d0b09" />
              <circle cx="290" cy="320" r="108" fill="none" stroke="rgba(232,220,196,.1)" />
              <path className="fr-spring" d={SPRING} fill="none" stroke="#c9a961" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="290" cy="320" r="11" fill="url(#fr-brass)" />
              <path d="M283 320H297" stroke="rgba(0,0,0,.6)" strokeWidth="2" />
              <g transform="translate(372 226)">
                <circle r="21" fill="rgba(0,0,0,.5)" />
                <circle r="19" fill="url(#fr-brass)" />
                {[0, 72, 144, 216, 288].map((a) => { const [x, y] = polar(0, 0, 19, a); return <circle key={a} cx={x.toFixed(1)} cy={y.toFixed(1)} r="6.6" fill="#0d0b09" />; })}
                <circle r="4" fill="#0d0b09" /><circle r="1.6" fill="url(#fr-blue)" />
              </g>
              <g className="fr-note" style={{ ...MONO, fontSize: "4.7px" }} fill="#e6cf9a" stroke="#e6cf9a">
                <path d="M164 176H416M164 171V181M416 171V181" strokeWidth=".5" fill="none" opacity=".7" />
                <text x="290" y="170" textAnchor="middle" stroke="none">{t({ en: "Barrel · Ø 12.4 mm", fr: "Barillet · Ø 12,4 mm", ar: "البرميل · Ø 12.4 مم", da: "البرميل · Ø 12.4 ملم" })}</text>
                <path d="M394 226H400" strokeWidth=".5" fill="none" opacity=".7" />
                <text x="403" y="227.7" stroke="none">{t({ en: "Stopwork", fr: "Arrêtage", ar: "نظام الإيقاف", da: "التوقيف" })}</text>
                <text x="290" y="468" textAnchor="middle" stroke="none" opacity=".8">{t({ en: "Mainspring · 0.11 × 480 mm", fr: "Ressort · 0,11 × 480 mm", ar: "النابض الرئيسي · 0.11 × 480 مم", da: "الزمبرك · 0.11 × 480 ملم" })}</text>
              </g>
            </g>

            <g className="fr-part fr-part-train">
              {WHEELS.map((w) => (
                <g key={w.cls}>
                  <g className={`fr-gear ${w.cls}`} style={{ transformOrigin: `${w.cx}px ${w.cy}px` }}>
                    <path d={gear(w.cx, w.cy, w.R, w.r, w.n)} fill="url(#fr-brass)" />
                    <circle cx={w.cx} cy={w.cy} r={w.r - 9} fill="#0d0b09" />
                    {Array.from({ length: w.spokes }, (_, i) => { const [x, y] = polar(w.cx, w.cy, w.r - 6, (i * 360) / w.spokes + 18); return <path key={i} d={`M${w.cx} ${w.cy}L${x.toFixed(1)} ${y.toFixed(1)}`} stroke="url(#fr-brass)" strokeWidth={w.R / 9} strokeLinecap="round" />; })}
                    <circle cx={w.cx} cy={w.cy} r={w.R / 5.2} fill="url(#fr-brass)" />
                  </g>
                  <circle cx={w.cx} cy={w.cy} r={w.R / 11} fill="#0d0b09" />
                  <circle cx={w.cx} cy={w.cy} r={w.R / 26} fill="url(#fr-blue)" />
                </g>
              ))}
            </g>

            <g className="fr-part fr-part-bridge">
              <path d={BRIDGE} fill="rgba(0,0,0,.4)" transform="translate(4 7)" />
              <path d={BRIDGE} fill="#231d14" stroke="rgba(232,220,196,.3)" strokeWidth="1.2" />
              <path d={BRIDGE} fill="rgba(201,169,97,.1)" />
              <path d={BRIDGE} fill="url(#fr-cotes)" />
              <path d={BRIDGE} className="fr-bevel" fill="none" stroke="#e6cf9a" strokeWidth="2.6" strokeLinejoin="round" />
              <text fontSize="10" fontStyle="italic" fill="#e6cf9a" opacity=".78" style={{ fontFamily: "var(--display)" }}>
                <textPath href="#fr-bridge-line" startOffset="3%">Ferrand &amp; Co. · Le Sentier · 27 rubis</textPath>
              </text>
              <Screw x={560} y={150} turn={24} /><Screw x={768} y={192} turn={-40} /><Screw x={590} y={438} turn={70} />
              <Jewel x={600} y={380} /><Jewel x={668} y={236} r={4.4} />
              <g className="fr-note" style={{ ...MONO, fontSize: "5.4px" }} fill="#e6cf9a" stroke="#e6cf9a">
                <circle cx="532.6" cy="286" r="1.7" stroke="none" /><path d="M534 286H552" strokeWidth=".5" fill="none" opacity=".7" />
                <text x="556" y="284.6" stroke="none">Anglage</text>
                <text x="556" y="292.6" stroke="none" opacity=".75">{t({ en: "45°, by file", fr: "45°, à la lime", ar: "45°، بالمبرد", da: "45°، بالليمة" })}</text>
                <path d="M672 372H688" strokeWidth=".5" fill="none" opacity=".7" />
                <text x="692" y="370.6" stroke="none">Côtes de Genève</text>
                <text x="692" y="378.6" stroke="none" opacity=".75">{t({ en: "12 to a bridge", fr: "12 par pont", ar: "12 لكل جسر", da: "12 ف كل قنطرة" })}</text>
              </g>
            </g>

            <g className="fr-part fr-part-balance">
              <g className="fr-balance" style={{ transformOrigin: "725px 300px" }}>
                <circle cx="725" cy="300" r="112" fill="none" stroke="rgba(0,0,0,.5)" strokeWidth="12" />
                <circle cx="725" cy="300" r="112" fill="none" stroke="url(#fr-brass)" strokeWidth="9" />
                <path d="M725 300 L 725 192 M725 300 L 818 354 M725 300 L 632 354" stroke="url(#fr-brass)" strokeWidth="7" strokeLinecap="round" />
                {[20, 110, 200, 290].map((d) => { const [x, y] = polar(725, 300, 104, d); return <g key={d}><circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="7" fill="#e6cf9a" /><circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="2.2" fill="#7d6232" /></g>; })}
              </g>
              <path className="fr-hair" d={HAIR} fill="none" stroke="#9fb3cc" strokeWidth="1.4" style={{ transformOrigin: "725px 300px" }} />
              <circle cx="725" cy="300" r="7.5" fill="url(#fr-brass)" />
              <circle cx="725" cy="300" r="4.2" fill="url(#fr-ruby)" />
              <g className="fr-note" style={{ ...MONO, fontSize: "4.3px" }} fill="#e6cf9a" stroke="#e6cf9a">
                <path d="M613 168H837M613 163.5V172.5M837 163.5V172.5" strokeWidth=".45" fill="none" opacity=".7" />
                <text x="725" y="162.5" textAnchor="middle" stroke="none">{t({ en: "Balance · Ø 10.2 mm", fr: "Balancier · Ø 10,2 mm", ar: "عجلة التوازن · Ø 10.2 مم", da: "الرقّاص · Ø 10.2 ملم" })}</text>
                <path d="M665 409A124 124 0 0 0 785 409" strokeWidth=".45" fill="none" opacity=".7" strokeDasharray="1.5 2.5" />
                <text x="725" y="433" textAnchor="middle" stroke="none">{t({ en: "Amplitude 310° · 4 Hz", fr: "Amplitude 310° · 4 Hz", ar: "السعة 310° · 4 هرتز", da: "السعة 310° · 4 هرتز" })}</text>
              </g>
            </g>
          </g>
        </svg>
        <div className="fr-stage-fade" />
        <div className="fr-mono fr-stage-top"><span>{t({ en: <>Calibre F-312</>, fr: <>Calibre F-312</>, ar: <>العيار <bdi>F-312</bdi></>, da: <>العيار <bdi>F-312</bdi></> })}</span><span>{t({ en: "312 parts · 27 jewels · 72 h", fr: "312 composants · 27 rubis · 72 h", ar: "312 قطعة · 27 حجرًا · 72 ساعة", da: "312 قطعة · 27 ياقوتة · 72 ساعة" })}</span></div>
        <div className="fr-mono fr-rail">{STEPS.map((s, i) => <span key={s.n} data-i={i}><b>{s.n}</b>{t(s.title)}</span>)}</div>
      </div>
      <div className="cn-story-steps fr-steps">
        <h2 id="mv-title" className="fr-sr">{t({ en: "Inside the calibre F-312", fr: "À l’intérieur du calibre F-312", ar: "داخل العيار F-312", da: "اللداخل ديال العيار F-312" })}</h2>
        {STEPS.map((s, i) => (
          <div key={s.n} className="cn-story-step" data-i={i}>
            <div className="fr-step">
              <p className="fr-mono fr-step-n">{s.n}<i> / 03</i></p>
              <h3>{t(s.title)}</h3>
              <p className="fr-step-text">{t(s.text)}</p>
              <dl className="fr-step-specs" data-no-motion>
                {s.specs.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
              </dl>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
