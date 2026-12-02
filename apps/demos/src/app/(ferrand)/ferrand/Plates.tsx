import type { ReactNode } from "react";
import { PHOTOS, photoSrc, type CraftKey, type PhotoKey } from "./data";

/* Drawn plates. Each photograph of the house has a drawing that stands in for it until the file exists:
   the atelier under snow, the bench from above, the calibre from the bridge side. Same three inks
   throughout (black, ivory, gold) so they read as one set of engravings. */

const f = (n: number) => n.toFixed(1);
const rnd = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const pt = (cx: number, cy: number, r: number, deg: number) => `${f(cx + r * Math.sin((deg * Math.PI) / 180))} ${f(cy - r * Math.cos((deg * Math.PI) / 180))}`;

function cog(cx: number, cy: number, R: number, r: number, n: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / n;
  for (let i = 0; i < n; i++) for (const [k, rad] of [[0, r], [0.22, R], [0.5, R], [0.72, r]] as const) {
    const t = i * step + step * k;
    pts.push(`${f(cx + rad * Math.cos(t))} ${f(cy + rad * Math.sin(t))}`);
  }
  return `M${pts.join("L")}Z`;
}

const Screw = ({ x, y, r = 4, turn = 0, fill = "url(#pl-blue)" }: { x: number; y: number; r?: number; turn?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <circle r={r + 1} fill="rgba(0,0,0,.6)" /><circle r={r} fill={fill} /><path d={`M${-r + 0.7} 0H${r - 0.7}`} stroke="rgba(4,6,12,.85)" strokeWidth={r / 4} />
  </g>
);
const Jewel = ({ x, y, r = 4 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 3} fill="url(#pl-gold)" /><circle r={r + 0.7} fill="#1a0507" /><circle r={r} fill="url(#pl-ruby)" /><circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.25} fill="#fff" opacity=".7" />
  </g>
);

const Defs = () => (
  <defs>
    <linearGradient id="pl-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd9a8" /><stop offset=".5" stopColor="#9c7d46" /><stop offset="1" stopColor="#d9bd82" /></linearGradient>
    <linearGradient id="pl-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f5f6" /><stop offset=".45" stopColor="#868d95" /><stop offset=".7" stopColor="#dfe2e5" /><stop offset="1" stopColor="#6d747c" /></linearGradient>
    <linearGradient id="pl-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7aa6ea" /><stop offset=".5" stopColor="#2c5cb0" /><stop offset="1" stopColor="#152f66" /></linearGradient>
    <radialGradient id="pl-ruby" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#f0586a" /><stop offset=".6" stopColor="#a8172b" /><stop offset="1" stopColor="#5c0812" /></radialGradient>
    <pattern id="pl-cotes" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
      <rect width="10" height="20" fill="rgba(232,220,196,.07)" /><rect x="10" width=".8" height="20" fill="rgba(232,220,196,.12)" />
    </pattern>
    <pattern id="pl-perlage" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="6" cy="6" r="5.7" fill="none" stroke="rgba(232,220,196,.08)" /><circle cx="0" cy="0" r="5.7" fill="none" stroke="rgba(232,220,196,.06)" /><circle cx="12" cy="12" r="5.7" fill="none" stroke="rgba(232,220,196,.06)" />
    </pattern>
    <pattern id="pl-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width=".7" height="5" fill="rgba(232,220,196,.07)" /></pattern>
  </defs>
);

