import type { Tx } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import type { Cabin } from "./data";
import { I18N } from "./i18n";

/**
 * The three cabin pictures. Each is drawn on the server as layered SVG in the language of the hero:
 * ridgelines stacked into the distance from seeded noise, mist in the valleys, and one building with
 * its lights on. Bjørk is first light on the lake, Furu is dusk on the ridge, Einer is the blue hour
 * in the snow garden. No bitmaps, nothing to download, sharp at any size.
 */
const W = 1200;
const H = 800;

type Pt = [number, number];

function mulberry(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth one-dimensional value noise. */
function noise1(seed: number) {
  const r = mulberry(seed);
  const g = Array.from({ length: 256 }, () => r());
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return g[i & 255] * (1 - u) + g[(i + 1) & 255] * u;
  };
}

/** A ridgeline across the picture: rolling noise plus creased peaks, the same recipe as the shader. */
function ridge(seed: number, o: { base: number; amp: number; freq: number; rough?: number; tilt?: number; steps?: number }): Pt[] {
  const n = noise1(seed);
  const n2 = noise1(seed * 7 + 3);
  const steps = o.steps ?? 64;
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * W;
    const u = (x / W) * o.freq;
    let h = n(u) * 0.56 + n(u * 2.1 + 9) * 0.27 + n(u * 4.7 + 31) * 0.12 + n(u * 9.3 + 57) * 0.05;
    h += (o.rough ?? 0.5) * 0.4 * (1 - Math.abs(n2(u * 2.6) * 2 - 1));
    pts.push([x, o.base - o.amp * h + (o.tilt ?? 0) * (x / W - 0.5)]);
  }
  return pts;
}

const r1 = (v: number) => Math.round(v * 10) / 10;
const r0 = Math.round;
/** The filled silhouette under a ridgeline. Whole pixels of a 1200-wide drawing are plenty, and keep the markup small. */
function area(pts: Pt[], bottom = H) {
  return `M0 ${bottom}L${pts.map(([x, y]) => `${r0(x)} ${r0(y)}`).join("L")}L${W} ${bottom}Z`;
}
function yAt(pts: Pt[], x: number) {
  const k = Math.max(0, Math.min(pts.length - 2, Math.floor((x / W) * (pts.length - 1))));
  const [x0, y0] = pts[k];
  const [x1, y1] = pts[k + 1];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
}

/** One conifer, h tall, standing on (x, y): three tiers up close, a plain spire in the distance. */
function pine(x: number, y: number, h: number) {
  if (h < 50) {
    const w = Math.max(3, r0(h * 0.3));
    return `M${r0(x)} ${r0(y - h)}l${w} ${r0(h)}h${-2 * w}z`;
  }
  const p = (dx: number, dy: number) => `${r0(x + dx * h)} ${r0(y - dy * h)}`;
  return `M${p(0, 1)}L${p(0.15, 0.62)}L${p(0.08, 0.62)}L${p(0.23, 0.3)}L${p(0.13, 0.3)}L${p(0.3, -0.02)}L${p(-0.3, -0.02)}L${p(-0.13, 0.3)}L${p(-0.23, 0.3)}L${p(-0.08, 0.62)}L${p(-0.15, 0.62)}Z`;
}
/** A stand of conifers along a ridgeline between two x positions. */
function pines(seed: number, pts: Pt[], from: number, to: number, count: number, min: number, max: number, skip?: (x: number) => boolean) {
  const r = mulberry(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const x = from + (to - from) * ((i + r() * 0.9) / count);
    const h = min + (max - min) * Math.pow(r(), 1.6);
    if (skip?.(x)) continue;
    d += pine(x, yAt(pts, x) + 3, h);
  }
  return d;
}

