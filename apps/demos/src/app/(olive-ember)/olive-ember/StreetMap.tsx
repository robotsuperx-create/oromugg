// A drawn map of the Williamsburg waterfront around the restaurant: the street grid, the river,
// the L at Bedford Av, the ferry landing, and the walk from each. No tiles, no third parties.
// Geography does not mirror: in Arabic and Darija only the notes are translated.
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";

const W = 760, H = 600;
const COS = Math.cos((27 * Math.PI) / 180), SIN = Math.sin((27 * Math.PI) / 180);
const TX = 276.4, TY = -224.6;
/** Grid space (avenues vertical, streets horizontal) to the page. */
const pt = (gx: number, gy: number): [number, number] => [COS * gx - SIN * gy + TX, SIN * gx + COS * gy + TY];

const AVENUES: { x: number; name?: string; at?: number }[] = [
  { x: 250, name: "Kent Ave", at: 610 },
  { x: 350, name: "Wythe Ave", at: 665 },
  { x: 450, name: "Berry St", at: 560 },
  { x: 550, name: "Bedford Ave", at: 500 },
  { x: 650, name: "Driggs Ave", at: 332 },
  { x: 750 },
  { x: 850 },
];
const STREETS: { y: number; name?: string; at?: number }[] = [
  { y: -80 }, { y: -20 }, { y: 40 }, { y: 100, name: "N 9th St", at: 470 }, { y: 160 },
  { y: 220, name: "N 7th St", at: 590 }, { y: 280, name: "N 6th St", at: 270 }, { y: 340 },
  { y: 400, name: "N 4th St", at: 668 }, { y: 460, name: "N 3rd St", at: 660 }, { y: 580, name: "N 1st St", at: 470 },
  { y: 640, name: "Grand St", at: 370 }, { y: 700 }, { y: 760 }, { y: 820 }, { y: 880 },
];
const HOME: [number, number] = [365, 446];
const L_STOP: [number, number] = [550, 220];
const FERRY: [number, number] = [176, 280];
const BUS: [number, number] = [350, 460];

