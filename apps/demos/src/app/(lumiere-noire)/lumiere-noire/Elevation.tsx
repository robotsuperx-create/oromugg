import type { Code } from "./data";

/**
 * Front elevations of the four vessels, drawn to one scale (10 units = 1 cm) with their dimension
 * lines, as an architect would draw them before anything is made. Stroke-only, in currentColor.
 */
const W: Record<Code, number> = { eclipse: 70, architecte: 80, monolithe: 40, interdit: 22 };
const H: Record<Code, number> = { eclipse: 95, architecte: 60, monolithe: 150, interdit: 80 };
const LABEL: Record<Code, [string, string]> = { eclipse: ["7 cm", "9.5 cm"], architecte: ["Ø 8 cm", "6 cm"], monolithe: ["4 cm", "15 cm"], interdit: ["2.2 cm", "8 cm"] };

function Body({ code, x, y }: { code: Code; x: number; y: number }) {
  // y is the ground line; shapes are drawn upward from it
  switch (code) {
    case "monolithe":
      return (
        <g>
          <rect x={x} y={y - 120} width={40} height={120} />
          <rect x={x + 3} y={y - 130} width={34} height={10} />
          <rect x={x + 8} y={y - 140} width={24} height={10} />
          <rect x={x + 13} y={y - 150} width={14} height={10} />
          <line x1={x + 20} y1={y - 114} x2={x + 20} y2={y - 6} className="ln-el-slit" />
        </g>
      );
    case "architecte":
      return (
        <g>
          <rect x={x} y={y - 52} width={80} height={52} />
          <rect x={x - 1} y={y - 60} width={82} height={8} />
          <path d={`M${x + 36} ${y - 60} q4 -3 8 0`} />
          {Array.from({ length: 9 }, (_, i) => <line key={i} x1={x + 8 + i * 8} y1={y - 50} x2={x + 8 + i * 8} y2={y - 2} className="ln-el-fine" />)}
        </g>
      );
    case "eclipse":
      return (
        <g>
          <rect x={x} y={y - 70} width={70} height={70} />
          <rect x={x + 6} y={y - 64} width={58} height={44} className="ln-el-fine" />
          <rect x={x + 30} y={y - 76} width={10} height={6} />
          <circle cx={x + 35} cy={y - 85} r={10} />
        </g>
      );
    case "interdit":
      return (
        <g>
          <rect x={x} y={y - 6} width={22} height={6} />
          <rect x={x} y={y - 56} width={22} height={50} />
          <line x1={x + 6} y1={y - 56} x2={x + 6} y2={y - 6} className="ln-el-fine" />
          <line x1={x + 16} y1={y - 56} x2={x + 16} y2={y - 6} className="ln-el-fine" />
          <path d={`M${x + 4} ${y - 56} V${y - 70} L${x + 18} ${y - 80} V${y - 56}`} className="ln-el-red" />
        </g>
      );
  }
}

function Dims({ code, x, y }: { code: Code; x: number; y: number }) {
  const w = W[code], h = H[code];
  const [lw, lh] = LABEL[code];
  const dx = x + w + 12, dy = y + 12;
  return (
    <g className="ln-el-dim">
      {/* width, under the ground line */}
      <line x1={x} y1={dy} x2={x + w} y2={dy} />
      <line x1={x} y1={dy - 4} x2={x} y2={dy + 4} />
      <line x1={x + w} y1={dy - 4} x2={x + w} y2={dy + 4} />
      <text x={x + w / 2} y={dy + 13} textAnchor="middle">{lw}</text>
      {/* height, to the right */}
      <line x1={dx} y1={y} x2={dx} y2={y - h} />
      <line x1={dx - 4} y1={y} x2={dx + 4} y2={y} />
      <line x1={dx - 4} y1={y - h} x2={dx + 4} y2={y - h} />
      <text x={dx + 6} y={y - h / 2} dominantBaseline="middle">{lh}</text>
    </g>
  );
}

/** One vessel with its dimensions. */
export function Elevation({ code, title }: { code: Code; title: string }) {
  const w = W[code], h = H[code];
  const vw = w + 80, vh = h + 50;
  const x = 20, y = h + 14;
  return (
    <svg className="ln-el" viewBox={`0 0 ${vw} ${vh}`} role="img" aria-label={title} direction="ltr">
      <line x1={0} y1={y} x2={vw} y2={y} className="ln-el-ground" />
      <Body code={code} x={x} y={y} />
      <Dims code={code} x={x} y={y} />
    </svg>
  );
}

/** All four on one ground line, at true relative size. */
export function Lineup({ title, names }: { title: string; names: Record<Code, string> }) {
  const order: Code[] = ["eclipse", "architecte", "monolithe", "interdit"];
  const gap = 46;
  let cx = 24;
  const xs = order.map((c) => { const at = cx; cx += W[c] + gap; return at; });
  const vw = cx - gap + 24, y = 170, vh = 200;
  return (
    <svg className="ln-el ln-lineup" viewBox={`0 0 ${vw} ${vh}`} role="img" aria-label={title} direction="ltr">
      <line x1={0} y1={y} x2={vw} y2={y} className="ln-el-ground" />
      {order.map((c, i) => (
        <g key={c}>
          <Body code={c} x={xs[i]} y={y} />
          <text x={xs[i] + W[c] / 2} y={y + 18} textAnchor="middle" className="ln-el-name">{names[c]}</text>
        </g>
      ))}
    </svg>
  );
}