function Defs({ id, sky, glow }: { id: string; sky: [string, string, string]; glow: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={sky[0]} /><stop offset=".55" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} />
      </linearGradient>
      <radialGradient id={`${id}-sun`}>
        <stop offset="0" stopColor={glow} stopOpacity=".95" /><stop offset=".25" stopColor={glow} stopOpacity=".45" /><stop offset="1" stopColor={glow} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-lamp`}>
        <stop offset="0" stopColor="#ffd9a0" stopOpacity=".8" /><stop offset=".4" stopColor="#ffb866" stopOpacity=".28" /><stop offset="1" stopColor="#ffb866" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-mist`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".78" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-pane`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe9bd" /><stop offset="1" stopColor="#f5a95c" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
      <filter id={`${id}-softer`} x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="26" /></filter>
      <filter id={`${id}-ripple`} x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="2.2 0.4" /></filter>
    </defs>
  );
}

/** Chimney smoke: a thin plume that leans with the wind and drifts (see .hd-smoke in site.css). */
function Smoke({ x, y, id, tint = "#fff", lean = 1 }: { x: number; y: number; id: string; tint?: string; lean?: number }) {
  return (
    <g className="hd-smoke" filter={`url(#${id}-soft)`} fill={tint} opacity=".34">
      <ellipse cx={x + 4 * lean} cy={y - 22} rx="7" ry="18" />
      <ellipse cx={x + 16 * lean} cy={y - 62} rx="11" ry="24" />
      <ellipse cx={x + 38 * lean} cy={y - 110} rx="16" ry="28" />
      <ellipse cx={x + 70 * lean} cy={y - 158} rx="22" ry="26" opacity=".6" />
    </g>
  );
}

