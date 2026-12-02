import type { Tx } from "@/kit/i18n/core";
import type { Kind } from "./data";

/** Turns a four-language label into the page's language. Server pages pass `t` from getI18n, client parts from useI18n. */
export type T = (v: Tx) => string;
const EN: T = (v) => v.en;

/* Drawn plans. Everything on the site that is not a photograph is drawn the way the office draws it: ink, one orange, feet and inches. */
const INK = "#1c1c1a";
const ORANGE = "#c2410c";
const PAPER = "#fbfaf7";

/** A small plan symbol for each kind of room, used wherever a visitor picks one. */
export function RoomGlyph({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 54" width="72" height="54" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      {kind === "kitchen" && (<>
        <rect x="3" y="3" width="66" height="48" strokeWidth="2.4" />
        <path d="M3 13h52v-10M13 13v38" />
        <rect x="26" y="26" width="30" height="13" stroke={ORANGE} />
        <rect x="36" y="29.5" width="9" height="6" rx="1" stroke={ORANGE} />
        <circle cx="6.5" cy="24" r="1.5" /><circle cx="6.5" cy="30" r="1.5" /><circle cx="10" cy="24" r="1.5" /><circle cx="10" cy="30" r="1.5" />
        <path d="M22 3v10M34 3v10" strokeWidth="1" />
      </>)}
      {kind === "bath" && (<>
        <rect x="3" y="3" width="66" height="48" strokeWidth="2.4" />
        <rect x="8" y="8" width="36" height="16" rx="7" />
        <circle cx="14" cy="16" r="1.4" />
        <path d="M50 3v26h19" stroke={ORANGE} /><path d="M54 8l10 10M54 18l10-10" stroke={ORANGE} strokeWidth="1" />
        <rect x="8" y="38" width="9" height="13" rx="2" /><ellipse cx="12.5" cy="36" rx="5.5" ry="4.5" />
        <rect x="30" y="41" width="30" height="10" /><circle cx="38" cy="46" r="2.6" /><circle cx="52" cy="46" r="2.6" />
      </>)}
      {kind === "basement" && (<>
        <rect x="3" y="3" width="66" height="48" strokeWidth="2.4" />
        <path d="M3 20h16M7 3v17M11 3v17M15 3v17M19 3v17" strokeWidth="1.2" />
        <path d="M42 3v20M42 33v18M42 23h27" />
        <path d="M42 33a10 10 0 0 0-10-10" strokeWidth="1" />
        <path d="M54 51a7 7 0 0 0 14 0" stroke={ORANGE} /><path d="M56 51h10" stroke={ORANGE} strokeWidth="3" />
        <rect x="10" y="32" width="18" height="9" rx="2" strokeWidth="1.2" />
      </>)}
      {kind === "deck" && (<>
        <path d="M3 5h66" strokeWidth="4" />
        <path d="M24 5h14" stroke={PAPER} strokeWidth="4" /><path d="M24 3v4M38 3v4M24 5h14" strokeWidth="1" />
        <rect x="8" y="9" width="56" height="32" />
        <path d="M8 15h56M8 21h56M8 27h56M8 33h56" strokeWidth="1" />
        <rect x="36" y="13" width="24" height="20" stroke={ORANGE} strokeDasharray="3 2.5" />
        <path d="M22 41v10h18v-10M22 44.500h18M22 48h18" strokeWidth="1.2" />
      </>)}
    </svg>
  );
}

/** Feet for a room of a given area, at the proportions that kind of room usually has. */
export function roomFeet(kind: Kind, size: number) {
  const ratio = { kitchen: 1.25, bath: 1.45, basement: 1.6, deck: 1.5 }[kind];
  const long = Math.sqrt(size * ratio);
  return { long, short: size / long, ratio };
}

