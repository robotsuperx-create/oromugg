"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link, { useHasI18n, useI18n } from "./i18n/client";
import { KIT, pick, type Lang } from "./i18n/core";

export type NavLink = { href: string; label: string };

/** The kit's own words. Inside a translated site they follow its language; otherwise the `lang` prop. */
const K = {
  open: { en: "Open menu", fr: "Ouvrir le menu", ar: "افتح القائمة", da: "حل المونيو" },
  close: { en: "Close menu", fr: "Fermer le menu", ar: "أغلق القائمة", da: "سد المونيو" },
  menu: { en: "Menu", fr: "Menu", ar: "القائمة", da: "المونيو" },
  main: { en: "Main", fr: "Navigation principale", ar: "التنقل الرئيسي", da: "التنقل الرئيسي" },
  crumbs: { en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" },
};

function useKitLang(prop?: Lang): Lang {
  const i = useI18n();
  return useHasI18n() ? i.lang : prop ?? "en";
}

/** Whether a link points at the current page (or, for section links, a page inside it). */
function useCurrent() {
  const path = usePathname();
  const i = useI18n();
  return (href: string, section = false) => {
    const h = i.href(href);
    return path === h || (section && h.split("/").length > 2 && path.startsWith(`${h}/`));
  };
}

/**
 * Phone menu: a button that opens a full-height drawer with the site's links.
 * Closes on navigation, on Escape and on the backdrop; locks page scroll while open.
 * Styled per site through --kit-* custom properties (see kit.css).
 */
export function MobileMenu({ links, cta, title, className = "", lang }: { links: NavLink[]; cta?: ReactNode; title?: string; className?: string; lang?: Lang }) {
  const l = useKitLang(lang);
  const t = { open: pick(l, K.open), close: pick(l, K.close) };
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const path = usePathname();
  const current = useCurrent();
  useEffect(() => { setMounted(true); }, []);
  const first = useRef<HTMLAnchorElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; removeEventListener("keydown", onKey); };
  }, [open]);

  const heading = title ?? pick(l, K.menu);
  return (
    <>
      <button ref={btn} type="button" className={`kit-burger ${className}`} aria-expanded={open} aria-controls="kit-drawer" aria-label={open ? t.close : t.open} onClick={() => setOpen((o) => !o)}>
        <span aria-hidden="true" />
      </button>
      {mounted && createPortal(
        <>
          <div className="kit-scrim" data-open={open || undefined} onClick={() => setOpen(false)} aria-hidden="true" />
          <nav id="kit-drawer" className="kit-drawer" data-open={open || undefined} aria-label={heading} aria-hidden={!open} inert={!open}>
            <button type="button" className="kit-drawer-x" onClick={() => { setOpen(false); btn.current?.focus(); }} aria-label={t.close}><span aria-hidden="true" /></button>
            <p className="kit-drawer-title">{heading}</p>
            <ul>
              {links.map((x, i) => (
                <li key={x.href} style={{ ["--i" as string]: i }}>
                  <Link ref={i === 0 ? first : undefined} href={x.href} aria-current={current(x.href) ? "page" : undefined}>{x.label}</Link>
                </li>
              ))}
            </ul>
            {cta && <div className="kit-drawer-cta">{cta}</div>}
          </nav>
        </>,
        document.body,
      )}
    </>
  );
}

/** Desktop navigation links that know which page is current. */
export function NavLinks({ links, className, lang }: { links: NavLink[]; className?: string; lang?: Lang }) {
  const l = useKitLang(lang);
  const current = useCurrent();
  return (
    <nav className={className} aria-label={pick(l, K.main)}>
      {links.map((x) => (
        <Link key={x.href} href={x.href} aria-current={current(x.href, true) ? "page" : undefined}>{x.label}</Link>
      ))}
    </nav>
  );
}

export type FooterColumn = { title: string; links: NavLink[] };

/** Full site footer: brand, columns of links, contact details, legal links and the studio credit. */
export function SiteFooter({ brand, tagline, columns, contact, legal, note, lang }: {
  brand: ReactNode; tagline: string; columns: FooterColumn[]; contact: ReactNode; legal: NavLink[]; note?: string; lang?: Lang;
}) {
  const l = useKitLang(lang);
  const year = new Date().getFullYear();
  return (
    <footer className="kit-footer">
      <div className="kit-footer-top">
        <div className="kit-footer-brand">
          <div className="kit-footer-logo">{brand}</div>
          <p>{tagline}</p>
          <address>{contact}</address>
        </div>
        {columns.map((c) => (
          <div key={c.title} className="kit-footer-col">
            <p className="kit-footer-h">{c.title}</p>
            <ul>{c.links.map((x) => <li key={x.href + x.label}><Link href={x.href}>{x.label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="kit-footer-bottom">
        <span>© {year} {note ?? ""}</span>
        <ul>{legal.map((x) => <li key={x.href}><Link href={x.href}>{x.label}</Link></li>)}</ul>
        <span>{pick(l, KIT.label)}</span>
      </div>
    </footer>
  );
}

/** Header for inner pages: breadcrumb trail, eyebrow, title and an optional intro. */
export function PageHero({ crumbs, eyebrow, title, intro, children, lang }: { crumbs: NavLink[]; eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode; lang?: Lang }) {
  const l = useKitLang(lang);
  return (
    <header className="kit-pagehero">
      <ol className="kit-crumbs" aria-label={pick(l, K.crumbs)}>
        {crumbs.map((c, i) => (
          <li key={c.href}>{i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
      {eyebrow && <p className="kit-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {intro && <p className="kit-intro">{intro}</p>}
      {children}
    </header>
  );
}