/** Calibre F-312 from the bridge side. */
function MovementArt({ label }: { label: string }) {
  const [cx, cy] = [300, 200];
  const barrel = `M${pt(cx, cy, 158, 248)}A158 158 0 0 1 ${pt(cx, cy, 158, 22)}C${cx + 44} ${cy - 96} ${cx + 30} ${cy - 30} ${cx - 6} ${cy - 14}S${cx - 96} ${cy + 26} ${pt(cx, cy, 158, 248)}Z`;
  const train = `M${pt(cx, cy, 158, 34)}A158 158 0 0 1 ${pt(cx, cy, 158, 146)}C${cx + 70} ${cy + 96} ${cx + 30} ${cy + 76} ${cx + 34} ${cy + 40}S${cx + 60} ${cy - 40} ${pt(cx, cy, 158, 34)}Z`;
  const cockTip: [number, number] = [cx - 34, cy + 82];
  const cock = `M${pt(cx, cy, 158, 232)}C${cx - 100} ${cy + 80} ${cx - 64} ${cy + 62} ${cockTip[0] - 4} ${cockTip[1] - 12.4}A13 13 0 0 1 ${cockTip[0] + 4} ${cockTip[1] + 12.4}C${cx - 38} ${cy + 112} ${cx - 44} ${cy + 132} ${pt(cx, cy, 158, 200)}A158 158 0 0 1 ${pt(cx, cy, 158, 232)}Z`;
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <Defs />
      <radialGradient id="pl-mv-bg" cx=".5" cy=".42" r=".8"><stop offset="0" stopColor="#1d1811" /><stop offset="1" stopColor="#060606" /></radialGradient>
      <rect width="600" height="400" fill="url(#pl-mv-bg)" />
      <ellipse cx="312" cy="226" rx="196" ry="186" fill="rgba(0,0,0,.55)" />
      <circle cx={cx} cy={cy} r="176" fill="none" stroke="url(#pl-steel)" strokeWidth="9" />
      <circle cx={cx} cy={cy} r="171.5" fill="none" stroke="rgba(0,0,0,.6)" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="170" fill="#0e0c09" />
      <circle cx={cx} cy={cy} r="170" fill="url(#pl-perlage)" />

      {/* going train, seen in the gap between the bridges */}
      <path d={cog(cx + 22, cy + 34, 30, 25, 20)} fill="url(#pl-gold)" /><circle cx={cx + 22} cy={cy + 34} r="17" fill="#0e0c09" /><circle cx={cx + 22} cy={cy + 34} r="5" fill="url(#pl-gold)" />
      <path d={cog(cx - 4, cy + 4, 20, 16, 14)} fill="url(#pl-gold)" opacity=".9" /><circle cx={cx - 4} cy={cy + 4} r="4" fill="#0e0c09" />
      <path d={cog(cx + 4, cy + 96, 17, 13.5, 15)} fill="url(#pl-steel)" opacity=".85" /><circle cx={cx + 4} cy={cy + 96} r="8" fill="#0e0c09" /><circle cx={cx + 4} cy={cy + 96} r="2.4" fill="url(#pl-ruby)" />

      {/* balance */}
      <g>
        <circle cx={cockTip[0]} cy={cockTip[1]} r="50" fill="rgba(0,0,0,.45)" />
        <circle cx={cockTip[0]} cy={cockTip[1]} r="46" fill="none" stroke="url(#pl-gold)" strokeWidth="5.5" />
        <path d={`M${cockTip[0] - 46} ${cockTip[1]}H${cockTip[0] + 46}`} stroke="url(#pl-gold)" strokeWidth="4" transform={`rotate(24 ${cockTip[0]} ${cockTip[1]})`} />
        {[24, 114, 204, 294].map((a) => <circle key={a} cx={f(cockTip[0] + 42 * Math.cos((a * Math.PI) / 180))} cy={f(cockTip[1] + 42 * Math.sin((a * Math.PI) / 180))} r="3.4" fill="#ecd9a8" />)}
        {[9, 14, 19, 24].map((r) => <circle key={r} cx={cockTip[0]} cy={cockTip[1]} r={r} fill="none" stroke="#9fb3cc" strokeWidth=".8" opacity=".8" />)}
      </g>

      {/* bridges: stripes, a drawn bevel, jewels in gold chatons, blued screws */}
      {[barrel, train, cock].map((d, i) => (
        <g key={i}>
          <path d={d} fill="rgba(0,0,0,.5)" transform="translate(2.5 4)" />
          <path d={d} fill="#262016" /><path d={d} fill="rgba(201,169,97,.12)" /><path d={d} fill="url(#pl-cotes)" />
          <path d={d} fill="none" stroke="#ecd9a8" strokeWidth="2" strokeLinejoin="round" opacity=".92" />
          <path d={d} fill="none" stroke="rgba(0,0,0,.5)" strokeWidth=".6" />
        </g>
      ))}

      {/* ratchet and crown wheels on the barrel bridge */}
      <g>
        <path d={cog(cx - 64, cy - 66, 50, 45, 44)} fill="url(#pl-steel)" />
        {Array.from({ length: 36 }, (_, i) => <path key={i} d={`M${cx - 64} ${cy - 66}L${pt(cx - 64, cy - 66, 43, i * 10)}`} stroke="rgba(0,0,0,.2)" strokeWidth=".7" />)}
        <circle cx={cx - 64} cy={cy - 66} r="43" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth=".7" />
        <circle cx={cx - 64} cy={cy - 66} r="13" fill="url(#pl-steel)" stroke="rgba(0,0,0,.5)" /><Screw x={cx - 64} y={cy - 66} r={6.5} turn={-28} />
        <path d={cog(cx + 14, cy - 118, 26, 22, 24)} fill="url(#pl-steel)" /><circle cx={cx + 14} cy={cy - 118} r="19" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="5" />
        <Screw x={cx + 14} y={cy - 118} r={5} turn={50} />
      </g>

      <Jewel x={cx + 86} y={cy - 48} r={5} /><Jewel x={cx + 110} y={cy + 8} r={4} /><Jewel x={cx + 84} y={cy + 62} r={4.4} />
      <Jewel x={cockTip[0]} y={cockTip[1]} r={4.6} />
      <Screw x={cx - 128} y={cy - 12} turn={30} /><Screw x={cx - 30} y={cy - 142} turn={-50} /><Screw x={cx + 62} y={cy - 138} turn={80} />
      <Screw x={cx + 136} y={cy - 62} turn={12} /><Screw x={cx + 132} y={cy + 76} turn={-24} /><Screw x={cx + 52} y={cy + 86} turn={64} r={3.4} />
      <Screw x={cx - 82} y={cy + 122} turn={40} /><Screw x={cx - 104} y={cy + 104} turn={-64} r={3.4} />

      <path id="pl-mv-t1" d={`M${cx - 128} ${cy + 37}C${cx - 100} ${cy + 24} ${cx - 60} ${cy + 4} ${cx - 22} ${cy - 22}`} fill="none" />
      <text fontSize="10.5" fontStyle="italic" fill="#ecd9a8" opacity=".85" style={{ fontFamily: "var(--display)" }}><textPath href="#pl-mv-t1" startOffset="10%">Ferrand &amp; Co.</textPath></text>
      <text x={cx + 92} y={cy - 92} fontSize="6" letterSpacing="1.4" fill="#ecd9a8" opacity=".75" textAnchor="middle" transform={`rotate(38 ${cx + 92} ${cy - 92})`} style={{ fontFamily: "var(--sans)" }}>F-312 · 27 RUBIS</text>
      <text x={cx + 104} y={cy + 116} fontSize="5.4" letterSpacing="1.4" fill="#ecd9a8" opacity=".65" textAnchor="middle" transform={`rotate(-42 ${cx + 104} ${cy + 116})`} style={{ fontFamily: "var(--sans)" }}>LE SENTIER</text>
      <ellipse cx="236" cy="120" rx="170" ry="96" fill="#fff" opacity=".035" />
    </svg>
  );
}

