"use client";
import { memo, useEffect, useRef, useState } from "react";
import type { Tx } from "@/kit/i18n/core";
import { useI18n } from "@/kit/i18n/client";
import { FRONT_DOOR, PLACES } from "./data";
import { C, Grass, Hatch, INK, Pine, Smoke, Tree, smooth } from "./art";

/* Deterministic scatter, so the woods are drawn the same way on the server and in the browser. */
function scatter(seed: number, n: number, x0: number, x1: number, y0: number, y1: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: n }, () => [Math.round(x0 + rnd() * (x1 - x0)), Math.round(y0 + rnd() * (y1 - y0)), Math.floor(rnd() * 6)] as const);
}

/** "min" after a count: Arabic and Darija write the word, which agrees with the number. */
const minUnit = (n: number): Tx => ({ en: "min", fr: "min", ar: n === 1 ? "دقيقة" : n === 2 ? "دقيقتان" : n <= 10 ? "دقائق" : "دقيقة", da: n >= 2 && n <= 10 ? "دقايق" : "دقيقة" });

const CREEK: [number, number][] = [[806, 132], [842, 206], [824, 296], [858, 376], [834, 452], [874, 530], [856, 646]];
const LOOP: [number, number][] = [[636, 302], [560, 262], [452, 236], [414, 204], [500, 180], [640, 184], [756, 198], [804, 252], [812, 330], [806, 396], [774, 516], [690, 540], [604, 520], [566, 462], [592, 382], [636, 302]];
const SPUR: [number, number][] = [[646, 184], [606, 126], [574, 94], [562, 76]];

