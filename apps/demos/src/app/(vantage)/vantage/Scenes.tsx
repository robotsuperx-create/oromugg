/**
 * Drawn stand-ins for the photographs: four nadir scenes built from seeded geometry, roughened and
 * grained so they read as imagery rather than diagrams. They are server-rendered (no script), take
 * the same band filters as a photograph, and each is replaced by its photograph when the matching
 * PHOTOS flag in data.ts is switched on.
 */
import type { ReactNode } from "react";
import type { Tx } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n1 = (v: number) => Math.round(v * 10) / 10;
const pick = <T,>(r: () => number, list: T[]) => list[Math.floor(r() * list.length)];

type Box = [x: number, y: number, w: number, h: number, fill: string];
/** Many small rectangles in a few colours, drawn as one path per colour so the markup stays small. */
function Boxes({ items }: { items: Box[] }) {
  const by = new Map<string, string>();
  for (const [x, y, w, h, fill] of items) by.set(fill, `${by.get(fill) ?? ""}M${n1(x)} ${n1(y)}h${n1(w)}v${n1(h)}h${-n1(w)}z`);
  return <>{[...by].map(([fill, d]) => <path key={fill} d={d} fill={fill} />)}</>;
}

/** The shared film: organic edges, low-frequency mottling and fine grain. */
async function Frame({ uid, label, children, base }: { uid: string; label: Tx; children: ReactNode; base: string }) {
  const { t } = await getI18n(I18N);
  return (
    <svg className="vt-scene" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label={t(label)}>
      <defs>
        <filter id={`${uid}-rough`} x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="46" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="9" />
        </filter>
        <filter id={`${uid}-mottle`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="2" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="9" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="1000" height="1000" fill={base} />
      {children}
      <rect width="1000" height="1000" filter={`url(#${uid}-mottle)`} opacity=".55" style={{ mixBlendMode: "soft-light" }} />
      <rect width="1000" height="1000" filter={`url(#${uid}-grain)`} opacity=".3" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}

/* ---------- the valley: a town on a river, before and after it floods ---------- */

const RIVER = "M-60 250 C120 230 190 420 360 440 S540 300 700 430 S850 720 1060 700";
/** Points along the river, used to keep buildings off the water. */
const RIVER_PTS: [number, number][] = (() => {
  const segs: [number, number][][] = [
    [[-60, 250], [120, 230], [190, 420], [360, 440]],
    [[360, 440], [530, 460], [540, 300], [700, 430]],
    [[700, 430], [860, 560], [850, 720], [1060, 700]],
  ];
  const out: [number, number][] = [];
  for (const [a, b, c, d] of segs) {
    for (let i = 0; i <= 14; i++) {
      const t = i / 14, u = 1 - t;
      out.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]);
    }
  }
  return out;
})();
const nearRiver = (x: number, y: number, d: number) => RIVER_PTS.some(([px, py]) => (px - x) ** 2 + (py - y) ** 2 < d * d);