/** The room drawn to scale with its dimensions, so a number of square feet reads as a room. */
export function SizePlan({ kind, size, max, t = EN }: { kind: Kind; size: number; max: number; t?: T }) {
  const { long, short, ratio } = roomFeet(kind, size);
  const ppf = 250 / Math.sqrt(max * ratio);
  const w = long * ppf, h = short * ppf;
  const x = 46, y = 34;
  const door = Math.min(3 * ppf, h * 0.6);
  const ft = (n: number) => t({ en: `${Math.round(n)} ft`, fr: `${Math.round(n)} pi`, ar: `${Math.round(n)} قدم`, da: `${Math.round(n)} قدم` });
  return (
    <svg className="ks-sizeplan" viewBox="0 0 330 230" direction="ltr" role="img" aria-label={t({ en: `A ${ft(long)} by ${ft(short)} room, ${size} square feet`, fr: `Une pièce de ${ft(long)} sur ${ft(short)}, ${size} pieds carrés`, ar: `غرفة ${ft(long)} × ${ft(short)}، ${size} قدمًا مربعًا`, da: `بيت ${ft(long)} على ${ft(short)}، ${size} قدم مربع` })}>
      <defs><pattern id="ks-floor" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10h10M10 0v10" stroke="#d9d6cf" strokeWidth="1" /></pattern></defs>
      <rect x={x} y={y} width={250} height={250 / ratio} fill="none" stroke="#cfccc4" strokeDasharray="3 4" />
      <rect x={x} y={y} width={w} height={h} fill="url(#ks-floor)" stroke={INK} strokeWidth="3" style={{ transition: "width .25s ease, height .25s ease" }} />
      <path d={`M${x} ${y + h - door}v${door}`} stroke={PAPER} strokeWidth="4" />
      <path d={`M${x} ${y + h - door}h${door}M${x + door} ${y + h - door}A${door} ${door} 0 0 1 ${x} ${y + h}`} fill="none" stroke={INK} strokeWidth="1" />
      <g stroke={ORANGE} strokeWidth="1" fill="none">
        <path d={`M${x} ${y - 14}h${w}M${x - 4} ${y - 10}l8-8M${x + w - 4} ${y - 10}l8-8M${x} ${y - 20}v10M${x + w} ${y - 20}v10`} />
        <path d={`M${x - 14} ${y}v${h}M${x - 18} ${y + 4}l8-8M${x - 18} ${y + h + 4}l8-8M${x - 20} ${y}h10M${x - 20} ${y + h}h10`} />
      </g>
      <g className="ks-plan-txt" fill={ORANGE}>
        <text x={x + w / 2} y={y - 20} textAnchor="middle">{ft(long)}</text>
        <text x={x - 20} y={y + h / 2} textAnchor="middle" transform={`rotate(-90 ${x - 20} ${y + h / 2})`}>{ft(short)}</text>
      </g>
    </svg>
  );
}

function Chair({ x, y, r = 0 }: { x: number; y: number; r?: number }) {
  return <rect x={x - 13} y={y - 11} width="26" height="22" rx="5" transform={`rotate(${r} ${x} ${y})`} fill={PAPER} stroke={INK} strokeWidth="1.2" />;
}

