import type { CSSProperties, ReactNode, Ref } from "react";
import type { Watch } from "./data";

/**
 * The drawing kit for every watch on the site. A watch is two layers: an HTML disc behind for the dial
 * finish (conic gradients do a sunburst far better than SVG can) and one SVG on top for the case, lugs,
 * strap, crown, indices, hands and crystal. Drawn on a 400 × 480 sheet, centre (200, 240), dial radius 138.
 */
export const CX = 200;
export const CY = 240;
export const RD = 138;

const rad = (deg: number) => (deg * Math.PI) / 180;
const f = (n: number) => n.toFixed(2);
/** A point `r` from the centre at `deg` clockwise from twelve o'clock. */
export const at = (deg: number, r: number, cx = CX, cy = CY): [number, number] => [cx + r * Math.sin(rad(deg)), cy - r * Math.cos(rad(deg))];

/** `count` radial strokes between two radii, as one path. */
export function ticks(count: number, r0: number, r1: number, cx = CX, cy = CY, keep?: (i: number) => boolean) {
  let d = "";
  for (let i = 0; i < count; i++) {
    if (keep && !keep(i)) continue;
    const a = (i * 360) / count;
    const [x0, y0] = at(a, r0, cx, cy);
    const [x1, y1] = at(a, r1, cx, cy);
    d += `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`;
  }
  return d;
}

/** An arc of radius `r` from `a0` to `a1` (degrees clockwise from twelve). */
export function arc(r: number, a0: number, a1: number, cx = CX, cy = CY) {
  const [x0, y0] = at(a0, r, cx, cy);
  const [x1, y1] = at(a1, r, cx, cy);
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
}

export type Tone = Pick<Watch, "dial" | "dialEdge" | "caseA" | "caseB" | "handA" | "handB" | "strap" | "ink">;
export type Finish = "sunburst" | "silver" | "enamel";

const LUG = "M281 113.8V80Q281 71 289.5 71H294.5Q302 71 303.2 79C306 106 318 139 329.9 165A150 150 0 0 0 281 113.8Z";

