import { getI18n } from "@/kit/i18n/server";
import { PHOTOS, PHOTO_META, photoSrc, type PhotoKey } from "./data";
import { C, Grass, Hatch, INK, Pine, Smoke, Tree, smooth } from "./art";
import { I18N } from "./i18n";

/**
 * A photograph once its file has landed (flag in PHOTOS), and until then a drawing of the same
 * subject in the hand of the grounds map. Both keep the photo's aspect ratio, so nothing moves.
 */
export async function PhotoSlot({ k, className = "", eager }: { k: PhotoKey; className?: string; eager?: boolean }) {
  const { t } = await getI18n(I18N);
  const m = PHOTO_META[k];
  if (PHOTOS[k]) return <img className={className} src={photoSrc(k)} alt={t(m.alt)} width={m.w} height={m.h} loading={eager ? "eager" : "lazy"} decoding="async" />;
  const Draw = DRAWINGS[k];
  return (
    <svg className={`${className} ah-drawn`} viewBox={k === "trail" ? "0 0 480 600" : "0 0 600 400"} role="img" aria-label={`${t({ en: "Drawing", fr: "Dessin", ar: "رسم", da: "رسمة" })}: ${t(m.alt)}`} preserveAspectRatio="xMidYMid slice">
      <Draw id={`d-${k}`} />
    </svg>
  );
}

const stroke = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Ridge({ id, y = 170, w = 600 }: { id: string; y?: number; w?: number }) {
  const back = `M0 ${y} C ${w * 0.18} ${y - 46}, ${w * 0.36} ${y - 20}, ${w * 0.52} ${y - 52} S ${w * 0.82} ${y - 40}, ${w} ${y - 18} L${w} ${y + 60} L0 ${y + 60}Z`;
  const front = `M0 ${y + 24} C ${w * 0.2} ${y - 6}, ${w * 0.4} ${y + 22}, ${w * 0.6} ${y - 4} S ${w * 0.86} ${y + 16}, ${w} ${y + 6} L${w} ${y + 70} L0 ${y + 70}Z`;
  return (
    <g>
      <path d={back} fill="#dfe0cc" />
      <path d={front} fill="#c9d0b6" {...stroke} strokeWidth={1.4} />
      <path d={front} fill={`url(#${id}-h)`} />
    </g>
  );
}