/** The Park Hill kitchen in plan, before and after the wall came out. Both share one sheet so they register under the slider. */
export function KitchenPlan({ after, className, t = EN }: { after?: boolean; className?: string; t?: T }) {
  const hot = after ? ORANGE : INK;
  return (
    <svg className={className} viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" direction="ltr" role="img"
      aria-label={after ? t({ en: "Plan after: the wall is gone, a flush beam carries the floor above and a walnut island with seating for three stands where the wall was", fr: "Plan après : le mur a disparu, une poutre noyée porte l’étage et un îlot en noyer de trois places se tient là où était le mur", ar: "المخطط بعد العمل: أُزيل الجدار، وعارضة مدفونة تحمل الطابق العلوي، وجزيرة من الجوز بثلاثة مقاعد تقوم مكان الجدار", da: "البلان من بعد: الحيط تحيد، پوتر مدفونة هازة الطبقة اللي الفوق، وجزيرة ديال الكركاع فيها بلاصة لتلاتة فين كان الحيط" }) : t({ en: "Plan before: a closed kitchen, 14 by 15 feet, separated from the dining room by a load-bearing wall with one doorway", fr: "Plan avant : une cuisine fermée de 14 × 15 pieds, séparée de la salle à manger par un mur porteur percé d’une seule porte", ar: "المخطط قبل العمل: مطبخ مغلق مساحته 14 × 15 قدمًا، يفصله عن غرفة الطعام جدار حامل فيه مدخل واحد", da: "البلان قبل: كوزينة مسدودة 14 على 15 قدم، مفروقة على بيت الماكلة بحيط حامل فيه باب واحد" })}>
      <defs>
        <pattern id={after ? "ks-grid-a" : "ks-grid-b"} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0v30H0" fill="none" stroke={after ? "#ebe3da" : "#e4e1da"} strokeWidth="1" /></pattern>
        <pattern id="ks-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v8" stroke={ORANGE} strokeWidth="1.4" /></pattern>
        <pattern id="ks-hatch-ink" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" stroke="#8a877f" strokeWidth="1" /></pattern>
      </defs>
      <rect width="900" height="600" fill={after ? "#fdf8f3" : PAPER} />
      <rect width="900" height="600" fill={`url(#${after ? "ks-grid-a" : "ks-grid-b"})`} />

      {/* shell: outer walls, windows, the back door */}
      <rect x="60" y="95" width="780" height="450" fill={PAPER} stroke={INK} strokeWidth="9" />
      <g stroke={PAPER} strokeWidth="9"><path d="M200 95h140M840 240v160M640 545h90" /></g>
      <g stroke={INK} strokeWidth="1.2" fill="none">
        <path d="M200 91h140M200 95h140M200 99h140M836 240v160M840 240v160M844 240v160" />
        <path d="M640 545v-90M640 455a90 90 0 0 1 90 90" />
      </g>

      {/* dimension strings */}
      <g stroke={hot} strokeWidth="1.2" fill="none">
        <path d="M60 52h780M60 40v24M840 40v24M54 58l12-12M834 58l12-12" />
        {!after && <path d="M480 40v24M474 58l12-12" />}
        <path d="M28 95v450M16 95h24M16 545h24M22 101l12-12M22 551l12-12" />
      </g>
      <g className="ks-plan-txt" fill={hot}>
        {after ? <text x="664" y="34" textAnchor="middle">{t({ en: "26'-0\" CLEAR", fr: "26'-0\" LIBRES", ar: "26'-0\" بلا عوائق", da: "26'-0\" خاوية" })}</text> : <><text x="270" y="34" textAnchor="middle">14&apos;-0&quot;</text><text x="660" y="34" textAnchor="middle">12&apos;-0&quot;</text></>}
        <text x="18" y="320" textAnchor="middle" transform="rotate(-90 18 320)">15&apos;-0&quot;</text>
      </g>

      {/* fixed joinery along the two outside walls */}
      <g fill={PAPER} stroke={INK} strokeWidth="1.6">
        <rect x="65" y="100" width={after ? 405 : 335} height="60" />
        <rect x="65" y="160" width="60" height="240" />
        <rect x="71" y="240" width="48" height="62" fill="none" />
      </g>
      <g fill="none" stroke={after ? ORANGE : INK} strokeWidth="1.3">
        <circle cx="85" cy="257" r="7" /><circle cx="105" cy="257" r="7" /><circle cx="85" cy="285" r="7" /><circle cx="105" cy="285" r="7" />
      </g>

      {!after && (<>
        {/* the wall, its doorway, the old sink under the window, the fridge boxed into the corner */}
        <path d="M480 95v300M480 485v60" stroke={INK} strokeWidth="9" />
        <rect x="475.500" y="99.500" width="9" height="295.500" fill="url(#ks-hatch-ink)" />
        <path d="M480 395h-90M390 395a90 90 0 0 0 90 90" fill="none" stroke={INK} strokeWidth="1.2" />
        <g fill={PAPER} stroke={INK} strokeWidth="1.6">
          <rect x="404" y="100" width="66" height="72" /><rect x="238" y="108" width="64" height="44" rx="5" /><rect x="246" y="115" width="48" height="30" rx="3" />
        </g>
        <path d="M404 100l66 72M470 100l-66 72" stroke={INK} strokeWidth="1" />
        <circle cx="330" cy="405" r="46" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <Chair x={330} y={345} /><Chair x={330} y={465} />
        <rect x="570" y="265" width="180" height="100" rx="6" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        {[605, 660, 715].map((x) => <g key={x}><Chair x={x} y={248} /><Chair x={x} y={382} /></g>)}
        <g className="ks-plan-txt" fill={INK}>
          <text x="150" y="478">{t({ en: "KITCHEN", fr: "CUISINE", ar: "المطبخ", da: "الكوزينة" })}</text><text x="150" y="496" className="ks-plan-sm">{t({ en: "CLOSED, ONE DOORWAY", fr: "FERMÉE, UNE SEULE PORTE", ar: "مغلق، بمدخل واحد", da: "مسدودة، باب واحد" })}</text>
          <text x="592" y="432">{t({ en: "DINING", fr: "SALLE À MANGER", ar: "غرفة الطعام", da: "بيت الماكلة" })}</text>
        </g>
        <path d="M444 236h30" stroke={ORANGE} strokeWidth="1.2" /><circle cx="474" cy="236" r="3.5" fill={ORANGE} />
        <g className="ks-plan-txt" fill={ORANGE} textAnchor="end"><text x="436" y="232">{t({ en: "LOAD-BEARING WALL", fr: "MUR PORTEUR", ar: "جدار حامل", da: "حيط حامل" })}</text><text x="436" y="250" className="ks-plan-sm">{t({ en: "BATHROOM ABOVE", fr: "SALLE DE BAINS AU-DESSUS", ar: "فوقه حمّام", da: "الفوق حمّام" })}</text></g>
      </>)}

      {after && (<>
        {/* the beam, the island with its seats, the pantry wall, the sink left under the window */}
        <path d="M474 104v432M486 104v432" stroke={ORANGE} strokeWidth="1.4" strokeDasharray="9 6" fill="none" />
        <rect x="472" y="99" width="16" height="12" fill={INK} /><rect x="472" y="529" width="16" height="12" fill={INK} />
        <path d="M480 352v118H140" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 5" fill="none" />
        <rect x="65" y="400" width="70" height="140" fill="url(#ks-hatch)" stroke={ORANGE} strokeWidth="1.8" />
        <rect x="425" y="208" width="110" height="232" fill="#fbe6da" stroke={ORANGE} strokeWidth="2.6" />
        <rect x="451" y="292" width="58" height="60" rx="5" fill={PAPER} stroke={ORANGE} strokeWidth="1.6" /><rect x="458" y="299" width="44" height="46" rx="3" fill="none" stroke={ORANGE} strokeWidth="1.2" />
        {[248, 324, 400].map((y) => <circle key={y} cx="563" cy={y} r="15" fill={PAPER} stroke={INK} strokeWidth="1.3" />)}
        <rect x="622" y="265" width="180" height="100" rx="6" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        {[657, 712, 767].map((x) => <g key={x}><Chair x={x} y={248} /><Chair x={x} y={382} /></g>)}
        <g className="ks-plan-txt" fill={INK}><text x="622" y="424">{t({ en: "OPEN PLAN", fr: "ESPACE OUVERT", ar: "مساحة مفتوحة", da: "بلاصة محلولة" })}</text><text x="622" y="442" className="ks-plan-sm">{t({ en: "KITCHEN + DINING", fr: "CUISINE + SALLE À MANGER", ar: "مطبخ + غرفة طعام", da: "كوزينة + بيت الماكلة" })}</text></g>
        <g className="ks-plan-txt" fill={ORANGE}>
          <text x="500" y="150">{t({ en: "FLUSH BEAM ABOVE", fr: "POUTRE NOYÉE AU-DESSUS", ar: "عارضة مدفونة في الأعلى", da: "پوتر مدفونة الفوق" })}</text><text x="500" y="168" className="ks-plan-sm">{t({ en: "CEILING STAYS FLAT", fr: "PLAFOND PLAT", ar: "السقف يبقى مستويًا", da: "السقف كيبقى مستوي" })}</text>
          <text x="348" y="328" textAnchor="end">{t({ en: "ISLAND", fr: "ÎLOT", ar: "الجزيرة", da: "الجزيرة" })}</text><text x="348" y="346" textAnchor="end" className="ks-plan-sm">{t({ en: "SEATS THREE", fr: "TROIS PLACES", ar: "ثلاثة مقاعد", da: "بلاصة لتلاتة" })}</text>
          <text x="150" y="490" className="ks-plan-sm">{t({ en: "SINK STAYS AT THE WINDOW", fr: "L’ÉVIER RESTE À LA FENÊTRE", ar: "المغسلة تبقى عند النافذة", da: "المغسلة كتبقى حدا الشرجم" })}</text>
          <text x="150" y="430" className="ks-plan-sm">{t({ en: "PANTRY + FRIDGE", fr: "GARDE-MANGER + FRIGO", ar: "المؤن + الثلاجة", da: "المونة + التلاجة" })}</text>
        </g>
        <path d="M356 324h62" stroke={ORANGE} strokeWidth="1.2" /><circle cx="420" cy="324" r="3.500" fill={ORANGE} />
      </>)}
    </svg>
  );
}

