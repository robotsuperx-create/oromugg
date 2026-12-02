/*
 * The house's drawing hand: ink in forest green on warm paper, autumn fills, hatching for shade.
 * Shared by the grounds map and the drawn stand-ins for photographs still to come.
 * Pure components (no hooks), so they render on the server and inside client components alike.
 */

export const INK = "#1f2e25";
export const C = {
  paper: "#f5eedf", paper2: "#efe6d2", linen: "#e6dcc5", soil: "#c7b08a", sage: "#a9b896", sage2: "#7f9672", pine: "#4d6a56",
  rust: "#a5582f", rust2: "#8c4724", ochre: "#d39a3f", ember: "#e8b98f", glow: "#f6d9a8", slate: "#4b5a53", water: "#a7bdbd", water2: "#d3dfdc", cedar: "#b97a4c", bark: "#6b5a48",
};

/** Catmull-Rom through the points, as cubic Béziers: a footpath that bends like one. */
export function smooth(pts: readonly (readonly [number, number])[]) {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/** Diagonal hatching for shade, scoped by id so several drawings can share a page. */
export function Hatch({ id, color = INK, gap = 6, opacity = 0.35, angle = 45 }: { id: string; color?: string; gap?: number; opacity?: number; angle?: number }) {
  return (
    <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
      <line x1="0" y1="0" x2="0" y2={gap} stroke={color} strokeWidth="1" opacity={opacity} />
    </pattern>
  );
}

const CROWNS = [C.rust, C.ochre, C.sage, "#c0703f", "#b9a24e", C.sage2];

/** A broadleaf tree: a lumpy crown on a short trunk. `tone` picks the autumn colour. */
export function Tree({ x, y, r = 12, tone = 0 }: { x: number; y: number; r?: number; tone?: number }) {
  const k = r / 12;
  const crown = `M${x - 11 * k} ${y - 2 * k} c${-3 * k} ${-9 * k} ${5 * k} ${-15 * k} ${11 * k} ${-12 * k} c${4 * k} ${-6 * k} ${13 * k} ${-3 * k} ${12 * k} ${4 * k} c${6 * k} ${3 * k} ${4 * k} ${12 * k} ${-2 * k} ${12 * k} c${-4 * k} ${5 * k} ${-14 * k} ${5 * k} ${-17 * k} ${0} c${-5 * k} ${0} ${-7 * k} ${-3 * k} ${-4 * k} ${-4 * k}z`;
  return (
    <g>
      <line x1={x} y1={y + 2 * k} x2={x} y2={y + 12 * k} stroke={INK} strokeWidth={1.6 * Math.max(k, 0.8)} strokeLinecap="round" />
      <path d={crown} fill={CROWNS[tone % CROWNS.length]} stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
    </g>
  );
}

/** A conifer: three stacked strokes of green. */
export function Pine({ x, y, h = 30 }: { x: number; y: number; h?: number }) {
  const w = h * 0.42;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + h * 0.18} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <path d={`M${x} ${y - h} L${x + w * 0.62} ${y - h * 0.52} L${x + w * 0.34} ${y - h * 0.52} L${x + w} ${y} L${x - w} ${y} L${x - w * 0.34} ${y - h * 0.52} L${x - w * 0.62} ${y - h * 0.52}Z`}
        fill={C.pine} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </g>
  );
}

/** A tuft of long grass. */
export function Grass({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path d={`M${x - 4 * s} ${y} q${1 * s} ${-5 * s} ${-2 * s} ${-9 * s} M${x} ${y} q0 ${-6 * s} ${1 * s} ${-11 * s} M${x + 4 * s} ${y} q${-1 * s} ${-5 * s} ${3 * s} ${-8 * s}`} fill="none" stroke={C.sage2} strokeWidth="1.3" strokeLinecap="round" />;
}

/** Smoke from a chimney: two loose curls. */
export function Smoke({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path d={`M${x} ${y} c${-6 * s} ${-6 * s} ${6 * s} ${-10 * s} 0 ${-16 * s} c${-6 * s} ${-6 * s} ${7 * s} ${-9 * s} ${2 * s} ${-17 * s}`} fill="none" stroke="#8d918a" strokeWidth={1.4} strokeLinecap="round" opacity=".8" />;
}
