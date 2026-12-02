"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { BASE, EMAIL, JOIN, num, type Waitlist } from "./data";

export const useWaitlist = () => useDemoStore<Waitlist | null>("orbit-waitlist2", null);
export function useToday() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => { setT(new Date().toISOString().slice(0, 10)); }, []);
  return t;
}

/** The wordmark is Latin: its container stays left to right. */
export function Logo() {
  return (
    <>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="var(--amber)" /><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(-25 12 12)" /></svg>
      orbit
    </>
  );
}

const NAV: [string, Tx][] = [
  [`${BASE}/product`, { en: "Product", fr: "Produit", ar: "المنتج", da: "المنتوج" }],
  [`${BASE}/playground`, { en: "Playground", fr: "Bac à sable", ar: "ساحة التجربة", da: "جرّب" }],
  [`${BASE}/pricing`, { en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }],
  [`${BASE}/integrations`, { en: "Integrations", fr: "Intégrations", ar: "التكاملات", da: "الربط" }],
  [`${BASE}/docs`, { en: "Docs", fr: "Docs", ar: "الوثائق", da: "الوثائق" }],
  [`${BASE}/changelog`, { en: "Changelog", fr: "Nouveautés", ar: "سجل التغييرات", da: "الجديد" }],
];
const L = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  blog: { en: "Blog", fr: "Blog", ar: "المدونة", da: "البلوغ" },
  contact: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  security: { en: "Security", fr: "Sécurité", ar: "الأمان", da: "الأمان" },
} satisfies Record<string, Tx>;

export function Header() {
  const { t, lang } = useI18n();
  const [joined] = useWaitlist();
  const nav = NAV.map(([href, label]) => ({ href, label: t(label) }));
  const place = joined ? `#${num(joined.pos, lang)}` : "";
  return (
    <header className="ob-top">
      <Link href={BASE} className="ob-logo" dir="ltr" aria-label={t({ en: "Orbit home", fr: "Accueil Orbit", ar: "الصفحة الرئيسية لـOrbit", da: "الرئيسية ديال Orbit" })}><Logo /></Link>
      <NavLinks links={nav} className="ob-nav" />
      {joined ? (
        <Link className="ob-chip ob-top-cta" href={`${BASE}/signup`}>{t({ en: `${place} on the waitlist`, fr: `${place} sur la liste d’attente`, ar: `رقم ${place} في قائمة الانتظار`, da: `نمرة ${place} فلائحة الانتظار` })}</Link>
      ) : (
        <Link className="ob-btn ob-btn-sm ob-top-cta" href={`${BASE}/signup`}>{t(JOIN)}</Link>
      )}
      <MobileMenu
        className="ob-burger"
        links={[{ href: BASE, label: t(L.home) }, ...nav, { href: `${BASE}/blog`, label: t(L.blog) }, { href: `${BASE}/contact`, label: t(L.contact) }]}
        cta={<Link className="ob-btn" href={`${BASE}/signup`}>{joined ? t({ en: "Your waitlist place", fr: "Votre place sur la liste", ar: "مكانك في قائمة الانتظار", da: "البلاصة ديالك فلائحة الانتظار" }) : t(JOIN)}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  const n = (x: [string, Tx]) => ({ href: x[0], label: t(x[1]) });
  return (
    <SiteFooter
      brand={<span className="ob-logo" dir="ltr"><Logo /></span>}
      tagline={t({ en: "Product analytics you can ask in plain English, with the SQL behind every chart.", fr: "L’analyse produit qu’on interroge en langage courant, avec le SQL derrière chaque graphique.", ar: "تحليلات منتج تسألها بلغة عادية، مع SQL وراء كل رسم بياني.", da: "تحليلات المنتوج اللي كتسوّلها بالهضرة العادية، مع SQL اللي ورا كل مبيان." })}
      contact={<><span dir="ltr">Orbit Labs B.V.</span> · {t({ en: "Amsterdam", fr: "Amsterdam", ar: "أمستردام", da: "أمستردام" })}<br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t({ en: "Product", fr: "Produit", ar: "المنتج", da: "المنتوج" }), links: [n(NAV[0]), n(NAV[1]), n(NAV[2]), n(NAV[3]), n(NAV[5])] },
        { title: t({ en: "Resources", fr: "Ressources", ar: "الموارد", da: "الموارد" }), links: [{ href: `${BASE}/docs`, label: t({ en: "Documentation", fr: "Documentation", ar: "التوثيق", da: "الوثائق" }) }, { href: `${BASE}/docs/http-api`, label: t({ en: "API reference", fr: "Référence de l’API", ar: "مرجع API", da: "المرجع ديال API" }) }, { href: `${BASE}/blog`, label: t(L.blog) }, { href: `${BASE}/security`, label: t(L.security) }] },
        { title: t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" }), links: [{ href: `${BASE}/about`, label: t({ en: "About", fr: "À propos", ar: "من نحن", da: "شكون حنا" }) }, { href: `${BASE}/contact`, label: t(L.contact) }, { href: `${BASE}/signup`, label: t(JOIN) }] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }, { href: `${BASE}/security`, label: t(L.security) }]}
      note="Orbit Labs B.V."
    />
  );
}

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="ob-copy" onClick={async () => { try { await navigator.clipboard.writeText(text); } catch {} setDone(true); setTimeout(() => setDone(false), 1600); }} aria-live="polite">
      {done ? t({ en: "Copied", fr: "Copié", ar: "تم النسخ", da: "تكوبيا" }) : label ?? t({ en: "Copy", fr: "Copier", ar: "نسخ", da: "كوبي" })}
    </button>
  );
}
