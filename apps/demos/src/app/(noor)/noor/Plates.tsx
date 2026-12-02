import type { PhotoKey } from "./data";

/**
 * Engraved plates, in the manner of an old distiller's manual: one drawing for each scene of the
 * atelier. They stand in wherever a photograph is not there yet, and they are drawn to be looked at.
 */
const G = "var(--gold)";
const line = { fill: "none", stroke: G, strokeWidth: 1.15, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const faint = { ...line, strokeOpacity: 0.42, strokeWidth: 0.9 };

function Harvest() {
  const rows = [-260, -150, -60, 20, 100, 180, 260, 350, 460, 560, 660, 760, 870];
  return (
    <>
      {/* the sun reaching the far end of the rows */}
      <clipPath id="nrp-sky"><rect x="0" y="0" width="600" height="168" /></clipPath>
      <g clipPath="url(#nrp-sky)">
        <circle cx="300" cy="168" r="46" {...line} />
        <circle cx="300" cy="168" r="62" {...faint} strokeDasharray="1 7" />
        {Array.from({ length: 13 }, (_, i) => {
          const a = Math.PI * (i / 12);
          return <path key={i} d={`M${300 - Math.cos(a) * 76} ${168 - Math.sin(a) * 76} L${300 - Math.cos(a) * (i % 2 ? 98 : 116)} ${168 - Math.sin(a) * (i % 2 ? 98 : 116)}`} {...faint} />;
        })}
      </g>
      <path d="M0 168 H600" {...line} />
      <path d="M0 150 Q80 132 150 150 T300 142 T450 152 T600 138" {...faint} />
      {/* rows of roses running to the horizon */}
      {rows.map((x, i) => <path key={x} d={`M300 168 L${x} 400`} {...(i % 2 ? faint : line)} strokeDasharray={i % 2 ? "2 9" : "1.5 12"} />)}
      {/* the basket, half full */}
      <g transform="translate(404 262)">
        <path d="M-66 0 Q-58 78 -40 96 H40 Q58 78 66 0" {...line} fill="#0c0906" />
        <ellipse cx="0" cy="0" rx="66" ry="15" {...line} fill="#0c0906" />
        {[16, 32, 48, 64, 80].map((y) => <path key={y} d={`M${-64 + y * 0.28} ${y} Q0 ${y + 12} ${64 - y * 0.28} ${y}`} {...faint} />)}
        {[-44, -22, 0, 22, 44].map((x) => <path key={x} d={`M${x} 12 L${x * 0.62} 96`} {...faint} />)}
        <path d="M-58 -4 Q0 -96 58 -4" {...line} />
        {[[-34, -6], [-12, -10], [10, -8], [32, -5], [-22, -1], [0, -2], [22, 0]].map(([x, y]) => (
          <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
            <circle r="8.5" {...line} fill="#0c0906" />
            <path d="M-4 1 Q0 -6 4 1 M-2 3 Q0 -1 2 3" {...faint} />
          </g>
        ))}
      </g>
    </>
  );
}

function Still() {
  return (
    <>
      {/* the furnace */}
      <path d="M92 400 V300 H268 V400" {...line} />
      {[320, 340, 360, 380].map((y, i) => <path key={y} d={`M92 ${y} H268 ${[0, 1, 2, 3, 4].map((k) => `M${110 + k * 36 + (i % 2) * 18} ${y} V${y + 20}`).join(" ")}`} {...faint} />)}
      <path d="M150 400 V352 Q180 328 210 352 V400" {...line} />
      {/* the copper */}
      <path d="M104 300 Q78 208 180 150 Q282 208 256 300 Z" {...line} fill="#0c0906" />
      <path d="M124 282 Q112 220 180 176" {...faint} />
      {[112, 148, 180, 212, 248].map((x) => <circle key={x} cx={x} cy="300" r="2.2" fill={G} />)}
      {/* the head and the swan neck */}
      <path d="M156 150 Q150 110 180 96 Q210 110 204 150 Z" {...line} fill="#0c0906" />
      <path d="M180 96 Q180 52 250 52 H372 Q426 52 430 120" {...line} />
      <path d="M186 104 Q190 64 250 64 H372 Q416 64 420 120" {...faint} />
      {/* the condenser, with its worm */}
      <path d="M384 130 V330 Q384 344 398 344 H462 Q476 344 476 330 V130" {...line} fill="#0c0906" />
      <ellipse cx="430" cy="130" rx="46" ry="11" {...line} fill="#0c0906" />
      {[156, 186, 216, 246, 276, 306].map((y) => <path key={y} d={`M398 ${y} Q430 ${y + 16} 462 ${y} Q430 ${y - 6} 398 ${y + 30}`} {...faint} />)}
      <path d="M384 196 H360 M384 290 H360 M476 196 H500 M476 290 H500" {...faint} />
      {/* the spout and the Florentine flask */}
      <path d="M462 330 H512 Q522 330 522 340 V352" {...line} />
      <path d="M506 400 Q494 372 510 360 V352 H534 V360 Q550 372 538 400 Z" {...line} fill="#0c0906" />
      <path d="M502 386 Q522 380 542 386" {...faint} />
      <path d="M522 340 V346" {...line} strokeDasharray="1 5" />
      {/* steam */}
      <path d="M176 84 Q166 66 178 50 Q190 34 180 18" {...faint} strokeDasharray="2 6" />
      <path d="M40 400 H580" {...line} />
    </>
  );
}

function Organ() {
  const tiers = [{ y: 96, n: 15, w: 500 }, { y: 172, n: 13, w: 430 }, { y: 248, n: 11, w: 360 }];
  return (
    <>
      {tiers.map((t, k) => (
        <g key={t.y}>
          <path d={`M${300 - t.w / 2} ${t.y + 30} Q300 ${t.y + 50} ${300 + t.w / 2} ${t.y + 30}`} {...line} />
          <path d={`M${300 - t.w / 2} ${t.y + 36} Q300 ${t.y + 56} ${300 + t.w / 2} ${t.y + 36}`} {...faint} />
          {Array.from({ length: t.n }, (_, i) => {
            const u = t.n === 1 ? 0.5 : i / (t.n - 1);
            const x = 300 - t.w / 2 + 14 + u * (t.w - 28);
            const y = t.y + 30 + 20 * (1 - Math.pow(2 * u - 1, 2)) * 0.98 - 2;
            const tall = (i * 7 + k * 3) % 4 === 0;
            const h = tall ? 34 : 26;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path d={`M-7 0 V${-h + 6} Q-7 ${-h} -3 ${-h} V${-h - 6} H3 V${-h} Q7 ${-h} 7 ${-h + 6} V0 Z`} {...line} fill="#0c0906" />
                <path d={`M-3.5 ${-h - 9} H3.5 V${-h - 6} H-3.5 Z`} fill={G} opacity=".8" />
                <path d={`M-7 ${-h * 0.45} H7`} {...faint} />
                {(i + k) % 3 === 0 && <path d={`M-4.5 ${-h * 0.36} H4.5 V${-h * 0.14} H-4.5 Z`} {...faint} />}
              </g>
            );
          })}
        </g>
      ))}
      {/* the desk: a balance, a fan of blotters, a pencil */}
      <path d="M96 352 H504" {...line} />
      <path d="M118 352 V400 M482 352 V400" {...faint} />
      <g transform="translate(232 352)">
        <path d="M0 0 V-46 M-34 -40 H34 M-34 -40 L-44 -18 H-24 Z M34 -40 L24 -18 H44 Z" {...line} />
        <path d="M-46 -18 Q-34 -8 -22 -18 M22 -18 Q34 -8 46 -18" {...line} />
        <path d="M-14 0 H14" {...line} />
        <circle cx="0" cy="-46" r="2.4" fill={G} />
      </g>
      <g transform="translate(360 352)">
        {[-34, -17, 0, 17, 34].map((a) => <path key={a} d="M-3 0 L-3.6 -54 H3.6 L3 0 Z" transform={`rotate(${a})`} {...line} fill="#0c0906" />)}
      </g>
      <path d="M418 346 L470 338" {...line} />
      <path d="M150 346 h44 v6 h-44 z" {...faint} />
    </>
  );
}