/** Case, lugs, strap and crown, with a clear opening where the dial disc shows through. */
function Case({ id, t, pushers, crown }: { id: string; t: Tone; pushers?: boolean; crown?: ReactNode }) {
  const strap = (
    <g mask={`url(#${id}-strap)`}>
      <path d="M120 0H280V132H120Z" fill={`url(#${id}-leather)`} />
      <path d="M120 0H280V132H120Z" fill={`url(#${id}-sheen)`} />
      <path d="M129.5 0V118M270.5 0V118" stroke={t.ink} strokeOpacity=".32" strokeWidth="1.1" strokeDasharray="5 4.2" fill="none" />
      <path d="M121 0V124M279 0V124" stroke="#fff" strokeOpacity=".07" strokeWidth="1" fill="none" />
    </g>
  );
  const lugs = (
    <>
      <path d={LUG} fill={`url(#${id}-lug)`} stroke="rgba(0,0,0,.55)" strokeWidth=".7" />
      <path d="M284.4 112V81Q284.8 74.6 290.4 74.4" stroke="rgba(0,0,0,.28)" strokeWidth="1.2" fill="none" />
      <path d="M302.4 80C305.4 106 317 138 328.4 162.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </>
  );
  return (
    <>
      <defs>
        <linearGradient id={`${id}-m1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.caseA} /><stop offset=".2" stopColor={t.caseB} /><stop offset=".36" stopColor={t.caseA} />
          <stop offset=".55" stopColor={t.caseB} /><stop offset=".7" stopColor={t.caseA} /><stop offset=".86" stopColor={t.caseB} /><stop offset="1" stopColor={t.caseA} />
        </linearGradient>
        <linearGradient id={`${id}-m2`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.caseB} /><stop offset=".24" stopColor={t.caseA} /><stop offset=".5" stopColor={t.caseB} /><stop offset=".74" stopColor={t.caseA} /><stop offset="1" stopColor={t.caseB} />
        </linearGradient>
        <linearGradient id={`${id}-lug`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={t.caseB} /><stop offset=".16" stopColor={t.caseA} /><stop offset=".5" stopColor={t.caseB} /><stop offset=".86" stopColor={t.caseA} /><stop offset="1" stopColor={t.caseB} />
        </linearGradient>
        <linearGradient id={`${id}-crown`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.caseB} /><stop offset=".3" stopColor={t.caseA} /><stop offset=".62" stopColor={t.caseB} /><stop offset="1" stopColor={t.caseA} />
        </linearGradient>
        <linearGradient id={`${id}-leather`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" /><stop offset=".07" stopColor={t.strap} /><stop offset=".93" stopColor={t.strap} /><stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset=".1" stopColor="#fff" stopOpacity="0" /><stop offset=".42" stopColor="#fff" stopOpacity=".09" /><stop offset=".6" stopColor="#fff" stopOpacity=".03" /><stop offset=".9" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="46"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <mask id={`${id}-strap`} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="240">
          <rect width="400" height="140" fill={`url(#${id}-fade)`} />
          <circle cx={CX} cy={CY} r="141" fill="#000" />
        </mask>
        <radialGradient id={`${id}-glass`} cx=".3" cy=".22" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <clipPath id={`${id}-clip`}><circle cx={CX} cy={CY} r={RD} /></clipPath>
        <filter id={`${id}-sh`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="1.6" dy="3.2" stdDeviation="2.2" floodColor="#000" floodOpacity=".55" /></filter>
      </defs>
      {strap}
      <g transform="translate(0 480) scale(1 -1)">{strap}</g>
      {lugs}
      <g transform="translate(400 0) scale(-1 1)">{lugs}</g>
      <g transform="translate(0 480) scale(1 -1)">{lugs}</g>
      <g transform="translate(400 480) scale(-1 -1)">{lugs}</g>
      {pushers && [-30, 30].map((r) => {
        const [x, y] = at(90 + r, 152);
        return (
          <g key={r} transform={`translate(${f(x)} ${f(y)}) rotate(${r})`}>
            <rect x="-3" y="-4.5" width="7" height="9" fill={t.caseB} />
            <rect x="3" y="-7.5" width="13" height="15" rx="3" fill={`url(#${id}-crown)`} stroke="rgba(0,0,0,.45)" strokeWidth=".6" />
          </g>
        );
      })}
      {crown ?? <Crown id={id} t={t} />}
      <circle cx={CX} cy={CY} r="145.5" fill="none" stroke={`url(#${id}-m1)`} strokeWidth="13" />
      <circle cx={CX} cy={CY} r="152" fill="none" stroke="rgba(0,0,0,.55)" strokeWidth=".8" />
      <circle cx={CX} cy={CY} r="143" fill="none" stroke={`url(#${id}-m2)`} strokeWidth="8" />
      <circle cx={CX} cy={CY} r="147.1" fill="none" stroke="rgba(0,0,0,.4)" strokeWidth=".7" />
      <circle cx={CX} cy={CY} r="139" fill="none" stroke="rgba(0,0,0,.65)" strokeWidth="1.5" />
      <path d={arc(149.6, 292, 344)} stroke="#fff" strokeOpacity=".8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d={arc(143, 300, 338)} stroke="#fff" strokeOpacity=".55" strokeWidth=".9" fill="none" strokeLinecap="round" />
      <path d={arc(149.6, 118, 160)} stroke="#fff" strokeOpacity=".3" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* the flange between crystal and dial */}
      <circle cx={CX} cy={CY} r="135.8" fill="none" stroke="rgba(0,0,0,.42)" strokeWidth="4.6" />
      <circle cx={CX} cy={CY} r="133.4" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth=".6" />
    </>
  );
}

export function Crown({ id, t }: { id: string; t: Tone }) {
  return (
    <g className="fr-w-crown">
      <rect x="349" y="233" width="8" height="14" fill={t.caseB} />
      <rect x="355" y="225.5" width="19.5" height="29" rx="3.6" fill={`url(#${id}-crown)`} stroke="rgba(0,0,0,.5)" strokeWidth=".6" />
      <path className="fr-w-flutes" d="M357 229.5H373M357 233.4H373M357 237.3H373M357 241.2H373M357 245.1H373M357 249H373" stroke="rgba(0,0,0,.4)" strokeWidth=".9" />
      <rect x="371.4" y="228" width="2.2" height="24" rx="1.1" fill="#fff" opacity=".5" />
    </g>
  );
}

/** The whole watch. `children` are drawn on the dial, under the crystal. */
export function WatchFrame({ id, t, finish, pushers, crown, children, className = "", label, style }: {
  id: string; t: Tone; finish: Finish; pushers?: boolean; crown?: ReactNode; children: ReactNode; className?: string; label?: string; style?: CSSProperties;
}) {
  return (
    <div className={`fr-w ${className}`} data-finish={finish} role={label ? "img" : undefined} aria-label={label} style={{ ["--dial" as string]: t.dial, ["--dial-edge" as string]: t.dialEdge, ...style }}>
      <div className="fr-w-dial" aria-hidden="true" />
      <svg className="fr-w-svg" viewBox="0 0 400 480" aria-hidden={label ? true : undefined} focusable="false">
        <Case id={id} t={t} pushers={pushers} crown={crown} />
        {children}
        <ellipse cx="136" cy="146" rx="158" ry="112" fill={`url(#${id}-glass)`} clipPath={`url(#${id}-clip)`} pointerEvents="none" />
        <path d={arc(130, 300, 338)} stroke="#fff" strokeOpacity=".16" strokeWidth="2.4" fill="none" strokeLinecap="round" pointerEvents="none" />
      </svg>
    </div>
  );
}

/** Minute track: sixty hairlines with a heavier stroke every five minutes. */
export function Track({ ink, fine = 60 }: { ink: string; fine?: number }) {
  return (
    <>
      <path d={ticks(fine, 126.5, 131)} stroke={ink} strokeOpacity=".62" strokeWidth=".7" fill="none" />
      <path d={ticks(12, 124, 131)} stroke={ink} strokeOpacity=".9" strokeWidth="1.3" fill="none" />
    </>
  );
}

/** Applied batons with two facets each; a double baton at twelve. `skip` lists the hours left out. */
export function Batons({ a, b, skip = [], r0 = 101, r1 = 121, w = 6 }: { a: string; b: string; skip?: number[]; r0?: number; r1?: number; w?: number }) {
  const baton = (x: number, len: number, key?: string) => (
    <g key={key}>
      <rect x={x - w / 2 + 1} y={CY - r1 + 1.6} width={w} height={len} fill="rgba(0,0,0,.4)" />
      <rect x={x - w / 2} y={CY - r1} width={w / 2} height={len} fill={a} />
      <rect x={x} y={CY - r1} width={w / 2} height={len} fill={b} />
      <rect x={x - w / 2} y={CY - r1} width={w} height="1.2" fill="#fff" opacity=".75" />
    </g>
  );
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => skip.includes(i) ? null : (
        <g key={i} transform={`rotate(${i * 30} ${CX} ${CY})`}>
          {i === 0 ? [baton(CX - 4.6, r1 - r0, "l"), baton(CX + 4.6, r1 - r0, "r")] : baton(CX, i % 3 === 0 ? r1 - r0 : r1 - r0 - 3)}
        </g>
      ))}
    </g>
  );
}

