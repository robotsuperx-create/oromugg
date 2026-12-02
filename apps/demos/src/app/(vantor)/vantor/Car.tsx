// The three Vantor profiles drawn in code: one closed body line, the glasshouse, the shoulder line and the lamps.
// Used as a pure line drawing (home page, model pages) and painted (configurator, garage).
import type { ModelId, PaintId, WheelId } from "./data";
import { PAINTS } from "./data";

type Profile = { body: string; glass: string; crease: string; head: string; tail: string; wheels: [number, number]; extra?: string };

/** viewBox 0 0 1200 380, ground at y = 300 + tyre, cars face left (towards the reader’s start in English). */
export const PROFILES: Record<ModelId, Profile> = {
  kestrel: {
    body: "M70 300C52 296 48 262 66 248C120 226 260 214 470 200C540 196 580 188 610 176C660 140 700 120 770 118C850 116 900 130 960 168C1030 190 1110 196 1140 204C1150 220 1150 270 1138 300L975 300A70 70 0 0 0 835 300L325 300A70 70 0 0 0 185 300Z",
    glass: "M620 182C665 148 705 130 770 128C840 127 880 138 925 166L905 176C820 172 700 176 620 182Z",
    crease: "M150 236C400 216 800 200 1135 212",
    head: "M62 254L112 245",
    tail: "M1139 210L1146 232",
    wheels: [255, 905],
  },
  strata: {
    body: "M60 296C46 290 46 270 60 262C150 244 300 226 430 214C500 200 540 170 610 154C670 142 740 142 800 156C880 176 990 196 1100 198L1130 194C1146 210 1146 270 1136 300L970 300A70 70 0 0 0 830 300L320 300A70 70 0 0 0 180 300L60 300Z",
    glass: "M565 178C600 160 640 152 700 152C750 152 790 160 828 174L640 184Z",
    crease: "M745 262C790 226 860 214 940 220",
    head: "M54 268L124 259",
    tail: "M1134 202L1142 224",
    wheels: [250, 900],
    extra: "M1060 196L1136 186",
  },
  nocturne: {
    body: "M66 298C48 292 48 258 70 246C150 222 280 210 420 200C480 192 520 178 560 160C620 120 700 106 800 106C900 108 1000 130 1100 172L1140 180C1150 200 1150 270 1138 300L1000 300A70 70 0 0 0 860 300L320 300A70 70 0 0 0 180 300L66 300Z",
    glass: "M566 168C622 132 700 118 800 118C890 120 960 138 1036 172L1000 180C860 176 700 176 566 168Z",
    crease: "M140 232C420 214 820 208 1138 206",
    head: "M58 256L132 246",
    tail: "M1140 188L1146 206",
    wheels: [250, 930],
    extra: "M792 119L784 178",
  },
};

function Wheel({ cx, design, ink }: { cx: number; design: WheelId; ink: string }) {
  const cy = 300, r = 56;
  const spokes = design === "blade" ? 5 : 14;
  return (
    <g className="vm-wheel">
      <circle cx={cx} cy={cy} r={r + 6} fill="#07080b" />
      <circle cx={cx} cy={cy} r={r - 4} fill={design === "aero" ? "#2a2c30" : "#111317"} stroke={ink} strokeOpacity=".35" />
      {design === "aero" ? (
        <>
          <circle cx={cx} cy={cy} r={r - 16} fill="none" stroke={ink} strokeOpacity=".28" />
          <circle cx={cx} cy={cy} r={7} fill={ink} fillOpacity=".5" />
        </>
      ) : (
        Array.from({ length: spokes }, (_, i) => {
          const a = (i / spokes) * Math.PI * 2;
          const x2 = cx + Math.cos(a) * (r - 6), y2 = cy + Math.sin(a) * (r - 6);
          const bend = design === "turbine" ? 0.42 : 0;
          const mx = cx + Math.cos(a + bend) * (r * 0.5), my = cy + Math.sin(a + bend) * (r * 0.5);
          return <path key={i} d={`M${cx} ${cy}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`} stroke={ink} strokeOpacity={design === "blade" ? 0.85 : 0.5} strokeWidth={design === "blade" ? 5 : 2.2} fill="none" strokeLinecap="round" />;
        })
      )}
      <circle cx={cx} cy={cy} r={9} fill="#07080b" stroke={ink} strokeOpacity=".6" />
    </g>
  );
}

/** A painted car: body gradient from the paint, glass, the strip of light along the shoulder, lamps and wheels. */
export function PaintedCar({ model, paint, wheel, label, sweepKey }: { model: ModelId; paint: PaintId; wheel: WheelId; label: string; sweepKey?: string }) {
  const p = PROFILES[model];
  const c = PAINTS.find((x) => x.id === paint) ?? PAINTS[0];
  // ids depend on everything that changes the defs, so two identical cars on a page may share them safely
  const id = `vm-${model}-${paint}`;
  return (
    <svg className="vm-car" viewBox="0 60 1200 320" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${id}-paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.hi} />
          <stop offset=".34" stopColor={c.base} />
          <stop offset=".72" stopColor={c.base} />
          <stop offset="1" stopColor={c.lo} />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a4250" />
          <stop offset=".55" stopColor="#0c0f14" />
          <stop offset="1" stopColor="#1b2028" />
        </linearGradient>
        <linearGradient id={`${id}-blade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={c.hi} stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor={c.hi} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-clip`}><path d={p.body} /></clipPath>
      </defs>
      <ellipse cx="600" cy="362" rx="560" ry="10" fill="#000" opacity=".28" />
      <path d={p.body} fill={`url(#${id}-paint)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {/* the strip of light, travelling once along the body whenever a choice changes */}
        <rect key={sweepKey} className="vm-sweep" x="-300" y="60" width="300" height="320" fill={`url(#${id}-blade)`} opacity=".55" />
      </g>
      <path d={p.glass} fill={`url(#${id}-glass)`} />
      <path d={p.crease} fill="none" stroke={c.hi} strokeOpacity=".7" strokeWidth="2" />
      {p.extra && <path d={p.extra} fill="none" stroke={c.lo} strokeOpacity=".8" strokeWidth="3" />}
      <path d={p.head} stroke="#f4f7ff" strokeWidth="5" strokeLinecap="round" />
      <path d={p.tail} stroke="#ff3b3b" strokeWidth="5" strokeLinecap="round" />
      {p.wheels.map((x) => <Wheel key={x} cx={x} design={wheel} ink="#c9ced6" />)}
    </svg>
  );
}

/** The bare line: outline, glasshouse, shoulder and wheels as strokes of one weight. `pathLength` 1 lets CSS draw them. */
export function LineCar({ model, label, className = "" }: { model: ModelId; label: string; className?: string }) {
  const p = PROFILES[model];
  return (
    <svg className={`vm-line ${className}`} viewBox="0 60 1200 320" role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="vm-line-body" d={p.body} pathLength={1} />
        <path className="vm-line-part" d={p.glass} pathLength={1} />
        <path className="vm-line-part" d={p.crease} pathLength={1} />
        {p.extra && <path className="vm-line-part" d={p.extra} pathLength={1} />}
        {p.wheels.map((x) => <circle key={x} className="vm-line-part" cx={x} cy={300} r={54} pathLength={1} />)}
        <path className="vm-line-lamp" d={p.head} pathLength={1} />
        <path className="vm-line-tail" d={p.tail} pathLength={1} />
        {/* a short bright segment that runs along the body line once it is drawn */}
        <path className="vm-line-run" d={p.body} pathLength={1} />
      </g>
    </svg>
  );
}