/** The drawing itself: never changes, so it is drawn once. */
const MapArt = memo(function MapArt() {
  const { t } = useI18n();
  const woods = [
    ...scatter(7, 46, 20, 990, 128, 182),
    ...scatter(11, 26, 10, 120, 190, 580),
    ...scatter(13, 16, 892, 990, 200, 590),
    ...scatter(17, 10, 130, 230, 470, 585),
  ].sort((a, b) => a[1] - b[1]);
  const pines = scatter(23, 18, 30, 970, 110, 150);
  const grass = scatter(29, 34, 572, 780, 410, 548);
  return (
    <g aria-hidden="true">
      <defs>
        <Hatch id="gm-h" gap={5} opacity={0.3} />
        <Hatch id="gm-h2" gap={4} opacity={0.22} angle={-35} />
      </defs>
      <rect width="1000" height="640" fill={C.paper} />
      {/* faint contours of the slope from the ridge down to the road */}
      {[150, 230, 320, 420, 520].map((y, i) => (
        <path key={y} d={`M0 ${y + 10} C 220 ${y - 24 + i * 4}, 420 ${y + 30}, 640 ${y - 8} S 900 ${y + 18}, 1000 ${y - 6}`} fill="none" stroke="#dccfb4" strokeWidth="1" />
      ))}

      {/* the ridge */}
      <path d="M0 102 C 90 70, 170 84, 250 60 S 420 30, 520 52 S 660 34, 760 58 S 900 50, 1000 76 L1000 0 L0 0Z" fill="#dfe0cc" />
      <path d="M0 128 C 110 92, 200 110, 300 84 S 470 58, 560 70 S 720 60, 820 86 S 940 84, 1000 104 L1000 0 L0 0Z" fill="#cdd3bb" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M0 128 C 110 92, 200 110, 300 84 S 470 58, 560 70 S 720 60, 820 86 S 940 84, 1000 104 L1000 0 L0 0Z" fill="url(#gm-h)" />
      {[[120, 108], [236, 92], [360, 74], [700, 70], [880, 92]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y + 6} l14 -12 l12 10`} fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />)}
      <text x="700" y="40" className="ah-gm-area" letterSpacing="5">{t({ en: "SHAWANGUNK RIDGE", fr: "CRÊTE DES SHAWANGUNK", ar: "سلسلة شاوانغانك", da: "جبل شاوانغانك" })}</text>
      {/* the lookout cairn */}
      <path d="M554 72 l6 -14 l6 14z" fill={C.slate} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <text x="520" y="62" textAnchor="end" className="ah-gm-note">{t({ en: "Lookout", fr: "Belvédère", ar: "المطلّ", da: "المطل" })}</text>

      {/* woods */}
      {pines.map(([x, y], i) => <Pine key={`p${i}`} x={x} y={y} h={24 + (i % 3) * 5} />)}
      {woods.map(([x, y, t], i) => <Tree key={`t${i}`} x={x} y={y} r={10 + (i % 4)} tone={t} />)}
      <text x="0" y="0" className="ah-gm-area" transform="translate(54 448) rotate(-90)" letterSpacing="4">{t({ en: "WOODLAND", fr: "BOIS", ar: "الغابة", da: "الغابة" })}</text>

      {/* the old stone wall around the twelve acres */}
      <path d={smooth([[136, 196], [420, 188], [700, 190], [790, 214], [900, 330], [884, 470], [878, 576], [520, 582], [150, 578], [132, 420], [136, 196]])} fill="none" stroke="#8b806c" strokeWidth="3.2" strokeDasharray="1.5 6" strokeLinecap="round" />

      {/* creek, with the footbridge */}
      <path d={smooth(CREEK)} fill="none" stroke={C.water} strokeWidth="16" strokeLinecap="round" />
      <path d={smooth(CREEK)} fill="none" stroke={C.water2} strokeWidth="6" strokeLinecap="round" />
      <path d={smooth(CREEK)} fill="none" stroke={INK} strokeWidth="1" strokeDasharray="10 14" opacity=".35" />
      <g stroke={INK} strokeWidth="1.6" strokeLinecap="round"><line x1="830" y1="392" x2="868" y2="386" /><line x1="832" y1="402" x2="870" y2="396" /></g>
      <text x="0" y="0" className="ah-gm-area" transform="translate(904 262) rotate(74)" letterSpacing="4">{t({ en: "THE CREEK", fr: "LE RUISSEAU", ar: "الجدول", da: "الساقية" })}</text>

      {/* orchard: 140 trees on the ground, a few rows of them on paper */}
      {[232, 258, 284].map((y, row) => Array.from({ length: 9 }, (_, i) => {
        const x = 176 + i * 29 + (row % 2) * 14;
        return (
          <g key={`o${row}-${i}`}>
            <circle cx={x} cy={y} r="9" fill={[C.ochre, C.rust, C.sage][(i + row) % 3]} stroke={INK} strokeWidth="1.2" />
            <circle cx={x + 3} cy={y - 2} r="1.6" fill={C.rust2} />
          </g>
        );
      }))}
      <text x="170" y="214" className="ah-gm-label">{t({ en: "The orchard", fr: "Le verger", ar: "البستان", da: "البستان" })}</text>

      {/* kitchen garden */}
      <rect x="230" y="334" width="110" height="64" rx="3" fill="none" stroke={INK} strokeWidth="1.1" strokeDasharray="4 3" />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 238 + (i % 4) * 25, y = 342 + Math.floor(i / 4) * 18;
        return (
          <g key={`b${i}`}>
            <rect x={x} y={y} width="20" height="12" fill={C.soil} stroke={INK} strokeWidth="1" />
            <path d={`M${x + 3} ${y + 4} h14 M${x + 3} ${y + 8} h14`} stroke={C.sage2} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      })}
      <text x="232" y="416" className="ah-gm-label">{t({ en: "Kitchen garden", fr: "Potager", ar: "حديقة المطبخ", da: "جردة الخضرة" })}</text>

      {/* the drive and Old Mill Road */}
      <path d="M0 598 H1000 M0 616 H1000" stroke={INK} strokeWidth="1.4" />
      <rect x="0" y="599" width="1000" height="16" fill="#e7dcc4" />
      <text x="28" y="635" className="ah-gm-area" letterSpacing="4">OLD MILL ROAD</text>
      <path d={smooth([[216, 607], [262, 560], [350, 520], [420, 500]])} fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <path d={smooth([[216, 607], [262, 560], [350, 520], [420, 500]])} fill="none" stroke="#ece2cb" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="440" cy="494" rx="34" ry="14" fill="#ece2cb" stroke={INK} strokeWidth="1.4" />
      <ellipse cx="440" cy="494" rx="12" ry="5" fill={C.sage} stroke={INK} strokeWidth="1" />

      {/* the barn */}
      <path d="M560 302 L572 278 L606 262 L640 278 L652 302Z" fill={C.rust2} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="566" y="300" width="80" height="42" fill={C.rust} stroke={INK} strokeWidth="1.6" />
      <rect x="592" y="312" width="28" height="30" fill="#5c2d17" stroke={INK} strokeWidth="1.2" />
      <path d="M592 312 L620 342 M620 312 L592 342" stroke={C.ember} strokeWidth="1.2" />
      <rect x="600" y="286" width="12" height="9" fill={C.glow} stroke={INK} strokeWidth="1" />
      <g fill={C.slate} stroke={INK} strokeWidth="1"><rect x="656" y="324" width="6" height="16" rx="1" /><rect x="666" y="324" width="6" height="16" rx="1" /></g>

      {/* the house: main block, the old summer kitchen and the wraparound porch */}
      <rect x="336" y="402" width="50" height="40" fill="#fbf7ee" stroke={INK} strokeWidth="1.6" />
      <path d="M330 404 L342 386 L380 386 L392 404Z" fill={C.slate} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="386" y="384" width="108" height="58" fill="#fbf7ee" stroke={INK} strokeWidth="1.8" />
      <path d="M378 386 L404 352 L476 352 L502 386Z" fill={C.slate} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M378 386 L404 352 L476 352 L502 386Z" fill="url(#gm-h2)" />
      <rect x="410" y="338" width="8" height="16" fill={C.rust} stroke={INK} strokeWidth="1.2" />
      <rect x="462" y="338" width="8" height="16" fill={C.rust} stroke={INK} strokeWidth="1.2" />
      {[398, 420, 452, 474].map((x) => <rect key={x} x={x} y="392" width="9" height="13" fill={C.glow} stroke={INK} strokeWidth="1" />)}
      {[348, 366].map((x) => <rect key={x} x={x} y="412" width="8" height="11" fill={C.glow} stroke={INK} strokeWidth="1" />)}
      <path d="M368 436 H512" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="372" y="436" width="136" height="16" fill={C.paper2} stroke={INK} strokeWidth="1.5" />
      {[376, 394, 412, 430, 450, 468, 486, 504].map((x) => <line key={x} x1={x} y1="436" x2={x} y2="452" stroke={INK} strokeWidth="1.3" />)}
      <rect x="435" y="420" width="10" height="16" fill={C.rust} stroke={INK} strokeWidth="1.1" />
      <Smoke x={466} y={336} s={0.9} />

      {/* meadow and fire pit */}
      {grass.map(([x, y], i) => <Grass key={`g${i}`} x={x} y={y} s={0.9} />)}
      <circle cx="700" cy="486" r="7" fill="none" stroke={INK} strokeWidth="1.4" />
      <path d="M696 486 q4 -12 4 -14 q2 6 4 14z" fill={C.rust} stroke={INK} strokeWidth=".8" />
      <text x="612" y="566" className="ah-gm-label">{t({ en: "The meadow", fr: "La prairie", ar: "المرج", da: "المرجة" })}</text>

      {/* the sauna, with its jetty into the creek */}
      <path d="M766 458 L792 440 L818 458Z" fill={C.slate} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="770" y="457" width="44" height="32" fill={C.cedar} stroke={INK} strokeWidth="1.5" />
      {[778, 786, 798, 806].map((x) => <line key={x} x1={x} y1="459" x2={x} y2="488" stroke={INK} strokeWidth=".7" opacity=".5" />)}
      <rect x="789" y="470" width="8" height="19" fill="#5c2d17" stroke={INK} strokeWidth="1" />
      <rect x="808" y="444" width="6" height="12" fill={C.slate} stroke={INK} strokeWidth="1" />
      <Smoke x={811} y={442} s={0.8} />
      <path d="M816 482 H842" stroke={INK} strokeWidth="3" strokeLinecap="round" />

      {/* paths: the creek loop and the spur to the ridge */}
      <path d={smooth(LOOP)} fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="5 6" strokeLinecap="round" opacity=".7" />
      <path d={smooth(SPUR)} fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="2 5" strokeLinecap="round" opacity=".75" />
      <text x="660" y="228" className="ah-gm-note">{t({ en: "Creek loop, 2 miles", fr: "Boucle du ruisseau, 3 km", ar: "حلقة الجدول، ميلان", da: "الدورة ديال الساقية، جوج ميل" })}</text>

      {/* compass (the ridge lies south-east) and scale */}
      <g transform="translate(948 548)">
        <circle r="22" fill={C.paper} stroke={INK} strokeWidth="1.2" />
        <g transform="rotate(-135)">
          <path d="M0 -18 L5 0 L0 18 L-5 0Z" fill={C.paper2} stroke={INK} strokeWidth="1" />
          <path d="M0 -18 L5 0 L-5 0Z" fill={C.rust} />
          <text y="-24" textAnchor="middle" className="ah-gm-note" transform="rotate(135 0 -28)">N</text>
        </g>
      </g>
      <g transform="translate(160 560)">
        <path d="M0 0 H120 M0 -5 V5 M60 -4 V4 M120 -5 V5" stroke={INK} strokeWidth="1.4" />
        <text x="0" y="-10" className="ah-gm-note">{t({ en: "Two minutes on foot", fr: "Deux minutes à pied", ar: "دقيقتان سيرًا", da: "جوج دقايق على رجليك" })}</text>
      </g>
      <g transform="translate(452 474)"><text className="ah-gm-note" x="0" y="0">{t({ en: "Front door", fr: "Porte d’entrée", ar: "الباب الأمامي", da: "باب الدار" })}</text></g>
    </g>
  );
});

/** Twelve acres, drawn by hand. Choose a place to see what it is, when it is open and the walk from the front door. */
export function GroundsMap() {
  const { t } = useI18n();
  const [on, setOn] = useState("sauna");
  const [live, setLive] = useState(false);
  const pan = useRef<HTMLDivElement>(null);
  useEffect(() => { setLive(true); }, []);
  const active = PLACES.find((p) => p.id === on) ?? PLACES[0];

  // On a phone the drawing pans sideways; bring the chosen place into view.
  function choose(id: string, follow = false) {
    setOn(id);
    const el = pan.current;
    const p = PLACES.find((x) => x.id === id);
    if (!follow || !el || !p || el.scrollWidth <= el.clientWidth + 1) return;
    const left = (p.x / 1000) * el.scrollWidth - el.clientWidth / 2;
    el.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <div className="ah-gm" data-no-motion data-live={live || undefined}>
      <figure className="ah-gm-figure">
        <div className="ah-gm-pan" ref={pan}>
          <div className="ah-gm-canvas">
            <svg viewBox="0 0 1000 640" role="img" aria-labelledby="ah-gm-t ah-gm-d" className="ah-gm-svg">
              <title id="ah-gm-t">{t({ en: "Drawn map of the grounds of The Alder House", fr: "Plan dessiné du domaine de The Alder House", ar: "خريطة مرسومة لأراضي The Alder House", da: "خريطة مرسومة ديال الأرض ديال The Alder House" })}</title>
              <desc id="ah-gm-d">{t({ en: "The farmhouse stands above Old Mill Road with the porch around three sides. The kitchen garden and the orchard lie to one side, the barn behind, and the meadow runs down to the creek and the cedar sauna. A trail loops through the grounds and climbs to a lookout on the Shawangunk Ridge.", fr: "La ferme domine Old Mill Road, sa véranda sur trois côtés. Le potager et le verger s’étendent d’un côté, la grange derrière, et la prairie descend jusqu’au ruisseau et au sauna en cèdre. Un sentier fait le tour du domaine et monte à un belvédère sur la crête des Shawangunk.", ar: "يقع البيت الريفي فوق طريق Old Mill Road وتحيط به الشرفة من ثلاثة جوانب. تمتد حديقة المطبخ والبستان على جانب، والحظيرة في الخلف، وينحدر المرج نحو الجدول وساونا الأرز. ويلتف درب حول الأراضي ويصعد إلى مطلّ على سلسلة شاوانغانك.", da: "الدار ديال الفيرمة فوق طريق Old Mill Road والبورش دايرة بيها من تلت جناب. جردة الخضرة والبستان من جيهة، الكوري من اللور، والمرجة نازلة حتى للساقية والساونا ديال الأرز. وكاينة ثنية دايرة بالأرض وطالعة لمطل ف الجبل ديال شاوانغانك." })}</desc>
              <MapArt />
              {active.route.length > 1 && <path key={active.id} className="ah-gm-route" d={smooth(active.route)} pathLength={1} />}
              <circle cx={FRONT_DOOR[0]} cy={FRONT_DOOR[1]} r="5" fill={C.rust} stroke={INK} strokeWidth="1.5" />
              <g aria-hidden="true">
                {PLACES.map((p) => (
                  <g key={p.id} className="ah-gm-pin" data-on={p.id === on || undefined} transform={`translate(${p.x} ${p.y})`}
                    onMouseEnter={() => setOn(p.id)} onClick={() => choose(p.id)}>
                    <circle r="24" fill="transparent" />
                    <circle className="ah-gm-ring" r="15" />
                    <text y="5" textAnchor="middle">{p.n}</text>
                  </g>
                ))}
              </g>
            </svg>
            <div className="ah-gm-callout" aria-hidden="true" key={active.id}>
              <b>{t(active.name)}</b>
              <span className="ah-gm-callout-mins">{active.n} · {active.mins ? t({ en: `${active.mins} min on foot`, fr: `${active.mins} min à pied`, ar: `${active.mins} ${minUnit(active.mins).ar} سيرًا`, da: `${active.mins} ${minUnit(active.mins).da} على رجليك` }) : t({ en: "Every walk starts here", fr: "Chaque balade commence ici", ar: "كل نزهة تبدأ من هنا", da: "كل تسارية كتبدا من هنا" })}</span>
              <span>{t(active.what)}</span>
            </div>
          </div>
        </div>
        <figcaption>{t({ en: "Walking times at an easy pace from the front door.", fr: "Temps de marche à pas tranquille depuis la porte d’entrée.", ar: "أوقات المشي بخطى هادئة من الباب الأمامي.", da: "الوقت ديال المشي على خاطرك من باب الدار." })} <span className="ah-gm-swipe">{t({ en: "Swipe the drawing to see all of it.", fr: "Faites glisser le dessin pour tout voir.", ar: "اسحب الرسم لرؤيته كاملًا.", da: "زلّق الرسمة باش تشوفها كاملة." })}</span></figcaption>
      </figure>

      <ol className="ah-gm-list" aria-label={t({ en: "Places on the grounds", fr: "Les lieux du domaine", ar: "أماكن في الأراضي", da: "البلايص ف الأرض" })}>
        {PLACES.map((p) => (
          <li key={p.id} data-on={p.id === on || undefined}>
            <button type="button" aria-pressed={p.id === on} onMouseEnter={() => setOn(p.id)} onFocus={() => choose(p.id, true)} onClick={() => choose(p.id, true)}>
              <span className="ah-gm-n" aria-hidden="true">{p.n}</span>
              <span className="ah-gm-name">{t(p.name)}</span>
              <span className="ah-gm-mins">{p.mins ? <>{p.mins}<small> {t(minUnit(p.mins))}</small></> : <small>{t({ en: "Start here", fr: "Départ ici", ar: "ابدأ من هنا", da: "بدا من هنا" })}</small>}</span>
            </button>
            <p className="ah-gm-what">{t(p.what)}</p>
            <p className="ah-gm-when">{t(p.when)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