/** A dauphine hand: a kite filed into two facets, one bright and one in shade. */
export function Dauphine({ angle, len, w, a, b, tail = 15, innerRef, className }: { angle: number; len: number; w: number; a: string; b: string; tail?: number; innerRef?: Ref<SVGGElement>; className?: string }) {
  return (
    <g ref={innerRef} className={className} transform={`rotate(${angle} ${CX} ${CY})`}>
      <path d={`M${CX} ${CY - len}L${CX - w / 2} ${CY - 13}L${CX} ${CY + tail}Z`} fill={a} />
      <path d={`M${CX} ${CY - len}L${CX + w / 2} ${CY - 13}L${CX} ${CY + tail}Z`} fill={b} />
    </g>
  );
}

/** A thin needle on its own centre, for seconds, counters and gauges. */
export function Needle({ cx, cy, angle, len, color, tail = 7, w = 1.5, innerRef, className }: { cx: number; cy: number; angle: number; len: number; color: string; tail?: number; w?: number; innerRef?: Ref<SVGGElement>; className?: string }) {
  return (
    <g ref={innerRef} className={className} transform={`rotate(${angle} ${cx} ${cy})`}>
      <path d={`M${cx - w / 2} ${cy + tail}L${cx - w / 5} ${cy - len}L${cx + w / 5} ${cy - len}L${cx + w / 2} ${cy + tail}Z`} fill={color} />
      <circle cx={cx} cy={cy} r={w * 1.5} fill={color} />
      <circle cx={cx} cy={cy} r={w * 0.5} fill="rgba(0,0,0,.55)" />
    </g>
  );
}