const ROOFS = ["#d8d2c4", "#c6bfb1", "#b97a5e", "#a9a49b", "#e3ded1", "#94705d", "#bdb6a6"];
function district(r: () => number, cx: number, cy: number, cols: number, rows: number, rot: number, key: string, dim = false) {
  const out: Box[] = [];
  const cos = Math.cos((rot * Math.PI) / 180), sin = Math.sin((rot * Math.PI) / 180);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      if (i % 5 === 4 || j % 4 === 3 || r() < 0.2) { r(); continue; }
      const lx = (i - cols / 2) * 21 + (r() - 0.5) * 5, ly = (j - rows / 2) * 17 + (r() - 0.5) * 4;
      const x = cx + lx * cos - ly * sin, y = cy + lx * sin + ly * cos;
      const w = 9 + r() * 9, h = 7 + r() * 6;
      if (nearRiver(x, y, 44)) continue;
      out.push([lx - w / 2, ly - h / 2, w, h, pick(r, ROOFS)]);
    }
  }
  // houses are laid out square to the district and the whole district is turned at once
  return <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot})`} opacity={dim ? 0.82 : undefined}><Boxes items={out} /></g>;
}

export function TownScene({ uid, flooded = false }: { uid: string; flooded?: boolean }) {
  const r = rng(41);
  const fields: Box[] = [];
  const crops = ["#6f8246", "#7d8d4f", "#9a9058", "#5d7240", "#b0a268", "#4a6139", "#87975a", "#a39a5e"];
  for (let y = -280, j = 0; y < 1280; j++) {
    const h = 62 + r() * 86;
    for (let x = -280, i = 0; x < 1280; i++) {
      const w = 84 + r() * 168;
      fields.push([x, y, w - 3, h - 3, pick(r, crops)]);
      x += w;
    }
    y += h;
  }
  const woods = [[90, 520, 70, 46], [250, 900, 110, 60], [930, 80, 90, 60], [880, 880, 120, 70], [430, 130, 60, 40], [60, 880, 60, 80], [960, 420, 50, 70]];
  const town = district(r, 700, 215, 22, 15, 14, "t");
  const south = district(r, 672, 652, 12, 11, -18, "s", flooded);
  const hamlet = district(r, 150, 150, 6, 5, 24, "h");
  const road = (d: string, key: string) => (
    <g key={key} fill="none" strokeLinecap="round">
      <path d={d} stroke="#4f4e44" strokeWidth="9" />
      <path d={d} stroke="#dcd7c8" strokeWidth="5" />
    </g>
  );
  return (
    <Frame uid={uid} base="#415634" label={flooded
      ? { en: "The valley four days later: the river has spread over the fields south of the town and into the lower streets", fr: "La vallée quatre jours plus tard : la rivière s’est répandue sur les champs au sud de la ville et dans les rues basses", ar: "الوادي بعد أربعة أيام: فاض النهر على الحقول جنوب البلدة ودخل الشوارع المنخفضة", da: "الوادي من بعد ربعة أيام: الواد فاض على الفدادن اللي جنوب المدينة ودخل للزناقي اللي لتحت" }
      : { en: "A river valley from above: a town on the north bank, a patchwork of fields to the south", fr: "Une vallée fluviale vue du ciel : une ville sur la rive nord, une mosaïque de champs au sud", ar: "وادي نهر من الأعلى: بلدة على الضفة الشمالية، ورقعة من الحقول جنوبًا", da: "وادي من الفوق: مدينة ف الضفة الشمالية، وفدادن مخلطين ف الجنوب" }}>
      <g transform="rotate(-14 500 500)" filter={`url(#${uid}-rough)`}><Boxes items={fields} /></g>
      <g fill="#2f4a2c" filter={`url(#${uid}-rough)`}>{woods.map(([x, y, a, b], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} />)}</g>
      <path d="M300 1040 C320 800 420 640 380 450" fill="none" stroke="#2c5a68" strokeWidth="13" strokeLinecap="round" />
      <g fill="none" strokeLinecap="round" filter={`url(#${uid}-rough)`}>
        <path d={RIVER} stroke="#8b8d68" strokeWidth="64" />
        <path d={RIVER} stroke="#2c5a68" strokeWidth="48" />
        <path d={RIVER} stroke="#3c7483" strokeWidth="18" opacity=".55" />
      </g>
      <rect x="486" y="60" width="430" height="300" rx="40" fill="#7f8271" opacity=".8" transform="rotate(14 700 215)" filter={`url(#${uid}-rough)`} />
      <rect x="560" y="556" width="226" height="190" rx="30" fill="#7f8271" opacity=".75" transform="rotate(-18 672 652)" filter={`url(#${uid}-rough)`} />
      {road("M-20 120 L1020 205", "r1")}
      {road("M520 -20 L534 394 L566 560 L610 1020", "r2")}
      {road("M848 290 L794 530 L700 640 L566 700", "r3")}
      {road("M118 -20 L154 330 L206 1020", "r4")}
      {flooded && (
        <g>
          <g filter={`url(#${uid}-soft)`} fill="#7a6748">
            <path d={RIVER} fill="none" stroke="#7a6748" strokeWidth="150" strokeLinecap="round" />
            <path d="M170 400 C260 540 190 700 330 810 S590 880 660 770 S800 620 720 470 C600 380 420 470 300 430 Z" />
            <ellipse cx="690" cy="655" rx="150" ry="118" />
            <ellipse cx="930" cy="760" rx="150" ry="90" />
          </g>
          <g fill="none" stroke="#927e5a" strokeLinecap="round" opacity=".5" filter={`url(#${uid}-rough)`}>
            <path d={RIVER} strokeWidth="26" />
            <path d="M240 520 C330 640 300 740 470 800" strokeWidth="14" />
            <path d="M420 560 C520 660 600 640 650 730" strokeWidth="10" />
          </g>
        </g>
      )}
      <g stroke="#e9e5d8" strokeWidth="9" strokeLinecap="butt">
        <path d="M524 364 L544 424" />
        <path d="M146 300 L162 360" />
        {!flooded && <path d="M806 500 L782 560" />}
      </g>
      {town}
      {south}
      {hamlet}
    </Frame>
  );
}