export async function StreetMap({ className = "" }: { className?: string }) {
  const { t } = await getI18n(I18N);
  const [hx, hy] = pt(...HOME);
  const [lx, ly] = pt(...L_STOP);
  const [fx, fy] = pt(...FERRY);
  const [bx, by] = pt(...BUS);
  const [cx, cy] = pt(350, L_STOP[1]);
  return (
    <figure className={`oe-map ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} direction="ltr" role="img" aria-label={t({
        en: "Map of the Williamsburg waterfront. Olive and Ember is on the corner of Wythe Avenue and North 3rd Street, six minutes on foot from the L train at Bedford Avenue and eight from the North Williamsburg ferry landing.",
        fr: "Plan du front de mer de Williamsburg. Olive & Ember est à l’angle de Wythe Avenue et de North 3rd Street, à six minutes à pied du métro L à Bedford Avenue et à huit de l’embarcadère du ferry de North Williamsburg.",
        ar: "خريطة واجهة ويليامزبرغ المائية. يقع Olive & Ember عند تقاطع Wythe Avenue وNorth 3rd Street، على بُعد ست دقائق سيرًا من محطة قطار L في Bedford Avenue، وثماني دقائق من مرسى عبّارة North Williamsburg.",
        da: "خريطة ديال البحر ف ويليامزبرغ. Olive & Ember جا ف الكوان ديال Wythe Avenue وNorth 3rd Street، ست دقايق على رجليك من الميترو L ف Bedford Avenue، وتمنية من المرسى ديال البابور ف North Williamsburg.",
      })}>
        <defs>
          <clipPath id="oe-map-frame"><rect width={W} height={H} rx="20" /></clipPath>
          <pattern id="oe-map-water" width="46" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
            <path d="M2 7 q5.5 -5 11 0 t11 0" fill="none" stroke="#efe6d2" strokeOpacity=".09" strokeWidth="1.1" strokeLinecap="round" />
          </pattern>
          <radialGradient id="oe-map-glow" cx={hx / W} cy={hy / H} r=".55"><stop offset="0" stopColor="#f29a2e" stopOpacity=".2" /><stop offset=".55" stopColor="#f29a2e" stopOpacity="0" /></radialGradient>
        </defs>
        <g clipPath="url(#oe-map-frame)" aria-hidden="true">
          <rect width={W} height={H} fill="#2c3220" />
          <g transform={`translate(${TX} ${TY}) rotate(27)`}>
            {/* the river, with the bulkhead line and piers */}
            <path d="M-400 -300 H206 V60 H188 V236 H150 V250 H196 V268 H142 V292 H196 V470 H214 V560 H192 V700 H212 V1000 H-400 Z" fill="#1b2420" />
            <path d="M-400 -300 H206 V60 H188 V236 H150 V250 H196 V268 H142 V292 H196 V470 H214 V560 H192 V700 H212 V1000 H-400 Z" fill="url(#oe-map-water)" />
            {/* parks on the waterfront */}
            <rect x="196" y="64" width="40" height="150" rx="6" fill="#36452a" />
            <rect x="222" y="486" width="18" height="150" rx="5" fill="#36452a" />
            {[82, 104, 128, 150, 174, 196].map((y, i) => <circle key={y} cx={i % 2 ? 208 : 222} cy={y} r="5" fill="#43552f" />)}
            {/* streets */}
            <g stroke="#3d4630" strokeLinecap="butt">
              {STREETS.map((s) => <path key={s.y} d={`M214 ${s.y} H1000`} strokeWidth="6" />)}
              <path d="M214 528 L1000 486" strokeWidth="9" />
              {AVENUES.map((a) => <path key={a.x} d={`M${a.x} -300 V1000`} strokeWidth={a.x === 350 || a.x === 550 ? 11 : 8} />)}
            </g>
            <path d="M350 -300 V1000" stroke="#4d5839" strokeWidth="11" />
            {/* names along the streets */}
            <g className="oe-map-street">
              {STREETS.filter((s) => s.name).map((s) => <text key={s.y} x={s.at} y={s.y - 7}>{s.name}</text>)}
              <text x="640" y="497" transform="rotate(-3 640 497)">Metropolitan Ave</text>
              {AVENUES.filter((a) => a.name).map((a) => <text key={a.x} transform={`translate(${a.x - 8} ${a.at}) rotate(-90)`}>{a.name}</text>)}
            </g>
            <text className="oe-map-river" transform="translate(96 520) rotate(-90)">East River</text>
            {/* the two walks */}
            <path d={`M${L_STOP[0]} ${L_STOP[1]} H350 V${HOME[1]}`} className="oe-map-walk" />
            <path d={`M${FERRY[0] + 10} ${FERRY[1]} H350`} className="oe-map-walk oe-map-walk-2" />
          </g>
          <rect width={W} height={H} fill="url(#oe-map-glow)" />

          {/* the L */}
          <g transform={`translate(${lx} ${ly})`}>
            <circle r="15" fill="#2c3220" stroke="#efe6d2" strokeWidth="1.6" />
            <text className="oe-map-badge" y="5.5" textAnchor="middle">L</text>
            <text className="oe-map-label" y="34" textAnchor="middle">Bedford Av</text>
          </g>
          {/* the ferry */}
          <g transform={`translate(${fx} ${fy})`}>
            <circle r="13" fill="#2c3220" stroke="#efe6d2" strokeWidth="1.6" />
            <path d="M-7 1.5 h14 l-2.6 4.5 h-8.8 z M-3.5 1.5 v-4.5 h6.5 l2 4.5 M0 -3 v-3" fill="none" stroke="#efe6d2" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
            <text className="oe-map-label" x="-2" y="-21" textAnchor="middle">{t({ en: "Ferry", fr: "Ferry", ar: "العبّارة", da: "البابور" })}</text>
          </g>
          {/* the bus stop at the door */}
          <g transform={`translate(${bx - 34} ${by + 26})`}>
            <rect x="-17" y="-10" width="34" height="20" rx="10" fill="#2c3220" stroke="#efe6d2" strokeOpacity=".7" strokeWidth="1.2" />
            <text className="oe-map-badge oe-map-badge-sm" y="4" textAnchor="middle">B32</text>
          </g>
          {/* chalk notes */}
          <text className="oe-map-hand" transform={`translate(${cx + 14} ${cy - 10}) rotate(27)`}>{t({ en: "six minutes from the L", fr: "à six minutes du L", ar: "ست دقائق من خط L", da: "ست دقايق من خط L" })}</text>
          <text className="oe-map-hand" transform={`translate(${fx + 4} ${fy + 42}) rotate(27)`}>{t({ en: "eight from the ferry", fr: "à huit du ferry", ar: "وثمانٍ من العبّارة", da: "وتمنية من البابور" })}</text>

          {/* the restaurant */}
          <g transform={`translate(${hx} ${hy})`}>
            <circle className="oe-map-pulse" r="16" fill="none" stroke="#f29a2e" strokeWidth="1.5" />
            <circle r="13" fill="#d9551c" />
            <path d="M0 -7 c3.4 3 5.4 5.4 5.4 8.4 a5.4 5.4 0 0 1 -10.8 0 c0 -1.9 0.9 -3.3 2.1 -4.5 c0.3 1.6 1 2.4 1.9 2.4 c-0.3 -2.4 0.2 -4.4 1.4 -6.3 z" fill="#ffe7b8" />
            <g transform="translate(24 -12)">
              <rect x="0" y="-18" width="184" height="52" rx="10" fill="#efe6d2" />
              <path d="M0 4 l-9 6 l9 6 z" fill="#efe6d2" />
              <text className="oe-map-name" x="14" y="4">Olive &amp; Ember</text>
              <text className="oe-map-addr" x="14" y="22">214 Wythe Ave</text>
            </g>
          </g>

          {/* north */}
          <g transform={`translate(${W - 54} 56) rotate(-10)`} className="oe-map-north">
            <circle r="24" fill="#2c3220" fillOpacity=".8" stroke="#efe6d2" strokeOpacity=".35" />
            <path d="M0 -15 L5 5 L0 1.5 L-5 5 Z" fill="#efe6d2" />
            <text y="17" textAnchor="middle">N</text>
          </g>
        </g>
        <rect x=".75" y=".75" width={W - 1.5} height={H - 1.5} rx="19.25" fill="none" stroke="#efe6d2" strokeOpacity=".16" strokeWidth="1.5" />
      </svg>
      <figcaption className="oe-sr">{t({ en: "Drawn map, not to scale.", fr: "Plan dessiné, sans échelle.", ar: "خريطة مرسومة باليد، ليست بمقياس رسم.", da: "خريطة مرسومة باليد، ماشي بالقياس." })}</figcaption>
    </figure>
  );
}
