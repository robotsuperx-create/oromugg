const P = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconHome = () => (<svg {...P}><path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-5v-6h-4v6H5a1 1 0 01-1-1z" /></svg>);
export const IconBoard = () => (<svg {...P}><rect x="3" y="4" width="5" height="16" rx="1.5" /><rect x="10" y="4" width="5" height="11" rx="1.5" /><rect x="17" y="4" width="4" height="7" rx="1.5" /></svg>);
export const IconUsers = () => (<svg {...P}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c1.8.8 3 2.6 3.5 5.2" /></svg>);
export const IconClock = () => (<svg {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const IconReceipt = () => (<svg {...P}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></svg>);
export const IconGear = () => (<svg {...P}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></svg>);
export const IconPlus = () => (<svg {...P}><path d="M12 5v14M5 12h14" /></svg>);
export const IconPlay = () => (<svg {...P}><path d="M7 5l12 7-12 7z" fill="currentColor" /></svg>);
export const IconStop = () => (<svg {...P}><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" /></svg>);
export const IconPrint = () => (<svg {...P}><path d="M7 9V3h10v6M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2" /><rect x="7" y="14" width="10" height="7" /></svg>);
export const IconMail = () => (<svg {...P}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
export const IconBolt = () => (<svg {...P}><path d="M13 3L5 13h6l-1 8 8-10h-6z" /></svg>);

export const IconDownload = () => (<svg {...P}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const IconChart = () => (<svg {...P}><path d="M4 20V4M4 20h16" /><path d="M8 16l4-5 3 3 5-7" /></svg>);
export const IconGauge = () => (<svg {...P}><path d="M4 17a8 8 0 1116 0" /><path d="M12 17l4-6" /></svg>);
export const IconUser = () => (<svg {...P}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>);
export const IconEdit = () => (<svg {...P}><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M14 6l4 4" /></svg>);
export const IconSearch = () => (<svg {...P}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>);
export const IconCopy = () => (<svg {...P}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3" /></svg>);
export const IconSend = () => (<svg {...P}><path d="M5 12l15-8-6 16-2.5-6.5z" /><path d="M11.5 13.5L20 4" /></svg>);
export const IconTrash = () => (<svg {...P}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>);

export const IconArrow = () => (<svg {...P} className="k-flip"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconCheck = () => (<svg {...P} strokeWidth={2.2}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const IconBack = () => (<svg {...P} className="k-flip"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);

/**
 * The mark: a signal-red square with a double rule, the accountant's sign under a final total.
 * The wordmark is set in the app's grotesk.
 */
export function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="lg-mark">
      <rect width="24" height="24" fill="var(--signal, #ff4d00)" />
      <path d="M5 15.5h14M5 19h14" stroke="var(--ink, #141517)" strokeWidth="2" />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="lg-logo" dir="ltr">
      <Mark />
      <span>Ledgerly</span>
    </span>
  );
}