/* ---------------------------------------------------------------- Bjørk: first light on the lake */
function Bjork({ id }: { id: string }) {
  const shore = 500;
  const far = [
    { pts: ridge(11, { base: 450, amp: 300, freq: 2.2, rough: 0.9 }), fill: "#c9d6dc" },
    { pts: ridge(23, { base: 480, amp: 250, freq: 2.8, rough: 0.7 }), fill: "#aec2cb" },
    { pts: ridge(37, { base: 510, amp: 190, freq: 3.4, rough: 0.6 }), fill: "#8aa5b0" },
  ];
  const wooded = ridge(51, { base: 520, amp: 95, freq: 4.2, rough: 0.3, tilt: 60 });
  // the far bank where the cabin stands: a low tongue of land that tapers into the water
  const tongue: Pt[] = Array.from({ length: 110 }, (_, i) => {
    const x = (i / 109) * W;
    const k = Math.max(0, 1 - x / 660);
    return [x, shore + 6 - 42 * Math.pow(k, 0.8) - 3 * Math.sin(x / 31) * Math.min(1, k * 4)] as Pt;
  });
  const tongueD = area(tongue, shore + 6);
  // the near bank in the bottom corner, where you are standing
  const bank: Pt[] = Array.from({ length: 60 }, (_, i) => {
    const x = (i / 59) * W;
    return [x, 664 + Math.pow(x / 560, 1.7) * 150 + 6 * Math.sin(x / 41)] as Pt;
  });
  const ridges = (
    <g id={`${id}-land`}>
      {far.map((f, i) => <path key={i} d={area(f.pts, shore + 2)} fill={f.fill} />)}
      <path d={area(wooded, shore + 2)} fill="#56737a" />
      <path d={pines(5, wooded, 0, W, 80, 14, 40)} fill="#56737a" />
    </g>
  );
  const cx = 300;
  const cy = yAt(tongue, cx) + 3;
  const cabin = (
    <g id={`${id}-cabin`}>
      <path d={tongueD} fill="#1d2f2b" />
      <rect x={cx + 36} y={cy - 132} width="11" height="40" fill="#111c18" />
      <path d={`M${cx - 70} ${cy}V${cy - 58}L${cx} ${cy - 126}L${cx + 70} ${cy - 58}V${cy}Z`} fill="#16241f" />
      <path d={`M${cx - 84} ${cy - 50}L${cx} ${cy - 133}L${cx + 84} ${cy - 50}`} fill="none" stroke="#0e1815" strokeWidth="8" />
      <path d={`M${cx - 52} ${cy - 8}V${cy - 52}L${cx} ${cy - 101}L${cx + 52} ${cy - 52}V${cy - 8}Z`} fill={`url(#${id}-pane)`} className="hd-pane" />
      <path d={`M${cx} ${cy - 101}V${cy - 8}M${cx - 52} ${cy - 52}H${cx + 52}M${cx - 26} ${cy - 52}V${cy - 8}M${cx + 26} ${cy - 52}V${cy - 8}`} stroke="#16241f" strokeWidth="3" />
      <rect x={cx - 84} y={cy - 2} width="168" height="6" fill="#0e1815" />
    </g>
  );
  const birches: [number, number, number][] = [[58, 150, 11], [128, 60, 14], [196, 250, 8]];
  return (
    <>
      <Defs id={id} sky={["#b3c6d5", "#e7dccf", "#f9dfc0"]} glow="#fff0d2" />
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle cx="860" cy="318" r="250" fill={`url(#${id}-sun)`} />
      <circle cx="860" cy="318" r="26" fill="#fffaf0" />
      <g className="hd-scene-far">{ridges}</g>
      <rect x="0" y="404" width={W} height="110" fill={`url(#${id}-mist)`} opacity=".85" />
      {/* the lake: everything above it again, upside down and softened, then a path of light under the sun */}
      <rect x="0" y={shore} width={W} height={H - shore} fill="#c6d4d8" />
      <g transform={`translate(0 ${shore * 2}) scale(1 -1)`} opacity=".62" filter={`url(#${id}-ripple)`}>
        <rect width={W} height={shore} fill={`url(#${id}-sky)`} />
        <circle cx="860" cy="318" r="250" fill={`url(#${id}-sun)`} />
        <use href={`#${id}-land`} />
        <use href={`#${id}-cabin`} />
      </g>
      <rect x="0" y={shore} width={W} height={H - shore} fill="#e3e9e6" opacity=".22" />
      <path d={`M826 ${shore}L894 ${shore}L1010 ${H}L700 ${H}Z`} fill="#fff4dc" opacity=".5" filter={`url(#${id}-softer)`} />
      <path d={`M${cx - 40} ${shore + 8}h80l26 150h-140Z`} fill="#ffc27a" opacity=".42" filter={`url(#${id}-softer)`} />
      <g stroke="#fff" strokeLinecap="round">
        {[[690, 528, 150], [850, 546, 230], [560, 566, 120], [900, 592, 260], [730, 620, 180], [960, 650, 210], [610, 684, 250], [860, 724, 300], [430, 600, 90], [1040, 574, 110], [760, 762, 320], [1000, 706, 150]].map(([x, y, l], i) => (
          <path key={i} d={`M${x} ${y}h${l}`} strokeWidth={r1(1 + (y - shore) / 120)} opacity={r1(0.22 + (i % 3) * 0.16)} />
        ))}
      </g>
      <rect x="0" y={shore - 34} width={W} height="70" fill={`url(#${id}-mist)`} opacity=".6" />
      {/* the far bank: the cabin, its jetty, two small birches */}
      <g className="hd-scene-near">
        <path d={pines(9, tongue, 0, 200, 10, 40, 112)} fill="#1d2f2b" />
        <path d={`M${cx + 78} ${cy - 1}H660v6H${cx + 78}Z`} fill="#16241f" />
        <g fill="#16241f">{[430, 500, 570, 636, 656].map((x) => <rect key={x} x={x} y={cy + 4} width="4" height="22" />)}</g>
        <g fill="#16241f" opacity=".3" filter={`url(#${id}-ripple)`}>{[430, 500, 570, 636, 656].map((x) => <rect key={x} x={x} y={cy + 28} width="4" height="30" />)}<rect x={cx + 78} y={cy + 26} width={582 - cx} height="4" /></g>
        <ellipse cx={cx} cy={cy - 50} rx="150" ry="100" fill={`url(#${id}-lamp)`} />
        <Smoke x={cx + 41} y={cy - 132} id={id} tint="#fbf1e2" />
        {cabin}
      </g>
      {/* the near bank and the birches the cabin is named for */}
      <g className="hd-scene-front">
        <g fill="none" stroke="#2a403a" strokeLinecap="round" strokeWidth="1.5" opacity=".7">
          {birches.map(([x, top], i) => (
            <path key={i} d={`M${x + 2} ${top + 150}q-30 -20 -46 -66m20 26q-12 -18 -8 -40M${x + 1} ${top + 96}q28 -18 48 -62m-22 30q14 -14 14 -36M${x} ${top + 52}q-20 -18 -26 -52M${x + 1} ${top + 24}q16 -14 24 -44M${x + 4} ${top + 226}q34 -14 58 -56m-26 28q16 -8 30 -6M${x + 5} ${top + 300}q-28 -16 -46 -54`} />
          ))}
        </g>
        {birches.map(([x, top, w], i) => {
          const foot = yAt(bank, x) + 20;
          return (
            <g key={i}>
              <path d={`M${x + 6} ${foot}Q${x + (i % 2 ? -8 : 10)} ${(top + foot) / 2} ${x} ${top}`} fill="none" stroke="#edf0ee" strokeWidth={w} strokeLinecap="round" />
              <path d={`M${x + 6} ${foot}Q${x + (i % 2 ? -8 : 10)} ${(top + foot) / 2} ${x} ${top}`} fill="none" stroke="#b9c4c2" strokeWidth={w * 0.3} strokeLinecap="round" transform={`translate(${w * 0.3} 0)`} opacity=".7" />
              <g stroke="#1d2f2b" strokeLinecap="round" strokeWidth={r1(w * 0.26)} opacity=".8">
                {[0.18, 0.31, 0.47, 0.6, 0.74, 0.88].map((t, k) => {
                  const y = top + (foot - top) * t;
                  const bx = x + (i % 2 ? -8 : 10) * 2 * t * (1 - t) + 6 * t * t;
                  return <path key={k} d={`M${r1(bx - w * 0.42)} ${r1(y)}h${r1(w * (k % 2 ? 0.5 : 0.36))}`} />;
                })}
              </g>
            </g>
          );
        })}
        <path d={area(bank)} fill="#15231f" />
        <g stroke="#15231f" strokeLinecap="round" strokeWidth="2.4" fill="none">
          {Array.from({ length: 34 }, (_, i) => {
            const x = 14 + i * 16.5 + (i % 3) * 5;
            const y = yAt(bank, x) + 4;
            const lean = ((i * 7) % 11) - 5;
            return <path key={i} d={`M${r1(x)} ${r1(y)}q${lean} ${-16 - (i % 4) * 6} ${lean * 2.2} ${-30 - (i % 5) * 9}`} />;
          })}
        </g>
      </g>
    </>
  );
}