/** A recessed sub-dial with concentric azurage and its own track. */
export function Subdial({ cx, cy, r, ink, count = 12, light, children }: { cx: number; cy: number; r: number; ink: string; count?: number; light?: boolean; children?: ReactNode }) {
  const ring = light ? "rgba(60,40,20,.1)" : "rgba(255,255,255,.07)";
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 1.6} fill={light ? "rgba(60,40,20,.28)" : "rgba(0,0,0,.5)"} />
      <circle cx={cx} cy={cy} r={r} fill={light ? "rgba(255,255,255,.22)" : "rgba(0,0,0,.3)"} stroke={light ? "rgba(255,255,255,.6)" : "rgba(255,255,255,.16)"} strokeWidth=".7" />
      {[0.22, 0.36, 0.5, 0.64, 0.78].map((k) => <circle key={k} cx={cx} cy={cy} r={r * k} fill="none" stroke={ring} strokeWidth=".6" />)}
      <path d={ticks(count, r - 5.5, r - 1.8, cx, cy)} stroke={ink} strokeOpacity=".78" strokeWidth=".8" fill="none" />
      {children}
    </g>
  );
}

/** The signature on the dial. */
export function Brand({ y, ink, sub = "Le Sentier" }: { y: number; ink: string; sub?: string }) {
  return (
    <g fill={ink}>
      <text x={CX} y={y} textAnchor="middle" fontSize="13.5" fontStyle="italic" style={{ fontFamily: "var(--display)" }}>Ferrand &amp; Co.</text>
      <text x={CX} y={y + 10.5} textAnchor="middle" fontSize="4.6" letterSpacing="1.9" opacity=".7" style={{ fontFamily: "var(--sans)" }}>{sub.toUpperCase()}</text>
    </g>
  );
}

const Boss = ({ a, b }: { a: string; b: string }) => (
  <>
    <circle cx={CX} cy={CY} r="6.2" fill={b} />
    <circle cx={CX} cy={CY} r="4.6" fill={a} />
    <circle cx={CX} cy={CY} r="1.5" fill="rgba(0,0,0,.6)" />
  </>
);

/** Hour and minute hands at ten past ten, with their shadow, and the centre boss. */
export function Hands({ id, t, hour = 305, minute = 60, children }: { id: string; t: Tone; hour?: number; minute?: number; children?: ReactNode }) {
  return (
    <>
      <g filter={`url(#${id}-sh)`}>
        <Dauphine angle={hour} len={78} w={13} a={t.handA} b={t.handB} />
        <Dauphine angle={minute} len={118} w={10.5} a={t.handA} b={t.handB} />
        {children}
      </g>
      <Boss a={t.handA} b={t.handB} />
    </>
  );
}

