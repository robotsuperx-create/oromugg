// Small inline icon set (stroke icons, 18px by default), the Supportly mark, channel glyphs and avatars.
import type { CSSProperties } from "react";

type IP = { size?: number; className?: string };
const P = (size = 18) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const IconOverview = ({ size }: IP) => (<svg {...P(size)}><path d="M4 19V10M10 19V5M16 19v-6M22 19H2" /></svg>);
export const IconInbox = ({ size }: IP) => (<svg {...P(size)}><path d="M3 13l3-8h12l3 8v6H3z" /><path d="M3 13h5l1 3h6l1-3h5" /></svg>);
export const IconBook = ({ size }: IP) => (<svg {...P(size)}><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z" /><path d="M4 21V5M9 7h6" /></svg>);
export const IconChat = ({ size }: IP) => (<svg {...P(size)}><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" /></svg>);
export const IconSliders = ({ size }: IP) => (<svg {...P(size)}><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></svg>);
export const IconSend = ({ size, className }: IP) => (<svg {...P(size)} className={className}><path d="M5 12l15-8-6 16-2.5-6.5z" /><path d="M11.5 13.5L20 4" /></svg>);
export const IconCheck = ({ size }: IP) => (<svg {...P(size)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const IconPlus = ({ size }: IP) => (<svg {...P(size)}><path d="M12 5v14M5 12h14" /></svg>);
export const IconTrash = ({ size }: IP) => (<svg {...P(size)}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>);
export const IconBack = ({ size }: IP) => (<svg {...P(size)} className="k-flip"><path d="M15 6l-6 6 6 6" /></svg>);
export const IconChevron = ({ size = 14 }: IP) => (<svg {...P(size)} className="k-flip"><path d="M9 6l6 6-6 6" /></svg>);
export const IconArrow = ({ size = 14 }: IP) => (<svg {...P(size)} className="k-flip"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconDownload = ({ size }: IP) => (<svg {...P(size)}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const IconReply = ({ size }: IP) => (<svg {...P(size)} className="k-flip"><path d="M9 7L4 12l5 5" /><path d="M4 12h10a6 6 0 016 6v1" /></svg>);
export const IconUsers = ({ size }: IP) => (<svg {...P(size)}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c1.8.8 3 2.6 3.5 5.2" /></svg>);
export const IconGauge = ({ size }: IP) => (<svg {...P(size)}><path d="M4 17a8 8 0 1116 0" /><path d="M12 17l4-6" /></svg>);
export const IconUser = ({ size }: IP) => (<svg {...P(size)}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>);
export const IconSearch = ({ size }: IP) => (<svg {...P(size)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>);
export const IconStar = ({ size }: IP) => (<svg {...P(size)}><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" /></svg>);
export const IconSpark = ({ size }: IP) => (<svg {...P(size)}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" /></svg>);
export const IconFile = ({ size }: IP) => (<svg {...P(size)}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h4" /></svg>);
export const IconHand = ({ size }: IP) => (<svg {...P(size)} className="k-flip"><circle cx="9" cy="7.5" r="3.2" /><path d="M3.5 19.5c.7-3.4 3-5.3 5.5-5.3 1.4 0 2.7.5 3.7 1.5" /><path d="M15 14h6M18.5 11.5L21 14l-2.5 2.5" /></svg>);
export const IconPen = ({ size }: IP) => (<svg {...P(size)}><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>);
export const IconX = ({ size }: IP) => (<svg {...P(size)}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const IconInfo = ({ size }: IP) => (<svg {...P(size)}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>);
export const IconAlert = ({ size }: IP) => (<svg {...P(size)}><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17h.01" /></svg>);
export const IconClock = ({ size }: IP) => (<svg {...P(size)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const IconLayers = ({ size }: IP) => (<svg {...P(size)}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></svg>);
export const IconPanel = ({ size }: IP) => (<svg {...P(size)}><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M15 4v16" /></svg>);
export const IconQuote = ({ size }: IP) => (<svg {...P(size)}><path d="M5 17h4l1-5V7H5v5h3M14 17h4l1-5V7h-5v5h3" /></svg>);

/* ---------------------------------------------------------------- the mark */
/** Indigo tile with a white speech bubble and a green dot: the same mark as the Supportly Inbox phone app. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="sp-mark">
      <rect width="32" height="32" rx="8" fill="#5b5bf7" />
      <path d="M9.6 9h12.8a3.4 3.4 0 013.4 3.4v6.2a3.4 3.4 0 01-3.4 3.4h-7.2L11 25.4V22H9.6a3.4 3.4 0 01-3.4-3.4v-6.2A3.4 3.4 0 019.6 9z" fill="#fff" />
      <circle cx="12.2" cy="15.5" r="1.35" fill="#5b5bf7" /><circle cx="16" cy="15.5" r="1.35" fill="#5b5bf7" /><circle cx="19.8" cy="15.5" r="1.35" fill="#5b5bf7" />
      <circle cx="25.6" cy="8.4" r="3.6" fill="#12b76a" stroke="#5b5bf7" strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ size = 26 }: { size?: number }) {
  return (
    <span className="sp-logo" dir="ltr">
      <Mark size={size} />
      <span>Supportly</span>
    </span>
  );
}

/* ---------------------------------------------------------------- channels (drawn, no third-party marks) */
export type Channel = "widget" | "email" | "whatsapp" | "playground";
export function ChannelGlyph({ c, size = 14 }: { c: Channel; size?: number }) {
  const s = { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (c === "email") return <svg {...s}><rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.75" /><path d="M2.25 4.25L8 8.5l5.75-4.25" /></svg>;
  if (c === "whatsapp") return (
    <svg {...s}>
      <path d="M3 2.5h10a1.5 1.5 0 011.5 1.5v6.5A1.5 1.5 0 0113 12H7l-3.5 2.6V12H3a1.5 1.5 0 01-1.5-1.5V4A1.5 1.5 0 013 2.5z" />
      <path d="M6 5.2c.3-.3.7-.3.9.1l.4.8c.1.2 0 .4-.1.6l-.2.2c.3.6.8 1 1.4 1.4l.2-.2c.2-.2.4-.2.6-.1l.8.4c.4.2.4.6.1.9-.5.5-1.2.6-1.9.3A4.6 4.6 0 015.7 7.1c-.3-.7-.2-1.4.3-1.9z" fill="currentColor" stroke="none" />
    </svg>
  );
  if (c === "playground") return <svg {...s}><path d="M6 2.5h4M7 2.5v4L3.2 12.4A1.2 1.2 0 004.2 14h7.6a1.2 1.2 0 001-1.6L9 6.5v-4" /><path d="M5 10h6" /></svg>;
  return <svg {...s}><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.75" /><path d="M1.75 6h12.5" /><circle cx="4" cy="4.4" r=".6" fill="currentColor" stroke="none" /><circle cx="5.9" cy="4.4" r=".6" fill="currentColor" stroke="none" /></svg>;
}

/* ---------------------------------------------------------------- avatars */
const TINTS: [string, string][] = [["#e9e9ff", "#3c3cc9"], ["#e3f1fb", "#1f5f8b"], ["#fde9df", "#9a4521"], ["#f1e8fb", "#6a3aa0"], ["#f3efe4", "#6b5a2a"], ["#e8edf3", "#34465f"]];
const hash = (s: string) => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
export const initials = (name: string) => name.replace(/\(.*?\)/g, "").split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?";

/** Small square avatar with the channel in its corner, like the phone app. */
export function Avatar({ name, channel, size = 36 }: { name: string; channel?: Channel; size?: number }) {
  const [bg, fg] = TINTS[hash(name) % TINTS.length];
  const style = { width: size, height: size, background: bg, color: fg, fontSize: Math.round(size * 0.36), borderRadius: Math.round(size * 0.26) } as CSSProperties;
  return (
    <span className="sp-av" aria-hidden>
      <span className="sp-av-face" style={style}>{initials(name)}</span>
      {channel && <span className="sp-av-chan"><ChannelGlyph c={channel} size={9} /></span>}
    </span>
  );
}