function Sauna({ id }: { id: string }) {
  return (
    <>
      <defs><Hatch id={`${id}-h`} gap={5} /></defs>
      <rect width="600" height="400" fill={C.paper} />
      <circle cx="476" cy="78" r="26" fill={C.glow} stroke={INK} strokeWidth="1.2" />
      <Ridge id={id} y={168} />
      <path d="M0 236 C 160 220, 420 226, 600 214 L600 400 L0 400Z" fill={C.paper2} stroke={INK} strokeWidth="1.4" />
      {[[40, 222], [80, 228], [118, 220]].map(([x, y], i) => <Pine key={i} x={x} y={y} h={58 + i * 6} />)}
      {/* birches */}
      {[[474, 300, 0], [516, 312, 1], [556, 296, 4]].map(([x, y, t]) => (
        <g key={x}>
          <rect x={x - 4} y={y - 120} width="8" height="122" fill="#fbf7ee" stroke={INK} strokeWidth="1.3" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 4} ${y - 100 + i * 26} h5`} stroke={INK} strokeWidth="2" />)}
          <Tree x={x} y={y - 120} r={22} tone={t} />
        </g>
      ))}
      {/* the hut */}
      <path d="M150 206 L250 138 L350 206Z" fill={C.slate} {...stroke} />
      <path d="M150 206 L250 138 L350 206Z" fill={`url(#${id}-h)`} />
      <rect x="300" y="142" width="16" height="40" fill={C.slate} {...stroke} />
      <Smoke x={308} y={138} s={1.6} />
      <rect x="170" y="204" width="160" height="96" fill={C.cedar} {...stroke} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={178 + i * 13} y1="208" x2={178 + i * 13} y2="298" stroke={INK} strokeWidth=".8" opacity=".45" />)}
      <rect x="226" y="232" width="38" height="68" fill="#5c2d17" {...stroke} />
      <rect x="282" y="226" width="30" height="22" fill={C.glow} {...stroke} strokeWidth={1.4} />
      <rect x="150" y="298" width="200" height="10" fill={C.linen} {...stroke} strokeWidth={1.4} />
      <path d="M350 304 L400 344" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {/* the creek */}
      <path d="M0 336 C 120 322, 260 350, 380 334 S 540 330, 600 340 L600 400 L0 400Z" fill={C.water} stroke={INK} strokeWidth="1.4" />
      {[[60, 360], [190, 372], [330, 358], [470, 376], [540, 356]].map(([x, y]) => <path key={x} d={`M${x} ${y} q12 -6 24 0 t24 0`} fill="none" stroke={C.water2} strokeWidth="2.4" strokeLinecap="round" />)}
      {[[120, 300], [380, 290], [430, 306], [60, 296]].map(([x, y]) => <Grass key={x} x={x} y={y} s={1.6} />)}
    </>
  );
}

function Parlour({ id }: { id: string }) {
  return (
    <>
      <defs>
        <Hatch id={`${id}-h`} gap={5} />
        <pattern id={`${id}-brick`} width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill="#b4623f" /><path d="M0 0.5 H24 M0 6.5 H24 M12 0 V6 M0 6 V12 M24 6 V12" stroke="#7e3c20" strokeWidth="1" />
        </pattern>
        <radialGradient id={`${id}-glow`}><stop offset="0" stopColor={C.glow} stopOpacity=".9" /><stop offset="1" stopColor={C.glow} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="600" height="400" fill={C.paper2} />
      <path d="M0 300 H600 V400 H0Z" fill={C.linen} stroke={INK} strokeWidth="1.4" />
      {[-260, -150, -40, 70, 180, 290, 400].map((x) => <line key={x} x1={300 + x * 0.35} y1="300" x2={300 + x * 1.3} y2="400" stroke={INK} strokeWidth=".8" opacity=".35" />)}
      <circle cx="300" cy="260" r="190" fill={`url(#${id}-glow)`} />
      <rect x="196" y="118" width="208" height="186" fill={`url(#${id}-brick)`} {...stroke} />
      <rect x="182" y="106" width="236" height="16" fill={C.bark} {...stroke} />
      <path d="M238 304 V222 Q300 176 362 222 V304Z" fill="#2a1d16" {...stroke} />
      <path d="M262 300 h76 M270 292 h60" stroke={C.bark} strokeWidth="9" strokeLinecap="round" />
      <path d="M272 292 C 262 262, 290 252, 284 226 C 302 244, 322 252, 312 292Z" fill={C.rust} stroke={INK} strokeWidth="1.2" />
      <path d="M290 292 C 284 270, 300 262, 298 244 C 312 260, 318 272, 310 292Z" fill={C.ochre} />
      <path d="M296 292 C 294 280, 302 274, 302 264 C 310 276, 310 284, 306 292Z" fill={C.glow} />
      {/* candles and a picture of the ridge over the mantel */}
      {[214, 386].map((x) => (
        <g key={x}><rect x={x - 4} y="80" width="8" height="26" fill="#fbf7ee" {...stroke} strokeWidth={1.3} /><path d={`M${x} 64 q6 8 0 14 q-6 -6 0 -14z`} fill={C.ochre} stroke={INK} strokeWidth="1" /></g>
      ))}
      <rect x="252" y="30" width="96" height="66" fill="#fbf7ee" {...stroke} strokeWidth={1.6} />
      <path d="M258 80 C 280 60, 296 72, 312 58 S 334 62, 342 70 L342 90 L258 90Z" fill={C.sage} stroke={INK} strokeWidth="1" />
      {/* armchair */}
      <path d="M60 310 V200 Q60 170 92 170 H136 Q166 170 166 200 V310" fill={C.sage2} {...stroke} />
      <path d="M40 240 Q40 226 56 226 H70 V312 H40Z M156 226 H170 Q186 226 186 240 V312 H156Z" fill={C.sage} {...stroke} />
      <rect x="64" y="262" width="96" height="30" rx="6" fill={C.sage} {...stroke} />
      {/* books */}
      <rect x="448" y="80" width="118" height="222" fill="#6b5a48" {...stroke} />
      {[124, 178, 232].map((y) => <line key={y} x1="448" y1={y} x2="566" y2={y} stroke={INK} strokeWidth="2" />)}
      {[86, 130, 184, 238].map((y, row) => Array.from({ length: 9 }, (_, i) => {
        const h = 30 + ((i * 7 + row * 3) % 12), x = 454 + i * 12;
        return <rect key={`${row}-${i}`} x={x} y={y + 38 - h + (row === 3 ? 22 : 0)} width="10" height={h} fill={[C.rust, C.sage, C.ochre, C.slate, C.paper][(i + row) % 5]} stroke={INK} strokeWidth=".8" />;
      }))}
      <ellipse cx="300" cy="356" rx="190" ry="26" fill={C.rust} stroke={INK} strokeWidth="1.4" opacity=".85" />
      <ellipse cx="300" cy="356" rx="150" ry="16" fill="none" stroke={C.ember} strokeWidth="2" />
    </>
  );
}

function Supper({ id }: { id: string }) {
  return (
    <>
      <defs>
        <Hatch id={`${id}-h`} gap={5} />
        <radialGradient id={`${id}-glow`}><stop offset="0" stopColor={C.glow} stopOpacity=".95" /><stop offset="1" stopColor={C.glow} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="600" height="400" fill="#e9dcc2" />
      <rect x="40" y="40" width="130" height="170" fill="#33433d" {...stroke} />
      <path d="M105 40 V210 M40 125 H170" stroke={INK} strokeWidth="3" />
      <circle cx="140" cy="74" r="12" fill={C.glow} />
      <circle cx="300" cy="230" r="230" fill={`url(#${id}-glow)`} />
      {/* chair backs */}
      {[150, 250, 350, 450].map((x) => (
        <g key={x}><path d={`M${x - 26} 236 V176 Q${x} 160 ${x + 26} 176 V236`} fill="none" stroke={INK} strokeWidth="3" />{[-14, -5, 5, 14].map((d) => <line key={d} x1={x + d} y1="172" x2={x + d} y2="236" stroke={INK} strokeWidth="1.6" />)}</g>
      ))}
      <path d="M110 236 H490 L566 330 H34Z" fill="#fbf7ee" {...stroke} />
      <path d="M34 330 H566 V346 H34Z" fill={C.paper2} {...stroke} />
      <path d="M70 346 V400 M530 346 V400" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {[[170, 262], [300, 262], [430, 262], [130, 306], [300, 308], [470, 306]].map(([x, y]) => (
        <g key={`${x}${y}`}><ellipse cx={x} cy={y} rx="34" ry="10" fill={C.paper} stroke={INK} strokeWidth="1.4" /><ellipse cx={x} cy={y} rx="20" ry="5.5" fill="none" stroke={C.rust} strokeWidth="1.2" /></g>
      ))}
      {[236, 300, 364].map((x, i) => (
        <g key={x}><rect x={x - 5} y={196 - i % 2 * 10} width="10" height={88 + i % 2 * 10} fill="#fbf7ee" {...stroke} strokeWidth={1.4} /><path d={`M${x} ${176 - i % 2 * 10} q8 10 0 18 q-8 -8 0 -18z`} fill={C.ochre} stroke={INK} strokeWidth="1" /></g>
      ))}
      <path d="M196 290 q16 -22 44 -8 q4 14 -20 16 q-14 2 -24 -8z" fill={C.cedar} stroke={INK} strokeWidth="1.4" />
      <path d="M404 292 v-26 q0 -8 10 -8 h8 q10 0 10 8 v26z" fill={C.slate} stroke={INK} strokeWidth="1.4" />
      <path d="M418 258 q-8 -24 -20 -30 M418 258 q4 -26 16 -34 M418 258 q14 -16 28 -18" fill="none" stroke={C.sage2} strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

function Porch({ id }: { id: string }) {
  return (
    <>
      <defs><Hatch id={`${id}-h`} gap={5} /></defs>
      <rect width="600" height="400" fill={C.paper} />
      <Ridge id={id} y={150} />
      {[[150, 214, 0], [196, 206, 1], [246, 218, 2], [300, 204, 0], [356, 214, 3], [410, 206, 1], [462, 216, 4]].map(([x, y, t]) => <Tree key={x} x={x} y={y} r={20} tone={t} />)}
      <path d="M0 230 C 200 220, 400 236, 600 226 L600 270 L0 270Z" fill={C.paper2} />
      {/* porch ceiling, posts and rail */}
      <rect x="0" y="0" width="600" height="36" fill={C.linen} {...stroke} />
      {[0, 120, 240, 360, 480].map((x) => <line key={x} x1={x} y1="0" x2={x + 60} y2="36" stroke={INK} strokeWidth=".8" opacity=".35" />)}
      <rect x="54" y="36" width="26" height="300" fill="#fbf7ee" {...stroke} />
      <rect x="520" y="36" width="26" height="300" fill="#fbf7ee" {...stroke} />
      <path d="M80 250 H520 M80 262 H520" stroke={INK} strokeWidth="2.4" />
      {Array.from({ length: 24 }, (_, i) => <line key={i} x1={92 + i * 18} y1="262" x2={92 + i * 18} y2="318" stroke={INK} strokeWidth="2" />)}
      <path d="M0 318 H600 V400 H0Z" fill={C.linen} {...stroke} />
      {[-280, -180, -80, 20, 120, 220, 320].map((x) => <line key={x} x1={300 + x * 0.5} y1="318" x2={300 + x * 1.4} y2="400" stroke={INK} strokeWidth=".8" opacity=".4" />)}
      {/* lantern */}
      <path d="M300 36 V62" stroke={INK} strokeWidth="1.6" />
      <rect x="290" y="62" width="20" height="28" rx="3" fill={C.glow} {...stroke} strokeWidth={1.6} />
      {/* rocking chair, table, blanket */}
      <path d="M150 380 Q190 396 236 380 M166 364 V270 Q166 252 182 252 H206 Q222 252 222 270 V364 M160 322 H232 M170 364 L162 384 M218 364 L228 384" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M170 262 Q196 300 218 274 L214 330 L172 334Z" fill={C.rust} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="330" cy="318" rx="58" ry="12" fill={C.cedar} {...stroke} />
      <path d="M330 330 V384 M304 384 H356" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M316 306 v-14 q0 -8 12 -8 q12 0 12 8 v14z" fill={C.slate} stroke={INK} strokeWidth="1.4" />
      <path d="M348 308 h14 v-10 h-14z M298 308 h14 v-10 h-14z" fill="#fbf7ee" stroke={INK} strokeWidth="1.3" />
    </>
  );
}

function Trail({ id }: { id: string }) {
  const path = [[250, 610], [196, 520], [272, 440], [226, 360], [262, 290], [244, 230]] as const;
  return (
    <>
      <defs><Hatch id={`${id}-h`} gap={5} /></defs>
      <rect width="480" height="600" fill={C.paper} />
      <Ridge id={id} y={150} w={480} />
      <path d="M232 96 l12 -22 l12 22z" fill={C.slate} stroke={INK} strokeWidth="1.4" />
      {[[40, 236], [96, 228], [400, 232], [448, 240]].map(([x, y], i) => <Pine key={i} x={x} y={y} h={64} />)}
      <path d="M0 230 C 160 214, 320 236, 480 222 L480 600 L0 600Z" fill={C.paper2} stroke={INK} strokeWidth="1.4" />
      <path d={smooth(path)} fill="none" stroke={INK} strokeWidth="44" strokeLinecap="round" />
      <path d={smooth(path)} fill="none" stroke={C.linen} strokeWidth="40" strokeLinecap="round" />
      <path d={smooth(path)} fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="6 10" opacity=".5" />
      {[[84, 470, 0], [130, 380, 1], [380, 420, 2], [340, 330, 4], [70, 330, 3], [420, 520, 1]].map(([x, y, t]) => (
        <g key={x}>
          {t % 2 ? <rect x={x - 5} y={y - 4} width="10" height="110" fill="#fbf7ee" stroke={INK} strokeWidth="1.4" /> : <line x1={x} y1={y} x2={x} y2={y + 100} stroke={INK} strokeWidth="5" strokeLinecap="round" />}
          <Tree x={x} y={y} r={34} tone={t} />
        </g>
      ))}
      {/* signpost */}
      <path d="M354 600 V470" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M356 478 H436 L450 492 L436 506 H356Z" fill="#fbf7ee" {...stroke} />
      <path d="M352 516 H276 L262 530 L276 544 H352Z" fill="#fbf7ee" {...stroke} />
      <text x="366" y="497" className="ah-drawn-sign">RIDGE 35 MIN</text>
      <text x="342" y="535" textAnchor="end" className="ah-drawn-sign">HOUSE 7 MIN</text>
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 97) % 470 + 6} cy={560 + ((i * 37) % 36)} r="3" fill={[C.rust, C.ochre][i % 2]} />)}
    </>
  );
}