/* ---------- a river delta ---------- */

export function DeltaScene({ uid }: { uid: string }) {
  const r = rng(7);
  const mouths: [number, number, number][] = [[520, 150, 13], [600, 300, 17], [640, 440, 20], [600, 590, 16], [500, 720, 13], [380, 850, 10]];
  const parcels: ReactNode[] = [];
  for (let j = 0; j < 9; j++) {
    for (let i = 0; i < 3; i++) {
      if (r() < 0.25) { r(); continue; }
      parcels.push(<rect key={`${i}-${j}`} x={n1(-10 + i * 58 + r() * 6)} y={n1(40 + j * 104 + r() * 10)} width="52" height={n1(70 + r() * 26)} fill={pick(r, ["#7a8a4c", "#93935a", "#5f7a45", "#a39c62"])} />);
    }
  }
  return (
    <Frame uid={uid} base="#123d52" label={{ en: "A river delta from above: channels fanning out through green marsh into the sea, with a pale sediment plume beyond the mouths", fr: "Un delta vu du ciel : des chenaux qui s’éventaillent dans un marais vert jusqu’à la mer, avec un panache pâle de sédiments au-delà des embouchures", ar: "دلتا نهر من الأعلى: قنوات تتفرّع عبر مستنقع أخضر نحو البحر، وخلف المصبّات سحابة فاتحة من الرواسب", da: "دلتا ديال واد من الفوق: سواقي كيتفرقو وسط مرجة خضرا حتى للبحر، ومن ورا المصبات سحابة فاتحة ديال الغبار" }}>
      <defs>
        <radialGradient id={`${uid}-sea`} cx="34%" cy="50%" r="80%"><stop offset="0" stopColor="#2f7c7a" /><stop offset=".55" stopColor="#1b5564" /><stop offset="1" stopColor="#0d2c42" /></radialGradient>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}-sea)`} />
      <g filter={`url(#${uid}-soft)`}>
        <ellipse cx="700" cy="470" rx="250" ry="330" fill="#5fa094" opacity=".8" />
        <ellipse cx="660" cy="450" rx="150" ry="230" fill="#a9b488" opacity=".75" />
        <ellipse cx="560" cy="760" rx="130" ry="120" fill="#8fae90" opacity=".7" />
        <ellipse cx="640" cy="250" rx="110" ry="120" fill="#b7b98a" opacity=".6" />
      </g>
      <path d="M-20 -20 L440 -20 C500 60 470 170 540 250 C610 330 660 420 630 520 C600 620 540 660 500 760 C460 860 360 900 290 1020 L-20 1020 Z" fill="#4c6a3e" filter={`url(#${uid}-rough)`} />
      <g filter={`url(#${uid}-rough)`}>
        <ellipse cx="420" cy="330" rx="120" ry="90" fill="#3c5a36" />
        <ellipse cx="470" cy="560" rx="100" ry="110" fill="#5d7b47" />
        <ellipse cx="330" cy="700" rx="110" ry="80" fill="#3f5d38" />
        <ellipse cx="360" cy="120" rx="90" ry="70" fill="#628049" />
        <ellipse cx="250" cy="880" rx="80" ry="70" fill="#56743f" />
      </g>
      <g transform="rotate(-6 100 500)" filter={`url(#${uid}-rough)`}>{parcels}</g>
      <g fill="none" stroke="#74b3a6" strokeLinecap="round" filter={`url(#${uid}-rough)`}>
        <path d="M-30 440 C60 420 130 460 220 440" strokeWidth="34" />
        {mouths.map(([x, y, w], i) => (
          <path key={i} d={`M220 440 C${n1(300 + i * 8)} ${n1(430 + (y - 440) * 0.2)} ${n1(x - 150)} ${n1(y + (440 - y) * 0.35)} ${x + 26} ${y}`} strokeWidth={w} />
        ))}
        <path d="M330 420 C380 360 420 300 470 250" strokeWidth="6" />
        <path d="M360 470 C420 520 430 600 420 660" strokeWidth="6" />
      </g>
      <g fill="#dcd3a4" opacity=".85" filter={`url(#${uid}-rough)`}>
        {mouths.map(([x, y, w], i) => <ellipse key={i} cx={x + 44} cy={y + (i % 2 ? 14 : -12)} rx={w * 1.6} ry={w * 0.6} transform={`rotate(${(y - 440) / 9} ${x + 44} ${y})`} />)}
      </g>
    </Frame>
  );
}