/** Stand-in for the mudroom photograph: the built-in drawn as an elevation, the oak in orange. */
export function MudroomElevation({ className, t = EN }: { className?: string; t?: T }) {
  const bays = [40, 110, 180, 250, 320];
  return (
    <svg className={className} viewBox="0 0 360 240" direction="ltr" role="img" aria-label={t({ en: "Elevation of a built-in mudroom bench: four cubbies above, a hook rail, an oak bench and shoe bays below, 9 ft 4 in wide", fr: "Élévation d’un banc de vestiaire intégré : quatre casiers en haut, une barre à patères, un banc en chêne et des cases à chaussures en bas, 9 pieds 4 pouces de large", ar: "واجهة مقعد مدخل مدمج: أربع خانات في الأعلى، وقضيب علّاقات، ومقعد من البلوط، وخانات للأحذية في الأسفل، بعرض 9 أقدام و4 بوصات", da: "واجهة ديال بانكة الدخلة المبنية: ربع خانات الفوق، علاقات، بانكة ديال البلوط وخانات ديال الصبابط التحت، العرض 9 قدم و4 پوس" })}>
      <rect width="360" height="240" fill={PAPER} />
      <g stroke={ORANGE} strokeWidth="1" fill="none"><path d="M40 16h280M40 11v10M320 11v10M36 20l8-8M316 20l8-8" /></g>
      <text x="180" y="12" textAnchor="middle" className="ks-plan-txt ks-plan-tiny" fill={ORANGE}>9&apos;-4&quot;</text>
      <g fill="none" stroke={INK} strokeLinejoin="round">
        <rect x="40" y="28" width="280" height="184" strokeWidth="2.4" />
        <path d="M40 74h280" strokeWidth="1.6" />
        {bays.slice(1, -1).map((x) => <path key={x} d={`M${x} 28v46M${x} 156v56`} strokeWidth="1.4" />)}
        <path d="M48 104h264" strokeWidth="1.2" />
        {[75, 145, 215, 285].map((x) => <path key={x} d={`M${x} 104v8a5 5 0 0 0 10 0`} strokeWidth="1.2" />)}
        <rect x="60" y="40" width="30" height="26" rx="3" strokeWidth="1" /><rect x="200" y="44" width="34" height="22" rx="3" strokeWidth="1" />
        <rect x="128" y="170" width="34" height="30" rx="4" strokeWidth="1" /><path d="M128 178h34" strokeWidth="1" />
        <path d="M262 200v-16q0-6 6-6h6v22M280 200v-14q0-6 6-6h6v20" strokeWidth="1" />
      </g>
      <rect x="36" y="146" width="288" height="10" fill="#fbe6da" stroke={ORANGE} strokeWidth="1.6" />
      <path d="M12 212h336" stroke={INK} strokeWidth="3" />
      <text x="180" y="138" textAnchor="middle" className="ks-plan-txt ks-plan-tiny" fill={ORANGE}>{t({ en: "OAK BENCH, 18\" HIGH", fr: "BANC EN CHÊNE, 18\" DE HAUT", ar: "مقعد من البلوط، بارتفاع 18\"", da: "بانكة ديال البلوط، العلو 18\"" })}</text>
      <text x="12" y="232" className="ks-plan-txt ks-plan-tiny" fill={INK}>{t({ en: "ELEVATION A · BUILT IN OUR SHOP", fr: "ÉLÉVATION A · FABRIQUÉ DANS NOTRE ATELIER", ar: "الواجهة A · صُنع في ورشتنا", da: "الواجهة A · تصاوب ف الورشة ديالنا" })}</text>
    </svg>
  );
}

