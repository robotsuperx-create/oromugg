import type { Perfume } from "./data";

/**
 * The house bottle, drawn: heavy rectangular glass with rounded shoulders and a thick base, a
 * brushed-gold cap and a small paper label. The liquid takes the scent's two colours. Used until
 * the studio photographs arrive, and wherever a small bottle is needed (index, finder).
 * `uid` keeps gradient ids unique when the same scent is drawn more than once on a page.
 */
export function Bottle({ p, uid = "a", label = true, className = "nr-bottle" }: { p: Perfume; uid?: string; label?: boolean; className?: string }) {
  const id = `nrb-${p.slug}-${uid}`;
  const [hi, lo] = p.liquid;
  return (
    <svg className={className} viewBox="0 0 300 440" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hi} stopOpacity=".92" />
          <stop offset=".55" stopColor={hi} stopOpacity=".7" />
          <stop offset="1" stopColor={lo} />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx=".5" cy=".42" r=".6">
          <stop offset="0" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".55" stopColor={hi} stopOpacity=".1" />
          <stop offset="1" stopColor={lo} stopOpacity=".55" />
        </radialGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".06" stopColor="#fff" stopOpacity=".1" />
          <stop offset=".2" stopColor="#fff" stopOpacity=".02" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".03" />
          <stop offset=".95" stopColor="#fff" stopOpacity=".14" />
          <stop offset="1" stopColor="#fff" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={lo} stopOpacity=".85" />
          <stop offset=".45" stopColor={hi} stopOpacity=".5" />
          <stop offset="1" stopColor="#fff" stopOpacity=".1" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3d12" />
          <stop offset=".1" stopColor="#b98c3d" />
          <stop offset=".24" stopColor="#f6e3a8" />
          <stop offset=".36" stopColor="#d9b25e" />
          <stop offset=".62" stopColor="#8f6722" />
          <stop offset=".82" stopColor="#c9a04c" />
          <stop offset=".93" stopColor="#e6c676" />
          <stop offset="1" stopColor="#5a3d12" />
        </linearGradient>
        <linearGradient id={`${id}-captop`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbeebe" />
          <stop offset="1" stopColor="#b08535" />
        </linearGradient>
        <pattern id={`${id}-brush`} width="3" height="8" patternUnits="userSpaceOnUse">
          <rect width="1" height="8" fill="#000" opacity=".1" />
          <rect x="1.6" width=".6" height="8" fill="#fff" opacity=".12" />
        </pattern>
        <radialGradient id={`${id}-shadow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".75" />
          <stop offset=".6" stopColor="#000" stopOpacity=".35" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-pool`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor={hi} stopOpacity=".42" />
          <stop offset="1" stopColor={hi} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-cavity`}>
          <path d="M84 142 H216 Q240 142 240 166 V378 Q240 386 232 386 H68 Q60 386 60 378 V166 Q60 142 84 142 Z" />
        </clipPath>
      </defs>

      {/* what the bottle does to the table: a shadow, and the colour it throws */}
      <ellipse cx="150" cy="416" rx="136" ry="14" fill={`url(#${id}-shadow)`} />
      <ellipse cx="150" cy="420" rx="104" ry="9" fill={`url(#${id}-pool)`} />

      {/* cap: brushed metal, a bright top, a shadow where it meets the collar */}
      <path d="M118 22 V92 Q150 100 182 92 V22 Z" fill={`url(#${id}-cap)`} />
      <path d="M118 22 V92 Q150 100 182 92 V22 Z" fill={`url(#${id}-brush)`} />
      <ellipse cx="150" cy="22" rx="32" ry="6.5" fill={`url(#${id}-captop)`} />
      <ellipse cx="150" cy="22" rx="32" ry="6.5" fill="none" stroke="#fff3c9" strokeOpacity=".55" strokeWidth=".8" />
      <path d="M118 84 Q150 93 182 84 V92 Q150 100 182 92 Z" fill="#000" opacity=".22" />
      {/* collar */}
      <path d="M112 94 Q150 103 188 94 V104 Q150 113 112 104 Z" fill={`url(#${id}-cap)`} />
      <path d="M112 94 Q150 103 188 94" fill="none" stroke="#fff3c9" strokeOpacity=".5" strokeWidth=".8" />
      {/* neck */}
      <path d="M124 106 Q150 113 176 106 V130 H124 Z" fill={p.glass} />
      <path d="M124 106 V130 M176 106 V130" stroke="#f3ead9" strokeOpacity=".4" strokeWidth="1" />

      {/* body: thick glass, rounded shoulders, a heavy base */}
      <path d="M80 126 H220 Q254 126 254 160 V398 Q254 412 240 412 H60 Q46 412 46 398 V160 Q46 126 80 126 Z" fill={p.glass} />
      <g clipPath={`url(#${id}-cavity)`}>
        <rect x="60" y="176" width="180" height="212" fill={`url(#${id}-liq)`} />
        <rect x="60" y="176" width="180" height="212" fill={`url(#${id}-core)`} />
        {/* meniscus: the surface of the perfume, seen slightly from above */}
        <ellipse cx="150" cy="176" rx="90" ry="5" fill={hi} opacity=".9" />
        <ellipse cx="150" cy="175.5" rx="90" ry="5" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth=".8" />
        <rect x="60" y="142" width="180" height="34" fill="#fff" opacity=".035" />
      </g>
      {/* the base: light that has come down through the liquid */}
      <path d="M48 388 H252 V398 Q252 410 240 410 H60 Q48 410 48 398 Z" fill={`url(#${id}-base)`} opacity=".8" />
      <path d="M62 392 H238" stroke="#fff" strokeOpacity=".28" strokeWidth="1" />
      {/* inner wall */}
      <path d="M84 142 H216 Q240 142 240 166 V378 Q240 386 232 386 H68 Q60 386 60 378 V166 Q60 142 84 142 Z" fill="none" stroke="#f3ead9" strokeOpacity=".16" strokeWidth="1" />
      {/* reflections */}
      <path d="M80 126 H220 Q254 126 254 160 V398 Q254 412 240 412 H60 Q46 412 46 398 V160 Q46 126 80 126 Z" fill={`url(#${id}-glass)`} />
      <path d="M68 172 V368" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
      <path d="M79 190 V300" stroke="#fff" strokeOpacity=".18" strokeWidth="2" strokeLinecap="round" />
      <path d="M233 180 V372" stroke="#fff" strokeOpacity=".2" strokeWidth="2" strokeLinecap="round" />
      <path d="M72 138 Q80 131 96 131 H190" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
      {/* outer edge */}
      <path d="M80 126 H220 Q254 126 254 160 V398 Q254 412 240 412 H60 Q46 412 46 398 V160 Q46 126 80 126 Z" fill="none" stroke="#f3ead9" strokeOpacity=".5" strokeWidth="1.2" />

      {label && (
        <g>
          <rect x="105" y="251" width="92" height="86" fill="#000" opacity=".28" />
          <rect x="104" y="249" width="92" height="86" fill="#f1e8d6" />
          <rect x="108" y="253" width="84" height="78" fill="none" stroke="#b08a45" strokeWidth=".7" />
          <text x="150" y="281" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize="19" fill="#1a120a" letterSpacing="3.4">NOOR</text>
          <path d="M132 290 H168" stroke="#b08a45" strokeWidth=".7" />
          <text x="150" y="305" textAnchor="middle" fontFamily="Jost, sans-serif" fontWeight="500" fontSize="6.1" fill="#1a120a" letterSpacing="1.1">{p.name.toUpperCase()}</text>
          <text x="150" y="320" textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="5.6" fill="#6a5a46" letterSpacing="1.6">GRASSE · N° {p.no}</text>
        </g>
      )}
    </svg>
  );
}