/** The atelier on the Rue de la Golisse, a February evening. */
function AtelierArt({ label }: { label: string }) {
  const windows = Array.from({ length: 13 }, (_, i) => 196 + i * 21.4);
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <Defs />
      <linearGradient id="pl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#090a0d" /><stop offset=".62" stopColor="#1a1712" /><stop offset="1" stopColor="#2a2114" /></linearGradient>
      <linearGradient id="pl-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfc6b2" /><stop offset="1" stopColor="#6f6858" /></linearGradient>
      <linearGradient id="pl-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6b85a" stopOpacity=".5" /><stop offset="1" stopColor="#e6b85a" stopOpacity="0" /></linearGradient>
      <linearGradient id="pl-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#e0a23c" /></linearGradient>
      <linearGradient id="pl-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ece4d1" /><stop offset="1" stopColor="#a59c88" /></linearGradient>
      <rect width="600" height="400" fill="url(#pl-sky)" />
      <rect width="600" height="260" fill="url(#pl-hatch)" />
      <circle cx="486" cy="70" r="46" fill="#e8dcc4" opacity=".05" /><circle cx="486" cy="70" r="15" fill="#e8dcc4" opacity=".9" /><circle cx="491" cy="66" r="13.5" fill="#12110f" opacity=".5" />
      {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={f(rnd(i + 1) * 600)} cy={f(rnd(i + 60) * 190)} r={f(0.4 + rnd(i + 120) * 0.7)} fill="#e8dcc4" opacity={f(0.25 + rnd(i + 9) * 0.5)} />)}
      {/* the Risoux ridge, then the nearer slope with its firs */}
      <path d="M0 214L60 186L118 204L186 160L252 196L318 150L372 182L440 142L512 180L560 164L600 186V400H0Z" fill="#14130f" />
      <path d="M186 160L204 172L196 174L222 190M318 150L336 166L330 168L352 184M440 142L458 158L452 160L478 178" stroke="#cfc6b2" strokeWidth="1.2" fill="none" opacity=".4" />
      <path d="M0 262C90 236 170 250 250 244S430 226 600 250V400H0Z" fill="#1c1a15" />
      {[[36, 250, 1.15], [70, 256, .8], [98, 246, 1.3], [520, 244, 1.2], [552, 250, .85], [578, 240, 1.4], [142, 250, .7]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 -58L11 -30H6L16 -8H9L20 14H-20L-9 -8H-16L-6 -30H-11Z" fill="#0c0c0a" />
          <path d="M0 -58L11 -30H6L3 -36ZM6 -30L16 -8H9L5 -16ZM9 -8L20 14H12L7 2Z" fill="#cfc6b2" opacity=".5" />
        </g>
      ))}
      {/* the house: farm below, a ribbon of bench windows above */}
      <path d="M0 300C120 282 240 292 330 288S500 278 600 292V400H0Z" fill="url(#pl-snow)" opacity=".5" />
      <g>
        <path d="M168 300V212H488V300Z" fill="#110f0c" />
        <path d="M150 216L210 152H458L506 216Z" fill="url(#pl-roof)" />
        <path d="M436 152H458L506 216H474Z" fill="#000" opacity=".14" />
        <path d="M210 152H458L461 156H207Z" fill="#fbf5e6" />
        <path d="M236 168L222 206M300 160L297 210M372 160L378 210M424 164L440 208" stroke="#000" strokeWidth=".8" opacity=".09" />
        <path d="M150 216H506L500 223H156Z" fill="#0a0907" />
        <rect x="402" y="126" width="18" height="34" fill="#15120e" /><rect x="399" y="122" width="24" height="6" fill="#d6cdb9" />
        <path d="M411 120C404 106 420 100 412 86S424 66 416 52" stroke="#cfc6b2" strokeWidth="2.2" fill="none" opacity=".22" strokeLinecap="round" />
        <rect x="188" y="226" width="284" height="30" fill="#0a0907" />
        {windows.map((x, i) => <rect key={i} x={f(x)} y="229" width="17.6" height="24" fill="url(#pl-win)" opacity={i === 4 || i === 10 ? 0.55 : 1} />)}
        {windows.map((x, i) => <path key={i} d={`M${f(x + 8.8)} 229V253M${f(x)} 241H${f(x + 17.6)}`} stroke="#3a2a12" strokeWidth=".9" />)}
        <path d="M184 258H476" stroke="#d6cdb9" strokeWidth="3" />
        <rect x="306" y="266" width="24" height="34" fill="#2b2014" stroke="#5b4526" /><circle cx="325" cy="284" r="1.2" fill="#e6b85a" />
        <rect x="212" y="270" width="22" height="18" fill="#17130d" stroke="#3a2f1e" /><rect x="402" y="270" width="22" height="18" fill="#17130d" stroke="#3a2f1e" />
        <path d="M168 300H488L540 362H112Z" fill="url(#pl-glow)" />
      </g>
      <path d="M0 316C140 296 250 306 340 302S520 296 600 308V400H0Z" fill="url(#pl-snow)" opacity=".28" />
      <path d="M306 300C300 330 280 356 250 400M330 300C338 330 352 360 372 400" stroke="#0e0d0b" strokeWidth="1" fill="none" opacity=".55" />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={f(rnd(i + 300) * 600)} cy={f(rnd(i + 400) * 400)} r={f(0.6 + rnd(i + 500) * 1.3)} fill="#efe7d4" opacity={f(0.18 + rnd(i + 700) * 0.5)} />)}
    </svg>
  );
}