function Materials() {
  const cell = (cx: number, cy: number, k: number) => {
    const glyphs = [
      // root
      <path key="g" d="M-16 -12 Q-4 -2 -10 12 M-4 -16 Q6 -2 0 16 M8 -14 Q16 0 10 14 M-10 2 Q-2 6 0 0" {...line} />,
      // petals
      <g key="g">{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 -3 Q7 -16 0 -22 Q-7 -16 0 -3" transform={`rotate(${a})`} {...line} />)}</g>,
      // resin tears
      <g key="g">{[[-10, -8, 6], [6, -10, 5], [0, 4, 7], [-12, 8, 4], [12, 8, 5]].map(([x, y, r]) => <path key={`${x}${y}`} d={`M${x} ${y - r} Q${x + r} ${y} ${x} ${y + r} Q${x - r} ${y} ${x} ${y - r}`} {...line} />)}</g>,
      // seeds
      <g key="g">{[[-10, -10], [0, -14], [10, -8], [-14, 2], [-2, -2], [10, 4], [-8, 12], [4, 14], [14, 14]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.6" ry="3.6" transform={`rotate(${x * 6} ${x} ${y})`} {...line} />)}</g>,
      // peel
      <path key="g" d="M-14 6 Q-18 -14 0 -16 Q18 -14 14 4 Q10 16 -2 12 Q-10 8 -6 -2 Q-2 -8 4 -4" {...line} />,
      // wood
      <g key="g"><ellipse rx="17" ry="13" {...line} /><ellipse rx="11" ry="8" {...faint} /><ellipse rx="5" ry="3.4" {...faint} /><path d="M17 0 L8 0" {...faint} /></g>,
    ];
    return (
      <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
        <circle r="38" {...line} fill="#0c0906" />
        <circle r="33" {...faint} />
        {glyphs[k % glyphs.length]}
        <path d="M-22 52 H22" {...faint} />
        <path d="M-12 60 H12" {...faint} strokeDasharray="1 4" />
      </g>
    );
  };
  const out = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) out.push(cell(80 + c * 110, 74 + r * 128, r * 5 + c + r * 2));
  return <>{out}</>;
}

const ART: Partial<Record<PhotoKey, () => React.JSX.Element>> = { harvest: Harvest, still: Still, organ: Organ, materials: Materials };

export function Plate({ kind, className = "" }: { kind: PhotoKey; className?: string }) {
  const Art = ART[kind];
  if (!Art) return null;
  return (
    <svg className={`nr-plate-art ${className}`} viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