/* ---------------------------------------------------------------- Furu: dusk on the ridge */
function Furu({ id }: { id: string }) {
  const far = [
    { pts: ridge(101, { base: 520, amp: 330, freq: 1.9, rough: 1 }), fill: "#b7a9b6" },
    { pts: ridge(117, { base: 560, amp: 280, freq: 2.5, rough: 0.8 }), fill: "#948fa9" },
    { pts: ridge(133, { base: 610, amp: 240, freq: 3.1, rough: 0.7 }), fill: "#6f7693" },
    { pts: ridge(149, { base: 670, amp: 200, freq: 3.8, rough: 0.5 }), fill: "#4a5874" },
  ];
  // the shoulder the cabin hangs from: climbs from the lower left to a shelf on the right
  const shoulder: Pt[] = Array.from({ length: 80 }, (_, i) => {
    const x = (i / 79) * W;
    const k = x / W;
    const shelf = k > 0.56 ? 536 + 12 * Math.sin((k - 0.56) * 9) : 536 + Math.pow((0.56 - k) / 0.56, 1.5) * 190;
    return [x, shelf + 5 * Math.sin(x / 23) + 3 * Math.sin(x / 9)] as Pt;
  });
  const mid = ridge(163, { base: 640, amp: 150, freq: 3.2, rough: 0.2, tilt: -120 });
  const x0 = 700;
  const y0 = 538; // deck level
  return (
    <>
      <Defs id={id} sky={["#6f87a1", "#d3b1a3", "#f6c896"]} glow="#ffd9a6" />
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle cx="250" cy="430" r="300" fill={`url(#${id}-sun)`} />
      <g fill="#fff" opacity=".7">{[[620, 70, 1.6], [760, 120, 1.2], [930, 60, 1.8], [1080, 150, 1.3], [520, 150, 1.1], [1130, 40, 1.4], [860, 200, 1]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g className="hd-scene-far">
        {far.map((f, i) => (
          <g key={i}>
            <path d={area(f.pts)} fill={f.fill} />
            {i < 3 && <rect x="0" y={far[i].pts[0][1] - 120} width={W} height="170" fill={`url(#${id}-mist)`} opacity={0.34 - i * 0.07} transform={`translate(0 ${90 + i * 26})`} />}
          </g>
        ))}
        <path d={pines(7, far[3].pts, 0, W, 70, 12, 34)} fill="#4a5874" />
      </g>
      <rect x="0" y="520" width={W} height="170" fill="#f3c69c" opacity=".22" filter={`url(#${id}-softer)`} />
      <path d={pines(19, mid, 0, W, 64, 34, 96)} fill="#2a3a48" />
      <path d={area(mid)} fill="#2a3a48" />
      <rect x="0" y="560" width={W} height="150" fill={`url(#${id}-mist)`} opacity=".16" />
      <g className="hd-scene-near">
        <path d={pines(31, shoulder, 0, 640, 20, 90, 240, (x) => x > 570)} fill="#131f1f" />
        <path d={pines(47, shoulder, 1010, W, 6, 120, 260)} fill="#131f1f" />
        <path d={area(shoulder)} fill="#131f1f" />
        {/* the cabin: a long low room under one pitch, hung off the shelf on steel legs */}
        <ellipse cx={x0 + 110} cy={y0 - 44} rx="210" ry="110" fill={`url(#${id}-lamp)`} />
        <g stroke="#0b1414" strokeWidth="6" strokeLinecap="round">
          <path d={`M${x0 - 44} ${y0 + 4}L${x0 - 20} ${y0 + 110}M${x0 + 30} ${y0 + 4}L${x0 + 30} ${y0 + 70}M${x0 - 44} ${y0 + 4}L${x0 + 30} ${y0 + 62}`} />
        </g>
        <rect x={x0 - 70} y={y0 - 4} width="390" height="10" fill="#0b1414" />
        <path d={`M${x0 - 36} ${y0 - 4}V${y0 - 86}L${x0 + 300} ${y0 - 128}V${y0 - 4}Z`} fill="#172525" />
        <path d={`M${x0 - 62} ${y0 - 84}L${x0 + 322} ${y0 - 134}`} stroke="#0b1414" strokeWidth="10" strokeLinecap="square" />
        <path d={`M${x0 - 18} ${y0 - 12}V${y0 - 74}L${x0 + 190} ${y0 - 100}V${y0 - 12}Z`} fill={`url(#${id}-pane)`} className="hd-pane" />
        <path d={`M${x0 + 34} ${y0 - 80}V${y0 - 12}M${x0 + 86} ${y0 - 87}V${y0 - 12}M${x0 + 138} ${y0 - 93}V${y0 - 12}`} stroke="#172525" strokeWidth="3.5" />
        <rect x={x0 + 216} y={y0 - 84} width="50" height="46" fill={`url(#${id}-pane)`} className="hd-pane" opacity=".85" />
        <rect x={x0 + 236} y={y0 - 168} width="12" height="46" fill="#0b1414" />
        <Smoke x={x0 + 242} y={y0 - 168} id={id} tint="#f1d7c2" lean={-1} />
        {/* the hot tub on the deck, steaming */}
        <rect x={x0 - 62} y={y0 - 26} width="34" height="22" rx="3" fill="#0b1414" />
        <g className="hd-smoke" filter={`url(#${id}-soft)`} fill="#f3dcc8" opacity=".3"><ellipse cx={x0 - 46} cy={y0 - 40} rx="12" ry="12" /><ellipse cx={x0 - 52} cy={y0 - 70} rx="16" ry="16" /></g>
        <path d={`M${x0 - 70} ${y0 - 4}v-26M${x0 - 70} ${y0 - 30}h44`} stroke="#0b1414" strokeWidth="3" fill="none" />
      </g>
    </>
  );
}

/* ---------------------------------------------------------------- Einer: blue hour in the snow garden */
function Einer({ id }: { id: string }) {
  const far = [
    { pts: ridge(211, { base: 430, amp: 300, freq: 2.1, rough: 1 }), fill: "#b9c9de", shade: "#93a9c6" },
    { pts: ridge(229, { base: 470, amp: 240, freq: 2.9, rough: 0.8 }), fill: "#9bb0cc", shade: "#7890b3" },
  ];
  const woods = ridge(243, { base: 500, amp: 110, freq: 4.4, rough: 0.3, tilt: -40 });
  // the garden: soft drifts of snow falling gently to the right
  const drift = (seed: number, base: number, amp: number) => ridge(seed, { base, amp, freq: 1.3, rough: 0, steps: 50 });
  const g1 = drift(301, 560, 46);
  const g2 = drift(317, 640, 54);
  const g3 = drift(333, 740, 60);
  const hx = 300;
  const hy = yAt(g1, hx) + 22;
  const sx = 930;
  const sy = yAt(g1, sx) + 14;
  const rs = mulberry(77);
  const stars = Array.from({ length: 48 }, () => [rs() * W, rs() * 330, 0.6 + rs() * 1.5, 0.35 + rs() * 0.65]);
  const junipers = [[610, 0.9], [708, 0.55], [1104, 1], [44, 0.7]] as const;
  return (
    <>
      <Defs id={id} sky={["#162a47", "#44688f", "#b9cadb"]} glow="#dfe9f5" />
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <g fill="#fff">{stars.map(([x, y, r, o], i) => <circle key={i} cx={r0(x)} cy={r0(y)} r={r1(r)} opacity={r1(o * (1 - y / 420))} />)}</g>
      <path d="M650 96a46 46 0 1 0 38 70a40 40 0 1 1 -38 -70Z" fill="#f4f7fb" />
      <circle cx="664" cy="128" r="120" fill={`url(#${id}-sun)`} opacity=".5" />
      <g className="hd-scene-far">
        {far.map((f, i) => (
          <g key={i}>
            <path d={area(f.pts)} fill={f.fill} />
            <path d={area(f.pts.map(([x, y]) => [x, y + 26 + 18 * Math.sin(x / 61 + i)] as Pt))} fill={f.shade} opacity=".7" />
          </g>
        ))}
        <rect x="0" y="372" width={W} height="130" fill={`url(#${id}-mist)`} opacity=".35" />
        <path d={pines(13, woods, 0, W, 84, 16, 46)} fill="#2b4263" />
        <path d={area(woods)} fill="#2b4263" />
      </g>
      <g className="hd-scene-near">
        <path d={area(g1)} fill="#d5e0ee" />
        <path d={pines(41, g1, 20, 150, 3, 150, 230)} fill="#1b2d49" />
        <path d={pines(43, g1, 470, 560, 2, 170, 250)} fill="#1b2d49" />
        {/* the sauna at the end of the garden */}
        <Smoke x={sx + 16} y={sy - 86} id={id} tint="#d9e4f2" lean={-1} />
        <rect x={sx + 12} y={sy - 86} width="8" height="26" fill="#0f1a2a" />
        <path d={`M${sx - 44} ${sy}V${sy - 40}L${sx} ${sy - 76}L${sx + 44} ${sy - 40}V${sy}Z`} fill="#15233a" />
        <path d={`M${sx - 54} ${sy - 36}L${sx} ${sy - 82}L${sx + 54} ${sy - 36}`} fill="none" stroke="#eef3fa" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        <rect x={sx - 12} y={sy - 34} width="24" height="20" fill={`url(#${id}-pane)`} className="hd-pane" />
        {/* the house: long, low, three windows and the door, snow on the roof */}
        <ellipse cx={hx} cy={hy - 60} rx="300" ry="150" fill={`url(#${id}-lamp)`} opacity=".8" />
        <Smoke x={hx + 96} y={hy - 196} id={id} tint="#d9e4f2" />
        <rect x={hx + 88} y={hy - 196} width="18" height="56" fill="#0f1a2a" />
        <rect x={hx + 84} y={hy - 202} width="26" height="8" rx="3" fill="#eef3fa" />
        <path d={`M${hx - 190} ${hy}V${hy - 84}L${hx - 30} ${hy - 168}L${hx + 190} ${hy - 84}V${hy}Z`} fill="#15233a" />
        <path d={`M${hx - 212} ${hy - 74}L${hx - 30} ${hy - 174}L${hx + 214} ${hy - 76}`} fill="none" stroke="#eef3fa" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M${hx - 212} ${hy - 68}L${hx - 30} ${hy - 166}L${hx + 214} ${hy - 70}`} fill="none" stroke="#9db1cc" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" opacity=".7" />
        <g className="hd-pane" fill={`url(#${id}-pane)`}>
          <rect x={hx - 158} y={hy - 66} width="46" height="42" />
          <rect x={hx - 86} y={hy - 66} width="46" height="42" />
          <rect x={hx + 96} y={hy - 66} width="62" height="42" />
          <path d={`M${hx - 54} ${hy - 104}L${hx - 30} ${hy - 128}L${hx - 6} ${hy - 104}V${hy - 92}H${hx - 54}Z`} />
        </g>
        <path d={`M${hx - 135} ${hy - 66}v42M${hx - 63} ${hy - 66}v42M${hx + 127} ${hy - 66}v42M${hx - 158} ${hy - 45}h46M${hx - 86} ${hy - 45}h46M${hx + 96} ${hy - 45}h62`} stroke="#15233a" strokeWidth="3" />
        <rect x={hx + 12} y={hy - 62} width="40" height="62" fill="#0f1a2a" />
        <rect x={hx + 22} y={hy - 54} width="20" height="20" fill={`url(#${id}-pane)`} className="hd-pane" opacity=".8" />
        <path d={`M${hx - 200} ${hy}c40 -10 110 -12 190 -4s150 2 220 -6v14h-410Z`} fill="#eef3fa" />
        {/* nearer drifts, the light the windows throw on them, the lantern path and the junipers */}
        <path d={area(g2)} fill="#e3ebf5" />
        <ellipse cx={hx + 10} cy={hy + 26} rx="250" ry="38" fill="#ffbf73" opacity=".4" filter={`url(#${id}-softer)`} />
        <ellipse cx={sx} cy={sy + 16} rx="80" ry="18" fill="#ffbf73" opacity=".4" filter={`url(#${id}-softer)`} />
        <path d={`M${hx + 60} ${yAt(g2, hx + 60) + 8}${[0.2, 0.4, 0.6, 0.8, 1].map((t) => { const x = hx + 60 + (sx - 40 - hx - 60) * t; return `L${Math.round(x)} ${r1(yAt(g2, x) + 8 + 16 * Math.sin(Math.PI * t) - (yAt(g2, sx - 40) - sy - 2) * (t === 1 ? 1 : 0))}`; }).join("")}`} fill="none" stroke="#cfd9e8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        {[0.18, 0.4, 0.62, 0.84].map((t, i) => {
          const x = hx + 60 + (sx - 40 - hx - 60) * t;
          const y = yAt(g2, x) + 2 + 16 * Math.sin(Math.PI * t);
          return (
            <g key={i}>
              <circle cx={r1(x)} cy={r1(y - 20)} r="34" fill={`url(#${id}-lamp)`} />
              <path d={`M${r1(x)} ${r1(y)}v-18`} stroke="#15233a" strokeWidth="2.2" strokeLinecap="round" />
              <rect x={r1(x - 3.5)} y={r1(y - 27)} width="7" height="9" rx="1.5" fill="#ffe2b0" className="hd-pane" />
            </g>
          );
        })}
        {junipers.map(([x, sc], i) => {
          const y = yAt(g2, x) + 10;
          return (
            <g key={i} transform={`translate(${x} ${r1(y)}) scale(${sc})`}>
              <path d="M-62 0C-72 -16 -58 -34 -40 -32C-38 -50 -12 -58 2 -44C14 -58 42 -52 44 -32C62 -34 74 -14 62 0Z" fill="#1b2d49" />
              <path d="M-52 -20C-50 -32 -40 -36 -32 -31C-28 -46 -8 -50 2 -40C14 -52 36 -46 40 -30C50 -32 58 -26 58 -18C46 -24 34 -20 26 -24C14 -30 4 -22 -6 -26C-18 -30 -30 -18 -38 -22C-44 -24 -50 -22 -52 -20Z" fill="#f2f6fb" />
            </g>
          );
        })}
        <path d={area(g3)} fill="#eef3fa" />
        <path d={area(g3.map(([x, y]) => [x, y + 30] as Pt))} fill="#fafcfe" />
      </g>
    </>
  );
}

