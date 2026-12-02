import { useId } from "react";
import { hexOf, type Build, type ModelId } from "./data";

/**
 * The three shoes drawn in side profile (toe to the left), so the studio can recolour each part
 * live and the bag can show exactly what was built. SVG drawings never mirror in right-to-left pages:
 * a shoe has a toe and a heel, not a reading direction.
 */
export function Shoe({ model, build, initials, className = "", title }: { model: ModelId; build?: Build; initials?: string; className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const label = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };
  if (model === "origin") return <Origin uid={uid} build={build ?? {}} initials={initials} className={className} label={label} />;
  if (model === "pulse") return <Pulse uid={uid} className={className} label={label} />;
  return <Halo uid={uid} build={build ?? {}} initials={initials} className={className} label={label} />;
}

type Part = { uid: string; build: Build; initials?: string; className: string; label: Record<string, unknown> };

function Halo({ uid, build, initials, className, label }: Part) {
  const c = (z: string) => hexOf("halo", build, z);
  const chalk = (build.upper ?? "chalk") === "chalk";
  return (
    <svg viewBox="0 0 600 260" className={`ns-shoe ${className}`} {...label}>
      <defs>
        <linearGradient id={`${uid}-knit`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={chalk ? "#bfd6e8" : c("upper")} />
          <stop offset=".55" stopColor={c("upper")} />
          <stop offset="1" stopColor={c("upper")} />
        </linearGradient>
        <pattern id={`${uid}-mesh`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 3.5h7" stroke="#000" strokeOpacity=".09" strokeWidth="1.2" />
        </pattern>
        <linearGradient id={`${uid}-shade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="246" rx="250" ry="8" fill="#000" opacity=".12" />
      {/* outsole */}
      <path d="M44 214c-4 8 2 15 14 16 60 2 400 3 474 1 14 0 24-8 24-20l-1-6H46z" fill={c("outsole")} opacity=".92" />
      <path d="M70 226h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20m14 0h20" stroke="#000" strokeOpacity=".16" strokeWidth="3" />
      {/* midsole with its wave sidewall */}
      <path d="M40 200c-2-14 10-22 30-22l230-6c86-4 168-24 244-32 12-1 20 10 20 26 0 24-8 40-22 42H58c-12 0-17-3-18-8z" fill={c("midsole")} />
      <path d="M66 204c60-6 110 4 170-2s120-18 180-20 90-10 136-14" fill="none" stroke="#000" strokeOpacity=".1" strokeWidth="2" />
      <path d="M40 200c-2-14 10-22 30-22l230-6c86-4 168-24 244-32 12-1 20 10 20 26 0 24-8 40-22 42H58c-12 0-17-3-18-8z" fill={`url(#${uid}-shade)`} />
      {/* carbon plate edge */}
      <path d="M78 194c90-2 200-6 300-16 64-6 120-16 178-26" fill="none" stroke={c("plate")} strokeWidth="4.5" strokeLinecap="round" />
      {/* knit upper */}
      <path d="M46 180c-6-26 18-44 62-52 72-12 150-34 214-64 26-12 52-18 78-14l18 2c18-16 46-22 72-12 34 14 52 52 52 98l-4 6c-76 8-160 28-246 32l-216 6c-18 0-28-1-30-2z" fill={`url(#${uid}-knit)`} />
      <path d="M46 180c-6-26 18-44 62-52 72-12 150-34 214-64 26-12 52-18 78-14l18 2c18-16 46-22 72-12 34 14 52 52 52 98l-4 6c-76 8-160 28-246 32l-216 6c-18 0-28-1-30-2z" fill={`url(#${uid}-mesh)`} />
      <path d="M46 180c-6-26 18-44 62-52 72-12 150-34 214-64 26-12 52-18 78-14l18 2c18-16 46-22 72-12 34 14 52 52 52 98l-4 6c-76 8-160 28-246 32l-216 6c-18 0-28-1-30-2z" fill={`url(#${uid}-shade)`} />
      {/* collar opening */}
      <path d="M418 58c22-14 52-16 76-4 14 8 22 18 26 28-30-8-64-10-102-24z" fill="#1d1f23" opacity=".85" />
      {/* laces */}
      <g stroke={c("laces")} strokeWidth="6" strokeLinecap="round" transform="translate(4 10)">
        <path d="M232 110l18-22M262 98l18-22M292 86l18-22M322 74l18-20M352 66l16-18" />
      </g>
      <g stroke="#000" strokeOpacity=".18" strokeWidth="1.5" strokeLinecap="round" transform="translate(4 10)">
        <path d="M232 110l18-22M262 98l18-22M292 86l18-22M322 74l18-20M352 66l16-18" />
      </g>
      {/* heel clip */}
      <path d="M498 150c2-36 14-70 36-86 16 14 26 40 28 74 0 6-2 10-6 12-20 0-38 0-58 0z" fill={c("clip")} opacity=".88" />
      <path d="M512 146c2-28 10-52 24-66" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      {initials && <text x="533" y="128" textAnchor="middle" className="ns-shoe-init" fill="#1d1f23">{initials}</text>}
    </svg>
  );
}

function Origin({ uid, build, initials, className, label }: Part) {
  const c = (z: string) => hexOf("origin", build, z);
  return (
    <svg viewBox="0 0 600 260" className={`ns-shoe ${className}`} {...label}>
      <defs>
        <linearGradient id={`${uid}-shade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="246" rx="262" ry="8" fill="#000" opacity=".12" />
      {/* cupsole */}
      <path d="M34 196c-2-10 6-16 20-16h504c12 0 20 6 20 16v20c0 12-8 18-20 18H54c-12 0-20-6-20-18z" fill={c("sole")} />
      <path d="M34 196c-2-10 6-16 20-16h504c12 0 20 6 20 16v20c0 12-8 18-20 18H54c-12 0-20-6-20-18z" fill={`url(#${uid}-shade)`} />
      <path d="M48 194h512" stroke="#8a7f6c" strokeWidth="1.6" strokeDasharray="4 5" opacity=".8" />
      <path d="M38 214h524" stroke="#000" strokeOpacity=".08" strokeWidth="2" />
      {/* leather upper */}
      <path d="M44 182c-6-24 16-40 58-46 70-10 140-30 200-56 34-14 68-22 100-20l18-6c32-10 70-8 96 8 26 18 44 60 44 120z" fill={c("leather")} />
      <path d="M44 182c-6-24 16-40 58-46 70-10 140-30 200-56 34-14 68-22 100-20l18-6c32-10 70-8 96 8 26 18 44 60 44 120z" fill={`url(#${uid}-shade)`} />
      {/* toe cap */}
      <path d="M44 182c-6-24 16-40 58-46 26-4 48 2 60 14 8 10 10 22 10 32z" fill={c("suede")} />
      <g fill="#000" fillOpacity=".18">
        {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((k) => <circle key={`${r}-${k}`} cx={78 + k * 15 + r * 6} cy={152 + r * 7 - k * 1.5} r="1.6" />))}
      </g>
      {/* eyestay */}
      <g transform="translate(-6 -14)">
      <path d="M190 130c50-14 110-40 160-62l20 30c-56 24-112 44-170 58z" fill={c("suede")} />
      <g fill="#3a352d" opacity=".7">{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={212 + k * 26} cy={136 - k * 11} r="3" />)}</g>
      <g stroke={c("laces")} strokeWidth="5.5" strokeLinecap="round">
        <path d="M206 132l20-22M232 121l20-22M258 110l20-22M284 99l20-20M310 88l18-18M336 77l16-16" />
      </g>
      </g>
      {/* heel overlay */}
      <path d="M452 182c0-44 10-86 30-118 30-6 58 4 72 26 10 22 14 56 14 92z" fill={c("suede")} />
      <path d="M470 182c2-40 10-78 26-106" fill="none" stroke="#8a7f6c" strokeWidth="1.4" strokeDasharray="3 4" />
      {/* collar lining and heel tab */}
      <path d="M418 54c26-10 60-10 90 2 14 6 26 14 34 24-36-6-80-12-124-26z" fill={c("lining")} />
      <path d="M538 70c14 6 24 20 28 40l-14 4c-4-16-12-28-24-34z" fill={c("tab")} />
      {initials && <text x="512" y="156" textAnchor="middle" className="ns-shoe-init" fill="#2b2720">{initials}</text>}
    </svg>
  );
}

function Pulse({ uid, className, label }: { uid: string; className: string; label: Record<string, unknown> }) {
  return (
    <svg viewBox="0 0 600 300" className={`ns-shoe ${className}`} {...label}>
      <defs>
        <linearGradient id={`${uid}-shade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="300" cy="286" rx="250" ry="8" fill="#000" opacity=".14" />
      <path d="M40 252c-2 10 6 18 18 18h482c14 0 22-8 22-20v-10H42z" fill="#c9874a" />
      <path d="M38 236c-2-16 10-24 28-24h480c14 0 22 10 20 26-1 8-6 12-14 12H54c-10 0-15-6-16-14z" fill="#1d1f23" />
      <path d="M470 224h60v18h-60z" fill="#6b7077" opacity=".55" rx="4" />
      <path d="M42 214c-4-28 20-46 66-54 60-10 112-34 150-74 20-22 26-50 30-70l210-4c26 0 44 20 46 50l4 150z" fill="#1d1f23" />
      <path d="M42 214c-4-28 20-46 66-54 60-10 112-34 150-74 20-22 26-50 30-70l210-4c26 0 44 20 46 50l4 150z" fill={`url(#${uid}-shade)`} />
      <path d="M180 214c20-50 60-90 120-110l60 4c40 14 70 50 80 106z" fill="#ff4a1c" />
      <path d="M210 214c18-38 46-66 90-82M380 214c-6-32-20-58-44-76" fill="none" stroke="#1d1f23" strokeWidth="5" />
      <path d="M290 14l206-4c22 0 38 16 40 38-62-4-140-8-246-6z" fill="#2a2c31" />
      <g stroke="#3a3d42" strokeWidth="6" strokeLinecap="round"><path d="M252 96l22-20M270 72l22-18M282 48l22-14" /></g>
    </svg>
  );
}
