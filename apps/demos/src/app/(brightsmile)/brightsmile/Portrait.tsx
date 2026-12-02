"use client";
import type { ReactNode } from "react";
import { useI18n } from "@/kit/i18n/client";
import { PHOTOS, PHOTO_SIZE, PROFILE, photoSrc, type Person } from "./data";

/** One small line drawing per person, set under the monogram: a plan sheet, a smile, a sticker star, a brush. */
const MOTIF: Record<string, ReactNode> = {
  okafor: <path d="M-17-20h24l10 10v30h-34z M7-20v10h10 M-9-2h18 M-9 6h18 M-9 14h11" />,
  lindqvist: <path d="M-26-6c9 20 43 20 52 0 M-26-6h52 M-9-6v11 M9-6v11 M0-6v13" />,
  reyes: <path d="M0-22l6.2 13.2 14.4 1.8-10.6 9.9 2.8 14.3L0 10.1l-12.8 7.1 2.8-14.3-10.6-9.9 14.4-1.8z M-5 0c2 4 8 4 10 0" />,
  martin: <path d="M-30 12L4-10 M4-10l16-10a5 5 0 0 1 5 8L9-2z M10-17l-3-6 M15-20l-3-6 M20-23l-3-6" />,
};

/**
 * A team member's portrait at 4:5. Shows the photograph once its flag in PHOTOS is on;
 * until then a drawn monogram card in the person's own pastel, so the layout never changes.
 */
export function Portrait({ p, className = "", eager = false }: { p: Person; className?: string; eager?: boolean }) {
  const { t, lang } = useI18n();
  const look = PROFILE[p.id];
  const role = t(p.role);
  const label = `${t(p.name)}, ${lang === "en" || lang === "fr" ? role.toLowerCase() : role}`;
  if (PHOTOS[p.id]) {
    const [w, h] = PHOTO_SIZE[p.id];
    return <img className={`bs-portrait ${className}`} src={photoSrc(p.id)} width={w} height={h} alt={label} loading={eager ? undefined : "lazy"} decoding="async" />;
  }
  return (
    <svg className={`bs-portrait bs-mono ${className}`} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="400" height="500" fill={look.tint} />
      <circle cx="322" cy="92" r="44" fill="#fff" opacity=".6" />
      <path d="M52 500V252a148 148 0 0 1 296 0v248" fill="none" stroke={look.deep} strokeOpacity=".2" strokeWidth="1.5" />
      <path d="M70 500V252a130 130 0 0 1 260 0v248z" fill="#fff" opacity=".62" />
      <text x="200" y="318" textAnchor="middle" fontSize="132" fontWeight="600" letterSpacing="-5" fill={look.deep} style={{ fontFamily: "var(--serif)" }}>{p.initials}</text>
      <path d="M160 352h80" stroke={look.deep} strokeOpacity=".35" strokeWidth="1.5" />
      <g transform="translate(200 414)" fill="none" stroke={look.deep} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{MOTIF[p.id]}</g>
    </svg>
  );
}

/** A small face for bylines and lists: the photograph cropped to the head, or the person's initials set as a mark. */
export function Face({ p, size = 40 }: { p: Person; size?: number }) {
  const look = PROFILE[p.id];
  if (PHOTOS[p.id]) {
    const [w, h] = PHOTO_SIZE[p.id];
    // the portraits are waist-up, so the thumbnail enlarges the picture and frames the head
    return <span className="bs-face bs-face-photo" aria-hidden="true" style={{ width: size, height: size }}><img src={photoSrc(p.id)} width={w} height={h} alt="" loading="lazy" decoding="async" /></span>;
  }
  return <span className="bs-face bs-face-mono" aria-hidden="true" style={{ width: size, height: size, background: look.tint, color: look.deep, fontSize: Math.round(size * 0.4) }}>{p.initials}</span>;
}