const ALT: Record<Cabin["slug"], Tx> = {
  bjork: {
    en: "A small timber cabin with a lit glass gable on a lake shore at dawn, a jetty running into still water and pale ridges behind.",
    fr: "Une petite cabane en bois au pignon vitré éclairé, au bord d’un lac à l’aube, un ponton qui s’avance dans l’eau immobile et des crêtes pâles derrière.",
    ar: "كوخ خشبي صغير بواجهة زجاجية مضاءة على شاطئ بحيرة عند الفجر، ورصيف يمتدّ في الماء الساكن، وقمم شاحبة خلفه.",
    da: "كوخ صغير ديال الخشب بواجهة ديال الزاج مضوية حدا البحيرة مع الفجر، بونطون داخل ف الما الهادي، والقمم باهتين مورو.",
  },
  furu: {
    en: "A long, low cabin with a glowing glass front, hung off a ridge among tall pines at dusk, with layered blue ridges falling away below.",
    fr: "Une longue cabane basse à la façade vitrée lumineuse, accrochée à une crête parmi de grands pins au crépuscule, avec des crêtes bleues étagées qui descendent en contrebas.",
    ar: "كوخ طويل منخفض بواجهة زجاجية متوهّجة، معلّق على حافّة قمّة بين أشجار صنوبر عالية عند الغسق، وتحته قمم زرقاء متدرّجة تنحدر بعيدًا.",
    da: "كوخ طويل وقصير بواجهة ديال الزاج كتضوي، معلق ف طرف القمة بين الصنوبر الطويل مع المغرب، ولتحت منو القمم الزرقين طابقة على طابقة.",
  },
  einer: {
    en: "A long farmhouse with lit windows and snow on its roof at blue hour, a lantern-lit path through a snow garden to a small sauna, under stars.",
    fr: "Une longue ferme aux fenêtres éclairées, de la neige sur le toit à l’heure bleue, un chemin éclairé de lanternes à travers un jardin enneigé jusqu’à un petit sauna, sous les étoiles.",
    ar: "بيت ريفي طويل بنوافذ مضاءة وثلج على سقفه في الساعة الزرقاء، ودرب تضيئه الفوانيس عبر حديقة مغطّاة بالثلج إلى ساونا صغيرة، تحت النجوم.",
    da: "دار ديال العروبية طويلة الشراجم ديالها مضويين والتلج فوق السقف ف الساعة الزرقة، وطريق مضوي بالفنارات وسط جردة ديال التلج حتى لصونا صغيرة، تحت النجوم.",
  },
};

export async function CabinScene({ slug }: { slug: Cabin["slug"] }) {
  const { t } = await getI18n(I18N);
  const id = `hd-${slug}`;
  return (
    <svg className="hd-scene-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t(ALT[slug])} preserveAspectRatio="xMidYMid slice">
      {slug === "bjork" ? <Bjork id={id} /> : slug === "furu" ? <Furu id={id} /> : <Einer id={id} />}
    </svg>
  );
}