/* ---------- centre-pivot fields ---------- */

export function FieldsScene({ uid }: { uid: string }) {
  const r = rng(19);
  const greens = ["#3f7a3a", "#5c9443", "#2f6a35", "#79a652", "#4c8a3c"];
  const fallow = ["#a8905f", "#bfa672", "#9a8355"];
  const circles: ReactNode[] = [];
  const R = 70;
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 7; i++) {
      const cx = -30 + i * 163 + (j % 2 ? 6 : 0), cy = 18 + j * 163;
      const k = `${i}-${j}`;
      const roll = r();
      const arm = r() * 360;
      const fill = roll < 0.62 ? pick(r, greens) : pick(r, fallow);
      circles.push(
        <g key={k}>
          <circle cx={cx} cy={cy} r={R} fill={fill} />
          {roll > 0.5 && roll < 0.62 && <path d={`M${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx} ${cy + R} Z`} fill={pick(r, greens)} />}
          {i === 3 && j === 2 && <path d={`M${cx} ${cy} L${n1(cx + R * Math.cos(0.3))} ${n1(cy + R * Math.sin(0.3))} A${R} ${R} 0 0 1 ${n1(cx + R * Math.cos(1.1))} ${n1(cy + R * Math.sin(1.1))} Z`} fill="#b9b27a" />}
          <g fill="none" stroke="#1f2a17" opacity=".12"><circle cx={cx} cy={cy} r={R * 0.72} /><circle cx={cx} cy={cy} r={R * 0.44} /><circle cx={cx} cy={cy} r={R * 0.2} /></g>
          <path d={`M${cx} ${cy} L${n1(cx + R * Math.cos(arm))} ${n1(cy + R * Math.sin(arm))}`} stroke="#efe8d2" strokeWidth="1.6" opacity=".7" />
          <circle cx={cx} cy={cy} r="3" fill="#efe8d2" />
        </g>,
      );
    }
  }
  return (
    <Frame uid={uid} base="#b6996a" label={{ en: "Centre-pivot irrigation circles in an arid plain, some green and some fallow, with a straight road cutting across", fr: "Des cercles d’irrigation à pivot central dans une plaine aride, certains verts, d’autres en jachère, traversés par une route droite", ar: "دوائر ري محوري في سهل قاحل، بعضها أخضر وبعضها بور، يقطعها طريق مستقيم", da: "دواير ديال السقي الدوار ف سهل ناشف، شي خضرين وشي بورين، وطريق مستقيمة دايزة وسطهم" }}>
      <g filter={`url(#${uid}-soft)`} opacity=".7">
        <path d="M1040 60 C820 240 760 420 540 520 S220 760 -40 960" fill="none" stroke="#d2bb8c" strokeWidth="70" />
        <ellipse cx="200" cy="260" rx="260" ry="150" fill="#a78a5c" />
        <ellipse cx="820" cy="800" rx="240" ry="170" fill="#c4a978" />
      </g>
      <g filter={`url(#${uid}-rough)`}>{circles}</g>
      <g fill="none" strokeLinecap="round">
        <path d="M-20 612 L1020 372" stroke="#8a744d" strokeWidth="11" />
        <path d="M-20 612 L1020 372" stroke="#e2d2ab" strokeWidth="6" />
        <path d="M380 -20 L420 1020" stroke="#d6c49b" strokeWidth="3" opacity=".8" />
      </g>
      <g fill="#ece6d6">
        {[[398, 520, 16, 9], [420, 506, 10, 10], [404, 540, 22, 8], [690, 452, 14, 9], [708, 438, 9, 9]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} transform={`rotate(-13 ${x} ${y})`} />)}
      </g>
    </Frame>
  );
}

