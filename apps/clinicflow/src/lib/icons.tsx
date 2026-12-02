const P = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const IconCalendar = () => (<svg {...P}><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>);
export const IconUsers = () => (<svg {...P}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c1.8.8 3 2.6 3.5 5.2" /></svg>);
export const IconReceipt = () => (<svg {...P}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></svg>);
export const IconChart = () => (<svg {...P}><path d="M4 20V4M4 20h16" /><path d="M8 16l4-5 3 3 5-7" /></svg>);
/** A chevron pointing forward in reading order: right in English, left in Arabic (class k-flip). */
export const IconChevron = ({ dir = "right" }: { dir?: "left" | "right" }) => (<svg {...P} className="k-flip"><path d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} /></svg>);
export const IconArrow = () => (<svg {...P} className="k-flip"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconBack = () => (<svg {...P} className="k-flip"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const IconPlus = () => (<svg {...P}><path d="M12 5v14M5 12h14" /></svg>);
export const IconLock = () => (<svg {...P}><rect x="5" y="11" width="14" height="10" rx="2.5" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>);
export const IconEye = () => (<svg {...P}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></svg>);
export const IconPrint = () => (<svg {...P}><path d="M7 9V3h10v6M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2" /><rect x="7" y="14" width="10" height="7" /></svg>);
export const IconSearch = () => (<svg {...P}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>);
export const IconDownload = () => (<svg {...P}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const IconSun = () => (<svg {...P}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
export const IconGear = () => (<svg {...P}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></svg>);
export const IconGauge = () => (<svg {...P}><path d="M4 17a8 8 0 1116 0" /><path d="M12 17l4-6" /></svg>);
export const IconUser = () => (<svg {...P}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>);
export const IconEdit = () => (<svg {...P}><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M14 6l4 4" /></svg>);
export const IconCake = () => (<svg {...P}><path d="M4 21h16M5 21v-7a2 2 0 012-2h10a2 2 0 012 2v7" /><path d="M5 16c2 1.5 4 1.5 7 0s5-1.5 7 0M12 12V8M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5z" /></svg>);
export const IconClock = () => (<svg {...P}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>);
export const IconCheck = () => (<svg {...P}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const IconX = () => (<svg {...P}><path d="M6 6l12 12M18 6L6 18" /></svg>);
/** A doorway with a bench: the waiting room. */
export const IconWaiting = () => (<svg {...P}><path d="M5 21V10a7 7 0 0114 0v11" /><path d="M3 21h18M9 16h6M10 16v2.5M14 16v2.5" /></svg>);
export const IconFile = () => (<svg {...P}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>);
export const IconCoins = () => (<svg {...P}><ellipse cx="9" cy="7" rx="5.5" ry="2.5" /><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7" /><path d="M9.5 16.4c.9 1.2 3.2 2.1 5.5 2.1 3 0 5.5-1.1 5.5-2.5v-4c0-1.2-1.8-2.2-4.3-2.4" /></svg>);
export const IconGrip = () => (<svg {...P} strokeWidth={2.4}><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" /></svg>);

/** ClinicFlow's mark: an arched doorway (the clinic's front door) with the lamp of the front desk. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden className="cf-mark">
      <rect width="28" height="28" rx="9" fill="var(--mark-bg, #2e1a3a)" />
      <path d="M8 22V13.5a6 6 0 0112 0V22" fill="none" stroke="var(--mark-arch, #f6e7da)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M11.4 22v-6.6a2.6 2.6 0 015.2 0V22" fill="var(--mark-door, #f0a27a)" />
      <circle cx="14" cy="10.2" r="1.25" fill="var(--mark-door, #f0a27a)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="cf-logo">
      <Mark />
      <span className="cf-logo-word" dir="ltr">ClinicFlow</span>
    </span>
  );
}