/** Stand-in for the attic photograph: a section through the roof, with the height the code asks for. */
export function AtticSection({ className, t = EN }: { className?: string; t?: T }) {
  return (
    <svg className={className} viewBox="0 0 360 240" direction="ltr" role="img" aria-label={t({ en: "Section through an attic room: knee walls, insulated rafters, a skylight over a built-in desk and 7 ft clear over half the floor", fr: "Coupe d’une pièce sous les combles : murs nains, chevrons isolés, une fenêtre de toit au-dessus d’un bureau intégré et 7 pieds libres sur la moitié du sol", ar: "مقطع في غرفة علّية: جدران جانبية منخفضة، وعوارض سقف معزولة، ونافذة سقفية فوق مكتب مدمج، وارتفاع 7 أقدام فوق نصف الأرضية", da: "مقطع ديال بيت ف السدة: حيوط قصار، خشب السقف معزول، شرجم ف السقف فوق بيرو مبني و7 قدم ديال العلو فوق نص الأرضية" })}>
      <defs><pattern id="ks-insul" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v8" stroke="#8a877f" strokeWidth="1" /></pattern></defs>
      <rect width="360" height="240" fill={PAPER} />
      <path d="M14 206L180 30L346 206" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M30 206L180 47L330 206" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M14 206L180 30L346 206L330 206L180 47L30 206Z" fill="url(#ks-insul)" opacity=".8" />
      <path d="M248 115l26 28" stroke={ORANGE} strokeWidth="5" />
      <g stroke={ORANGE} strokeWidth="1" strokeDasharray="3 4"><path d="M254 128l-14 40M266 140l-8 28" /></g>
      <path d="M78 206v-51M282 206v-51" stroke={INK} strokeWidth="1.8" />
      <path d="M126 104h108" stroke={INK} strokeWidth="1.2" />
      <g fill="none" stroke={INK} strokeWidth="1.4"><path d="M214 170h66M220 170v36M274 170v36" /><path d="M188 206v-22h16v-14" /></g>
      <path d="M6 206h348" stroke={INK} strokeWidth="3" />
      <g stroke={ORANGE} strokeWidth="1" fill="none"><path d="M150 104v102M145 109l10-10M145 211l10-10" /></g>
      <g className="ks-plan-txt ks-plan-tiny" fill={ORANGE}><text x="144" y="160" textAnchor="end">7&apos;-0&quot;</text><text x="144" y="172" textAnchor="end">{t({ en: "CLEAR", fr: "LIBRES", ar: "خالية", da: "خاوية" })}</text><text x="284" y="112">{t({ en: "SKYLIGHT", fr: "FENÊTRE DE TOIT", ar: "نافذة سقفية", da: "شرجم السقف" })}</text></g>
      <text x="12" y="230" className="ks-plan-txt ks-plan-tiny" fill={INK}>{t({ en: "SECTION B · 7 FT OVER HALF THE FLOOR", fr: "COUPE B · 7 PIEDS SUR LA MOITIÉ DU SOL", ar: "المقطع B · 7 أقدام فوق نصف الأرضية", da: "المقطع B · 7 قدم فوق نص الأرضية" })}</text>
    </svg>
  );
}

/** Corner mark used on sheets: a north arrow. */
export function North({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 52" width="40" height="52" aria-hidden="true">
      <circle cx="20" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M20 15l7 26-7-6-7 6z" fill="currentColor" />
      <text x="20" y="10" textAnchor="middle" className="ks-plan-txt" fill="currentColor">N</text>
    </svg>
  );
}