function Barn({ id }: { id: string }) {
  const lights = Array.from({ length: 11 }, (_, i) => i / 10);
  return (
    <>
      <defs>
        <Hatch id={`${id}-h`} gap={5} />
        <radialGradient id={`${id}-glow`}><stop offset="0" stopColor={C.glow} /><stop offset="1" stopColor={C.ember} /></radialGradient>
      </defs>
      <rect width="600" height="400" fill={C.paper} />
      <Ridge id={id} y={140} />
      {[[44, 250, 0], [92, 262, 2], [520, 258, 1], [566, 250, 4]].map(([x, y, t]) => <Tree key={x} x={x} y={y} r={30} tone={t} />)}
      <path d="M0 330 C 200 320, 400 334, 600 322 L600 400 L0 400Z" fill={C.paper2} stroke={INK} strokeWidth="1.4" />
      <path d="M128 182 L168 104 L300 62 L432 104 L472 182Z" fill={C.rust2} {...stroke} />
      <path d="M128 182 L168 104 L300 62 L432 104 L472 182Z" fill={`url(#${id}-h)`} />
      <rect x="148" y="180" width="304" height="160" fill={C.rust} {...stroke} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={156 + i * 14} y1="182" x2={156 + i * 14} y2="338" stroke={INK} strokeWidth=".8" opacity=".3" />)}
      <path d="M300 62 L432 104 L472 182 L452 182 L452 340 L360 340 L360 214 L300 214Z" fill={`url(#${id}-h)`} opacity=".7" />
      <rect x="282" y="112" width="36" height="36" fill={C.glow} {...stroke} />
      <path d="M282 112 L318 148 M318 112 L282 148" stroke={INK} strokeWidth="1.4" />
      <rect x="240" y="214" width="120" height="126" fill={`url(#${id}-glow)`} {...stroke} />
      <path d="M240 270 L300 236 L360 270 M262 300 L300 270 L338 300" fill="none" stroke={C.bark} strokeWidth="4" strokeLinecap="round" />
      {[[252, 262], [276, 248], [324, 248], [348, 262]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill={C.rust} />)}
      <path d="M240 214 L196 226 V346 L240 340Z M360 214 L404 226 V346 L360 340Z" fill={C.rust2} {...stroke} />
      <path d="M200 232 L236 334 M236 222 L200 340 M400 232 L364 334 M364 222 L400 340" stroke={INK} strokeWidth="1.2" opacity=".55" />
      {/* strings of lights from the eaves to the trees */}
      {[[[150, 186], [44, 226]], [[450, 186], [566, 226]]].map(([[x1, y1], [x2, y2]], j) => {
        const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 34;
        return (
          <g key={j}>
            <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={INK} strokeWidth="1.2" />
            {lights.map((t) => {
              const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * my + t * t * y2;
              return <circle key={t} cx={x.toFixed(1)} cy={(y + 4).toFixed(1)} r="3.4" fill={C.glow} stroke={INK} strokeWidth=".8" />;
            })}
          </g>
        );
      })}
      {[[120, 352], [470, 356], [520, 348], [90, 344]].map(([x, y]) => <Grass key={x} x={x} y={y} s={1.6} />)}
    </>
  );
}

const DRAWINGS: Record<PhotoKey, (p: { id: string }) => React.ReactElement> = { sauna: Sauna, parlour: Parlour, supper: Supper, porch: Porch, trail: Trail, barn: Barn };