/* ---------- a container port ---------- */

const BOXES = ["#b5483a", "#3d6fa3", "#c9b24a", "#4a8a6a", "#d4d6d8", "#c9772e", "#2f4f77", "#8c3a34"];
function ship(r: () => number, x: number, y: number, len: number, beam: number, rot: number, hull: string, key: string, wake = false) {
  const boxes: Box[] = [];
  for (let i = 0; i < Math.floor((len - 44) / 9); i++) for (let j = 0; j < Math.floor((beam - 6) / 5); j++) if (r() > 0.14) boxes.push([22 + i * 9, 3 + j * 5, 8, 4, pick(r, BOXES)]);
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rot})`}>
      {wake && <path d={`M4 ${beam / 2} L-190 ${beam / 2 - 46} L-190 ${beam / 2 + 46} Z`} fill="#e8f3f8" opacity=".22" />}
      <path d={`M0 ${beam / 2} L16 0 H${len - 8} Q${len} 0 ${len} ${beam / 2} Q${len} ${beam} ${len - 8} ${beam} H16 Z`} fill={hull} />
      <Boxes items={boxes} />
      <rect x={len - 20} y={beam / 2 - 5} width="11" height="10" fill="#eef0f2" />
    </g>
  );
}

export function PortScene({ uid }: { uid: string }) {
  const r = rng(63);
  const stacks: Box[] = [];
  for (let y = 318; y < 448; y += 13) for (let x = 204, i = 0; x < 884; x += 12, i++) if (i % 9 !== 8 && r() > 0.12) stacks.push([x, y, 10.5, 5, pick(r, BOXES)]);
  for (let y = 486; y < 748; y += 12) for (let x = 656, i = 0; x < 846; x += 13, i++) if (i % 5 !== 4 && r() > 0.16) stacks.push([x, y, 5, 10.5, pick(r, BOXES)]);
  const trees: ReactNode[] = [];
  for (let i = 0; i < 70; i++) trees.push(<circle key={i} cx={n1(20 + r() * 960)} cy={n1(36 + r() * 46)} r={n1(5 + r() * 6)} fill={pick(r, ["#3f6a37", "#4f7d41", "#35592f"])} />);
  return (
    <Frame uid={uid} base="#10354c" label={{ en: "A container port from above: ships along the quay, cranes, coloured container stacks and a breakwater", fr: "Un port à conteneurs vu du ciel : des navires à quai, des grues, des piles de conteneurs colorés et une digue", ar: "ميناء حاويات من الأعلى: سفن على الرصيف، ورافعات، وأكوام حاويات ملوّنة، وحاجز أمواج", da: "مرسى ديال الكونتونيرات من الفوق: بابورات حدا الكاي، گرويات، كونتونيرات ملونين مصفوفين وحاجز ديال الموج" }}>
      <defs>
        <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#184a60" /><stop offset="1" stopColor="#0b2639" /></linearGradient>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}-sea)`} />
      <path d="M-20 -20 L1020 -20 L1020 300 C920 310 900 300 880 300 L190 300 C150 300 130 286 60 282 L-20 280 Z" fill="#7b7f76" filter={`url(#${uid}-rough)`} />
      <rect x="-20" y="26" width="1040" height="64" fill="#577a45" filter={`url(#${uid}-rough)`} />
      {trees}
      <g fill="#c8cbcf">
        {[[40, 120, 150, 70], [210, 112, 190, 60], [430, 118, 120, 84], [580, 110, 210, 56], [820, 124, 150, 78], [70, 212, 110, 46], [440, 224, 180, 40], [700, 196, 130, 60]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} />)}
      </g>
      <g stroke="#3d4144" strokeWidth="2" fill="none"><path d="M-20 286 L1020 286" /><path d="M-20 292 L1020 292" /><path d="M200 292 C260 300 300 304 420 304 L880 304" /></g>
      <path d="M176 300 H904 V470 H864 V770 H640 V470 H176 Z" fill="#9c9e9c" />
      <path d="M176 470 H640 M640 470 V770 H864 V470" fill="none" stroke="#e9d27a" strokeWidth="2" opacity=".7" />
      <Boxes items={stacks} />
      <g>
        {[230, 300, 372, 456, 540, 604].map((x) => <g key={x}><rect x={x + 3} y={446} width="7" height="50" fill="#0c1c26" opacity=".35" /><rect x={x} y={442} width="7" height="50" fill="#d9a441" /></g>)}
        {[520, 590, 660, 724].map((y) => <g key={y}><rect x={614} y={y + 3} width="46" height="7" fill="#0c1c26" opacity=".35" /><rect x={612} y={y} width="46" height="7" fill="#d9a441" /></g>)}
        {[512, 600, 690].map((y) => <g key={y}><rect x={846} y={y + 3} width="46" height="7" fill="#0c1c26" opacity=".35" /><rect x={844} y={y} width="46" height="7" fill="#d9a441" /></g>)}
      </g>
      {ship(r, 214, 480, 212, 30, 0, "#23282f", "s1")}
      {ship(r, 446, 482, 168, 26, 0, "#7a2e2a", "s2")}
      {ship(r, 632, 506, 232, 30, 90, "#1f3550", "s3")}
      {ship(r, 898, 498, 196, 28, 90, "#23282f", "s4")}
      {ship(r, 250, 792, 250, 32, -22, "#6f2c28", "s5", true)}
      {ship(r, 520, 880, 60, 14, 12, "#e4e7ea", "s6", true)}
      <g fill="none" strokeLinecap="round" filter={`url(#${uid}-rough)`}>
        <path d="M44 290 C10 520 70 770 300 944" stroke="#8f918c" strokeWidth="18" />
        <path d="M1012 430 C990 640 910 830 720 962" stroke="#8f918c" strokeWidth="18" />
        <path d="M44 290 C10 520 70 770 300 944" stroke="#b7b9b3" strokeWidth="6" />
        <path d="M1012 430 C990 640 910 830 720 962" stroke="#b7b9b3" strokeWidth="6" />
      </g>
    </Frame>
  );
}

/**
 * Band combinations as SVG colour filters, so the same picture (drawn or photographed) can be read
 * three ways. The infrared channel is estimated from the visible ones: bright where green dominates,
 * dark over water.
 */
export function BandFilters() {
  return (
    <svg className="vt-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id="vt-band-cir" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="-0.6 2.4 -1.4 0 0.1  0.75 0 0 0 -0.05  0 0.75 0 0 -0.1  0 0 0 1 0" />
        </filter>
        <filter id="vt-band-ndvi" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="-1.7 3.4 -2.6 0 0.45  -1.7 3.4 -2.6 0 0.45  -1.7 3.4 -2.6 0 0.45  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.42 0.80 0.95 0.45 0.05" />
            <feFuncG type="table" tableValues="0.22 0.55 0.90 0.75 0.40" />
            <feFuncB type="table" tableValues="0.12 0.25 0.55 0.30 0.15" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