/** Bench four from above, mid-assembly. */
function BenchArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <Defs />
      <linearGradient id="pl-wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d160e" /><stop offset="1" stopColor="#0d0a07" /></linearGradient>
      <radialGradient id="pl-lamp" cx=".36" cy=".4" r=".75"><stop offset="0" stopColor="#f3d79a" stopOpacity=".22" /><stop offset="1" stopColor="#f3d79a" stopOpacity="0" /></radialGradient>
      <rect width="600" height="400" fill="url(#pl-wood)" />
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M0 ${f(8 + i * 15.6)}C150 ${f(2 + i * 15.6 + rnd(i) * 8)} 420 ${f(14 + i * 15.6 - rnd(i + 5) * 8)} 600 ${f(6 + i * 15.6)}`} stroke="#e8dcc4" strokeWidth=".6" fill="none" opacity={f(0.03 + rnd(i + 40) * 0.05)} />)}
      {/* the green of every Swiss bench, here in ink: a ruled mat */}
      <rect x="66" y="70" width="330" height="262" rx="5" fill="#14120e" stroke="rgba(232,220,196,.22)" />
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${88 + i * 22} 70V332`} stroke="#e8dcc4" strokeWidth=".4" opacity=".08" />)}
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M66 ${92 + i * 22}H396`} stroke="#e8dcc4" strokeWidth=".4" opacity=".08" />)}
      <rect width="600" height="400" fill="url(#pl-lamp)" />

      {/* movement holder with the calibre in it */}
      <g transform="translate(222 198)">
        <ellipse cx="6" cy="10" rx="86" ry="80" fill="rgba(0,0,0,.55)" />
        <rect x="-98" y="-22" width="196" height="44" rx="6" fill="url(#pl-steel)" opacity=".5" />
        <circle r="76" fill="#2b2a28" stroke="url(#pl-steel)" strokeWidth="5" />
        <circle r="60" fill="#0e0c09" /><circle r="60" fill="url(#pl-perlage)" />
        <path d="M-58 -14A60 60 0 0 1 20 -56C16 -30 6 -10 -8 -4S-40 6 -58 -14Z" fill="#262016" stroke="#ecd9a8" strokeWidth="1.3" />
        <path d="M-58 -14A60 60 0 0 1 20 -56C16 -30 6 -10 -8 -4S-40 6 -58 -14Z" fill="url(#pl-cotes)" />
        <path d="M30 -52A60 60 0 0 1 50 34C34 30 20 22 18 8S24 -30 30 -52Z" fill="#262016" stroke="#ecd9a8" strokeWidth="1.3" />
        <path d={cog(-22, -24, 17, 14.5, 22)} fill="url(#pl-steel)" /><Screw x={-22} y={-24} r={3} turn={20} />
        <circle cx="-14" cy="30" r="18" fill="none" stroke="url(#pl-gold)" strokeWidth="2.6" /><path d="M-32 30H4" stroke="url(#pl-gold)" strokeWidth="2" transform="rotate(30 -14 30)" /><circle cx="-14" cy="30" r="2" fill="url(#pl-ruby)" />
        <Jewel x={34} y={-18} r={2.6} /><Jewel x={38} y={10} r={2.2} /><Screw x={-44} y={-4} r={2.4} turn={40} /><Screw x={40} y={-38} r={2.4} turn={-30} />
        <circle cx="-84" cy="0" r="7" fill="url(#pl-steel)" stroke="rgba(0,0,0,.5)" /><circle cx="84" cy="0" r="7" fill="url(#pl-steel)" stroke="rgba(0,0,0,.5)" />
      </g>

      {/* tweezers, mid-reach */}
      <g transform="translate(116 124) rotate(34)">
        <path d="M4 4L150 9L150 13L4 12Z" fill="rgba(0,0,0,.5)" />
        <path d="M0 -4L150 0L0 4Z" fill="url(#pl-steel)" /><path d="M0 -4L150 0L0 -1Z" fill="#fff" opacity=".45" /><path d="M0 -6.5Q-6 0 0 6.5L22 3V-3Z" fill="url(#pl-steel)" />
      </g>
      {/* loupe */}
      <g transform="translate(118 296)">
        <ellipse cx="5" cy="7" rx="36" ry="34" fill="rgba(0,0,0,.5)" />
        <circle r="34" fill="#0b0a09" stroke="#3a352c" strokeWidth="1.2" /><circle r="25" fill="#11100e" stroke="url(#pl-steel)" strokeWidth="3" />
        <circle r="21" fill="#1f2a36" opacity=".8" /><path d="M-14 -8A18 18 0 0 1 4 -18" stroke="#fff" strokeWidth="2.4" fill="none" opacity=".5" strokeLinecap="round" />
      </g>
      {/* pegwood and a brass tray of screws */}
      <g transform="translate(312 318) rotate(-12)"><path d="M3 4H108V9H3Z" fill="rgba(0,0,0,.45)" /><path d="M0 -3H98L110 0L98 3H0Z" fill="#c9a36a" /><path d="M0 -3H98L110 0H0Z" fill="#e8cf9c" opacity=".6" /></g>
      <g transform="translate(332 112)">
        <ellipse cx="4" cy="6" rx="38" ry="38" fill="rgba(0,0,0,.5)" />
        <circle r="36" fill="url(#pl-gold)" /><circle r="30" fill="#3d2f16" /><circle r="30" fill="none" stroke="rgba(0,0,0,.4)" strokeWidth="2" />
        {[[-12, -8, 30], [6, -14, -40], [14, 4, 70], [-4, 10, 10], [-16, 12, -70], [4, 20, 44], [18, -6, 0]].map(([x, y, t], i) => <Screw key={i} x={x} y={y} r={2.8} turn={t} />)}
      </g>
      {/* five screwdrivers, largest blade nearest the hand */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${436 + i * 30} ${86 + i * 6})`}>
          <rect x="3" y="4" width={9 - i} height="214" rx="4" fill="rgba(0,0,0,.45)" />
          <rect x="-1" y="150" width={2} height={64 - i * 4} fill="url(#pl-steel)" />
          <rect x={-(8 - i) / 2} y="0" width={8 - i} height="152" rx="3" fill="url(#pl-steel)" />
          <rect x={-(9 - i) / 2} y="0" width={9 - i} height="20" rx="3.5" fill="#2a2620" stroke="rgba(255,255,255,.2)" />
          <rect x={-(8 - i) / 2} y="26" width={8 - i} height="5" fill={["#e6cf9a", "#c8443c", "#e8dcc4", "#4a86d8", "#8f8779"][i]} />
          {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${-(8 - i) / 2} ${96 + k * 5}H${(8 - i) / 2}`} stroke="rgba(0,0,0,.35)" strokeWidth=".8" />)}
        </g>
      ))}
      <rect x="418" y="60" width="164" height="16" rx="3" fill="#2a2018" stroke="rgba(232,220,196,.18)" />
    </svg>
  );
}

const ART: Partial<Record<PhotoKey, (p: { label: string }) => ReactNode>> = { movement: MovementArt, atelier: AtelierArt, bench: BenchArt };

/** A photograph of the house with its caption, or the drawing that stands in for it. */
export function Plate({ k, alt, caption, tag, className = "" }: { k: PhotoKey; alt: string; caption: string; tag: string; className?: string }) {
  const Art = ART[k];
  return (
    <figure className={`fr-plate ${className}`} data-photo={PHOTOS[k] || undefined}>
      <div className="fr-plate-img">
        {PHOTOS[k] ? <img src={photoSrc(k)} alt={alt} width={1500} height={1000} loading="lazy" decoding="async" /> : Art ? <Art label={alt} /> : null}
      </div>
      <figcaption><span className="fr-mono">{tag}</span>{caption}</figcaption>
    </figure>
  );
}

/** Five finishes, each drawn as it looks under the loupe. */
export function CraftDetail({ k }: { k: CraftKey }) {
  return (
    <svg className="fr-craft-art" viewBox="0 0 200 150" aria-hidden="true" focusable="false">
      <Defs />
      <rect width="200" height="150" fill="#0c0b09" />
      {k === "anglage" && (
        <>
          <rect width="200" height="150" fill="url(#pl-perlage)" />
          <path d="M0 150V58H84V98H200V150Z" fill="rgba(0,0,0,.6)" transform="translate(5 -12)" />
          <path d="M0 150V58H84V98H200V150Z" fill="#2a2318" /><path d="M0 150V58H84V98H200V150Z" fill="url(#pl-cotes)" />
          <path d="M0 58H84L95 47H0Z" fill="#f3e3b8" /><path d="M84 58V98L95 87V47Z" fill="#a98749" /><path d="M84 98H200V87H95Z" fill="#f3e3b8" />
          <path d="M0 47H95V87H200" stroke="#fff" strokeWidth=".8" fill="none" opacity=".7" />
          <path d="M84 58L95 47M84 98L95 87" stroke="rgba(0,0,0,.55)" strokeWidth=".7" />
          <circle cx="84" cy="98" r="15" fill="none" stroke="#e6cf9a" strokeWidth=".7" strokeDasharray="1.5 2.5" />
          <Screw x={42} y={104} r={7} turn={32} />
        </>
      )}
      {k === "poli" && (
        <>
          <linearGradient id="pl-mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#dfe3e7" /><stop offset="1" stopColor="#aeb4bb" /></linearGradient>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${56 + i * 88} 75)`}>
              <ellipse cx="3" cy="7" rx="35" ry="50" fill="rgba(0,0,0,.6)" />
              <path d="M0 -50C22 -50 32 -32 32 -14C32 6 22 14 22 26A22 22 0 0 1 -22 26C-22 14 -32 6 -32 -14C-32 -32 -22 -50 0 -50Z" fill={i ? "#030303" : "url(#pl-mirror)"} stroke={i ? "#8a9098" : "#fff"} strokeWidth={i ? 0.8 : 0.6} />
              <circle cy="-20" r="9" fill="#0c0b09" stroke={i ? "#5c6168" : "#8a9098"} strokeWidth=".8" /><circle cy="-20" r="4.4" fill="url(#pl-ruby)" />
              <circle cy="26" r="7.5" fill={i ? "#060606" : "#f4f5f6"} stroke={i ? "#5c6168" : "#8a9098"} strokeWidth=".8" /><path d="M-6 26H6" stroke={i ? "#3a3d42" : "#6d747c"} strokeWidth="1.6" transform={`rotate(${i ? 20 : -35} 0 26)`} />
              {i === 1 && <path d="M-27 -30C-22 -44 -10 -48 0 -48" stroke="#fff" strokeWidth="1.1" fill="none" opacity=".75" strokeLinecap="round" />}
            </g>
          ))}
          <path d="M92 40A30 30 0 0 1 108 40" stroke="#e6cf9a" strokeWidth=".8" fill="none" /><path d="M108 40L104.5 37.4M108 40L104.2 42" stroke="#e6cf9a" strokeWidth=".8" fill="none" />
        </>
      )}
      {k === "cotes" && (
        <>
          <linearGradient id="pl-stripe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a301f" /><stop offset=".5" stopColor="#d8c08a" /><stop offset="1" stopColor="#2a2216" /></linearGradient>
          <pattern id="pl-lap" width="22" height="5" patternUnits="userSpaceOnUse"><path d="M0 5Q11 -1 22 5" stroke="rgba(255,255,255,.2)" strokeWidth=".5" fill="none" /></pattern>
          <clipPath id="pl-loupe"><circle cx="100" cy="75" r="60" /></clipPath>
          <g clipPath="url(#pl-loupe)"><g transform="rotate(-24 100 75)">
            {Array.from({ length: 11 }, (_, i) => <g key={i}><rect x={-22 + i * 22} y="-40" width="22" height="230" fill="url(#pl-stripe)" /><rect x={-22 + i * 22} y="-40" width="22" height="230" fill="url(#pl-lap)" /></g>)}
          </g></g>
          <circle cx="100" cy="75" r="60" fill="none" stroke="url(#pl-steel)" strokeWidth="3" /><circle cx="100" cy="75" r="64.5" fill="none" stroke="rgba(232,220,196,.2)" strokeWidth=".7" />
          <path d="M76 44A40 40 0 0 1 112 38" stroke="#fff" strokeWidth="2" fill="none" opacity=".35" strokeLinecap="round" />
        </>
      )}
      {k === "blued" && (
        <>
          <radialGradient id="pl-flame" cx=".5" cy="1" r=".8"><stop offset="0" stopColor="#e07a2a" stopOpacity=".5" /><stop offset="1" stopColor="#e07a2a" stopOpacity="0" /></radialGradient>
          <rect width="200" height="150" fill="url(#pl-flame)" />
          {Array.from({ length: 150 }, (_, i) => <rect key={i} x={f(rnd(i + 1) * 200)} y={f(52 + rnd(i + 200) * 98)} width={f(2 + rnd(i + 30) * 5)} height={f(0.8 + rnd(i + 90) * 1.4)} fill={["#e6cf9a", "#9c7d46", "#c9a961", "#6b5630"][i % 4]} opacity={f(0.35 + rnd(i + 60) * 0.5)} transform={`rotate(${f(rnd(i + 11) * 180)} ${f(rnd(i + 1) * 200)} ${f(52 + rnd(i + 200) * 98)})`} />)}
          {([[44, "#e3c267", "#8f7430", -30], [100, "#8a56b8", "#3c2060", 40], [156, "#6f9fe6", "#1c3f8c", 12]] as const).map(([x, a, b, t], i) => (
            <g key={i} transform={`translate(${x} 80)`}>
              <linearGradient id={`pl-scr${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
              <ellipse cx="3" cy="5" rx="21" ry="20" fill="rgba(0,0,0,.6)" />
              <circle r="20" fill={`url(#pl-scr${i})`} stroke="rgba(0,0,0,.5)" /><circle r="16.4" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth=".7" />
              <path d="M-17 0H17" stroke="rgba(4,6,12,.85)" strokeWidth="4.4" transform={`rotate(${t})`} />
              <path d="M-12 -10A16 16 0 0 1 2 -16" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".55" strokeLinecap="round" />
            </g>
          ))}
          <path d="M44 34H156" stroke="#e6cf9a" strokeWidth=".7" /><path d="M156 34L151.5 31.4M156 34L151.5 36.6" stroke="#e6cf9a" strokeWidth=".7" fill="none" />
        </>
      )}
      {k === "enamel" && (
        <>
          <radialGradient id="pl-kiln" cx=".5" cy=".55" r=".6"><stop offset="0" stopColor="#e6792a" stopOpacity=".55" /><stop offset=".7" stopColor="#b8431c" stopOpacity=".14" /><stop offset="1" stopColor="#b8431c" stopOpacity="0" /></radialGradient>
          <radialGradient id="pl-enamel" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#16161a" /><stop offset=".8" stopColor="#060607" /><stop offset="1" stopColor="#000" /></radialGradient>
          <rect width="200" height="150" fill="url(#pl-kiln)" />
          <ellipse cx="103" cy="84" rx="60" ry="58" fill="rgba(0,0,0,.6)" />
          <circle cx="100" cy="75" r="58" fill="#b87333" /><circle cx="100" cy="75" r="55.5" fill="url(#pl-enamel)" />
          {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${pt(100, 75, i % 5 ? 49.5 : 46, i * 6)}L${pt(100, 75, 52, i * 6)}`} stroke="#e8dcc4" strokeWidth={i % 5 ? 0.45 : 1} opacity=".9" />)}
          <text x="100" y="56" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#e8dcc4" style={{ fontFamily: "var(--display)" }}>Ferrand &amp; Co.</text>
          <path d="M62 52C70 34 92 24 114 27C96 31 78 42 68 60Z" fill="#fff" opacity=".2" />
          <path d="M132 112C124 120 112 125 100 126" stroke="#f0a060" strokeWidth="1.4" fill="none" opacity=".5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