/** One of the four watches of the collection, drawn large. */
export function WatchArt({ w, className, label }: { w: Watch; className?: string; label: string }) {
  const id = `fr-${w.slug}`;
  if (w.kind === "calendar") {
    const win = (x: number, text: string) => (
      <g>
        <rect x={x - 17.5} y="190.4" width="35" height="16.6" rx="1.6" fill="rgba(60,40,20,.35)" />
        <rect x={x - 16.5} y="191" width="33" height="15.4" rx="1.2" fill="#fbf7ee" stroke={w.handB} strokeWidth=".9" />
        <text x={x} y="202.6" textAnchor="middle" fontSize="9.2" letterSpacing="1.2" fill="#2a1e14" style={{ fontFamily: "var(--sans)" }}>{text}</text>
      </g>
    );
    return (
      <WatchFrame id={id} t={w} finish="silver" label={label} className={className}>
        <Track ink={w.ink} />
        <Batons a={w.handA} b={w.handB} skip={[6]} />
        {win(182.5, "MON")}
        {win(217.5, "MAR")}
        <Brand y={168} ink={w.ink} sub="Quantième annuel" />
        <Subdial cx={CX} cy={300} r={30} ink={w.ink} count={31} light>
          {[1, 8, 15, 22, 29].map((n) => {
            const [x, y] = at(((n - 1) * 360) / 31, 17.5, CX, 300);
            return <text key={n} x={f(x)} y={f(y + 2.4)} textAnchor="middle" fontSize="6.4" fill={w.ink} style={{ fontFamily: "var(--sans)" }}>{n}</text>;
          })}
          <Needle cx={CX} cy={300} angle={(17 * 360) / 31} len={24} color={w.handB} tail={6} w={1.7} />
        </Subdial>
        <Hands id={id} t={w} />
      </WatchFrame>
    );
  }
  if (w.kind === "tourbillon") {
    const c = 298;
    return (
      <WatchFrame id={id} t={w} finish="enamel" label={label} className={className}>
        <Track ink={w.ink} />
        <Batons a={w.handA} b={w.handB} skip={[6]} />
        <Brand y={186} ink={w.ink} sub="Tourbillon" />
        <circle cx={CX} cy={c} r="39.5" fill="rgba(0,0,0,.6)" />
        <circle cx={CX} cy={c} r="37" fill="#08080a" stroke={`url(#${id}-m2)`} strokeWidth="2.6" />
        <circle cx={CX} cy={c} r="31" fill="none" stroke="rgba(232,220,196,.1)" strokeWidth=".6" strokeDasharray="1 3.2" />
        <g className="fr-cage" style={{ transformOrigin: `${CX}px ${c}px` }}>
          <circle cx={CX} cy={c} r="29" fill="none" stroke={w.handB} strokeWidth="1.5" />
          {[0, 120, 240].map((a) => {
            const [x, y] = at(a, 29, CX, c);
            return <g key={a}><path d={`M${CX} ${c}L${f(x)} ${f(y)}`} stroke={w.handA} strokeWidth="2.3" strokeLinecap="round" /><circle cx={f(x)} cy={f(y)} r="2.3" fill="#3566b0" /></g>;
          })}
          <g className="fr-cage-balance" style={{ transformOrigin: `${CX}px ${c}px` }}>
            <circle cx={CX} cy={c} r="19" fill="none" stroke="#c9a961" strokeWidth="2.4" />
            <path d={`M${CX - 19} ${c}H${CX + 19}M${CX} ${c - 19}V${c + 19}`} stroke="#c9a961" strokeWidth="1.5" />
            {[45, 135, 225, 315].map((a) => { const [x, y] = at(a, 19, CX, c); return <circle key={a} cx={f(x)} cy={f(y)} r="1.9" fill="#e6cf9a" />; })}
          </g>
          <circle cx={CX} cy={c} r="3" fill="#b3202a" />
          <circle cx={CX} cy={c} r="1.2" fill="#f3b8b8" />
        </g>
        <path d={`M${CX - 38} ${c - 3.2}H${CX - 9}A9.4 9.4 0 0 1 ${CX + 9} ${c - 3.2}H${CX + 38}A3.2 3.2 0 0 1 ${CX + 38} ${c + 3.2}H${CX + 9}A9.4 9.4 0 0 1 ${CX - 9} ${c + 3.2}H${CX - 38}A3.2 3.2 0 0 1 ${CX - 38} ${c - 3.2}Z`} fill={`url(#${id}-m1)`} stroke="rgba(0,0,0,.6)" strokeWidth=".6" />
        <path d={`M${CX - 37} ${c - 2.2}H${CX - 10}M${CX + 10} ${c - 2.2}H${CX + 37}`} stroke="#fff" strokeOpacity=".7" strokeWidth=".7" />
        <circle cx={CX} cy={c} r="5.2" fill="#c9a961" /><circle cx={CX} cy={c} r="3.1" fill="#b3202a" /><circle cx={CX - 0.9} cy={c - 1} r=".9" fill="#f3b8b8" />
        <circle cx={CX - 33.5} cy={c} r="2.3" fill="#3566b0" /><circle cx={CX + 33.5} cy={c} r="2.3" fill="#3566b0" />
        <path d={`M${CX - 35} ${c}H${CX - 32}M${CX + 32} ${c}H${CX + 35}`} stroke="rgba(0,0,0,.6)" strokeWidth=".7" />
        <Hands id={id} t={w} />
      </WatchFrame>
    );
  }
  if (w.kind === "chrono") {
    return (
      <WatchFrame id={id} t={w} finish="sunburst" pushers label={label} className={className}>
        <path d={ticks(240, 128, 131)} stroke={w.ink} strokeOpacity=".5" strokeWidth=".5" fill="none" />
        <Track ink={w.ink} />
        <Batons a={w.handA} b={w.handB} skip={[3, 9]} />
        <Brand y={184} ink={w.ink} sub="Chronographe" />
        <Subdial cx={148} cy={CY} r={29} ink={w.ink} count={12}>
          <Needle cx={148} cy={CY} angle={222} len={22} color={w.handA} tail={6} w={1.5} />
        </Subdial>
        <Subdial cx={252} cy={CY} r={29} ink={w.ink} count={30}>
          {[10, 20, 30].map((n) => {
            const [x, y] = at(n * 12, 16.5, 252, CY);
            return <text key={n} x={f(x)} y={f(y + 2.3)} textAnchor="middle" fontSize="6.2" fill={w.ink} style={{ fontFamily: "var(--sans)" }}>{n}</text>;
          })}
          <Needle cx={252} cy={CY} angle={0} len={22} color={w.handA} tail={6} w={1.5} />
        </Subdial>
        <text x={CX} y="302" textAnchor="middle" fontSize="5" letterSpacing="1.8" fill={w.ink} opacity=".7" style={{ fontFamily: "var(--sans)" }}>ROUE À COLONNES</text>
        <Hands id={id} t={w}>
          <Needle cx={CX} cy={CY} angle={0} len={124} color="#d9a441" tail={30} w={2} />
        </Hands>
      </WatchFrame>
    );
  }
  return (
    <WatchFrame id={id} t={w} finish="sunburst" label={label} className={className}>
      <Track ink={w.ink} />
      <Batons a={w.handA} b={w.handB} skip={[6]} />
      <Brand y={184} ink={w.ink} />
      <Subdial cx={CX} cy={300} r={30} ink={w.ink} count={12}>
        <path d={ticks(60, 26, 28.2, CX, 300)} stroke={w.ink} strokeOpacity=".45" strokeWidth=".5" fill="none" />
        <Needle cx={CX} cy={300} angle={222} len={24} color="#3f78c8" tail={7} w={1.6} />
      </Subdial>
      <Hands id={id} t={w} />
    </WatchFrame>
  );
}
