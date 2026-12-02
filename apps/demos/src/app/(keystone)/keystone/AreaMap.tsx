import { getI18n } from "@/kit/i18n/server";
import { PINS, PROJECTS, TOWNS } from "./data";
import { I18N } from "./i18n";
import { North } from "./Plans";

const INK = "#1c1c1a", ORANGE = "#c2410c", ROAD = "#8f8c84";

function Shield({ x, y, label }: { x: number; y: number; label: string }) {
  const w = label.length * 7.4 + 12;
  return <g><rect x={x - w / 2} y={y - 9} width={w} height="18" rx="3" fill="#fbfaf7" stroke={ROAD} strokeWidth="1" /><text x={x} y={y + 4.500} textAnchor="middle" className="ks-map-road" fill="#5d5b55">{label}</text></g>;
}

/** The Denver metro drawn as a site plan: the towns we work in, the roads the trucks take, the office and the six jobs on this page. */
export async function AreaMap() {
  const { t, lang } = await getI18n(I18N);
  const up = (s: string) => (lang === "en" || lang === "fr" ? s.toUpperCase() : s);
  return (
    <svg className="ks-map" viewBox="0 0 640 500" direction="ltr" role="img" aria-label={t({ en: "Plan of the Denver metro showing the service area: Denver, Aurora, Lakewood, Englewood, Littleton, Arvada, Wheat Ridge and Edgewater, with the office in north Denver and six recent jobs marked", fr: "Plan de l’agglomération de Denver montrant la zone d’intervention : Denver, Aurora, Lakewood, Englewood, Littleton, Arvada, Wheat Ridge et Edgewater, avec le bureau au nord de Denver et six chantiers récents", ar: "مخطط لمنطقة دنفر يبيّن نطاق الخدمة: دنفر وأورورا وليكوود وإنغلوود وليتلتون وأرفادا وويت ريدج وإدجووتر، مع المكتب في شمال دنفر وستة أعمال حديثة مُعلَّمة", da: "بلان ديال دنڤر والنواحي فيه المنطقة فين كنخدمو: دنڤر، أورورا، ليكوود، إنغلوود، ليتلتون، أرفادا، ويت ريدج وإدجووتر، مع البيرو ف الشمال ديال دنڤر وستة ديال الخدمات الجداد معلمين" })}>
      <defs>
        <pattern id="ks-map-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0v32H0" fill="none" stroke="#dedbd3" strokeWidth="1" /></pattern>
        <pattern id="ks-map-area" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v9" stroke="#f0c8b4" strokeWidth="1.2" /></pattern>
      </defs>
      <rect width="640" height="500" fill="#fbfaf7" />
      <rect width="640" height="500" fill="url(#ks-map-grid)" />

      {/* the area we cover */}
      <path d="M150 96 Q214 60 300 84 T470 150 Q560 190 548 290 T440 420 Q360 482 262 470 T140 372 Q100 300 112 220 T150 96Z" fill="url(#ks-map-area)" stroke={ORANGE} strokeWidth="1.6" strokeDasharray="8 6" />

      {/* South Platte and Cherry Creek */}
      <path d="M280 500 Q300 452 302 414 T314 344 Q304 290 312 250 T352 180 Q394 120 430 40" fill="none" stroke="#9fb3b8" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      <path d="M312 250 Q360 290 420 330 T520 440" fill="none" stroke="#9fb3b8" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <ellipse cx="270" cy="236" rx="8" ry="5" fill="#9fb3b8" opacity=".75" />

      {/* highways */}
      <g fill="none" stroke={ROAD} strokeWidth="5" strokeLinecap="round">
        <path d="M336 0 Q330 120 324 204 T334 300 Q352 380 392 500" />
        <path d="M0 216 Q120 196 250 200 T440 206 Q540 212 640 204" />
        <path d="M250 200 Q340 130 470 0" />
        <path d="M0 268 H318" strokeWidth="3.500" />
        <path d="M372 430 Q452 380 468 300 T472 208" />
        <path d="M92 250 Q130 380 230 440 T420 470 Q520 460 590 400" strokeWidth="3.500" />
      </g>
      <g fill="none" stroke="#fbfaf7" strokeWidth="1.2">
        <path d="M336 0 Q330 120 324 204 T334 300 Q352 380 392 500" />
        <path d="M0 216 Q120 196 250 200 T440 206 Q540 212 640 204" />
        <path d="M250 200 Q340 130 470 0" />
        <path d="M372 430 Q452 380 468 300 T472 208" />
      </g>
      <Shield x={330} y={62} label="I-25" /><Shield x={362} y={452} label="I-25" /><Shield x={72} y={207} label="I-70" /><Shield x={580} y={208} label="I-70" />
      <Shield x={424} y={48} label="I-76" /><Shield x={60} y={268} label="US-6" /><Shield x={470} y={330} label="I-225" /><Shield x={170} y={404} label="C-470" />

      {/* towns */}
      {TOWNS.map(([name, x, y, side]) => (
        <g key={name.en}>
          <rect x={x - 4} y={y - 4} width="8" height="8" fill="#fbfaf7" stroke={INK} strokeWidth="1.6" />
          <text className={name.en === "Denver" ? "ks-map-city" : "ks-map-town"} fill={INK}
            x={side === "e" ? x + 12 : side === "w" ? x - 12 : x} y={side === "n" ? y - 12 : side === "s" ? y + 22 : y + 5}
            textAnchor={side === "e" ? "start" : side === "w" ? "end" : "middle"}>{up(t(name))}</text>
        </g>
      ))}

      {/* recent jobs, numbered as in the list above the map */}
      {PINS.map(([slug, x, y]) => {
        const n = PROJECTS.findIndex((p) => p.slug === slug) + 1;
        return <g key={slug}><circle cx={x} cy={y} r="10" fill={ORANGE} stroke="#fbfaf7" strokeWidth="2" /><text x={x} y={y + 4} textAnchor="middle" className="ks-map-pin" fill="#fff">{n}</text></g>;
      })}

      {/* office */}
      <g>
        <path d="M330 176l11 18h-22z" fill={INK} stroke="#fbfaf7" strokeWidth="2" />
        <path d="M341 176h46" stroke={INK} strokeWidth="1" /><text x="391" y="180" className="ks-map-town" fill={INK}>{t({ en: "OFFICE AND YARD", fr: "BUREAU ET DÉPÔT", ar: "المكتب والمستودع", da: "البيرو والدپو" })}</text>
      </g>

      {/* sheet furniture */}
      <g className="ks-map-road" fill="#5d5b55">
        <path d="M32 462h160M32 456v12M112 458v8M192 456v12" stroke={INK} strokeWidth="1.2" fill="none" />
        <text x="32" y="484">0</text><text x="112" y="484" textAnchor="middle">5</text><text x="192" y="484" textAnchor="end">{t({ en: "10 MI", fr: "10 MI", ar: "10 أميال", da: "10 ميل" })}</text>
        <text x="548" y="150" fill={ORANGE}>{t({ en: "SERVICE AREA", fr: "SECTEUR", ar: "نطاق الخدمة", da: "فين كنخدمو" })}</text>
      </g>
      <g transform="translate(580 22)" color={INK}><North /></g>
    </svg>
  );
}
