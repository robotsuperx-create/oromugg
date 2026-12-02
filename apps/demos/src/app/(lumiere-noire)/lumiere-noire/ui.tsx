"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { KIT } from "@/kit/i18n/core";
import { useBag } from "./store";
import { ADDRESS, BASE, BOOK, DIAG, EMAIL, NAME, PHONE } from "./data";

/** The mark is the serum bottle seen from the front: a black column split by one line of light. */
export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 12 28" width={size * (12 / 28)} height={size} aria-hidden="true" className="ln-mark">
      <path d="M3 0h6v2H3zM2 2h8v2H2z" fill="currentColor" />
      <rect x="1" y="5" width="10" height="23" fill="currentColor" />
      <rect x="5.6" y="7" width=".8" height="19" fill="var(--slit)" />
    </svg>
  );
}

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="ln-logo" aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <Mark />
      <span className="ln-word" dir="ltr"><span>Lumière</span><span>Noire</span></span>
    </Link>
  );
}

const NAV = [
  ["#objects", { en: "The objects", fr: "Les objets", ar: "القطع", da: "القطع" }],
  ["/collection", { en: "Collection", fr: "Collection", ar: "المجموعة", da: "الكوليكسيون" }],
  ["/diagnostic", { en: "Diagnostic", fr: "Diagnostic", ar: "التشخيص", da: "التشخيص" }],
  ["/contact", { en: "Salle Noire", fr: "Salle Noire", ar: "سال نوار", da: "سال نوار" }],
] as const;

/**
 * Takes the colour of whatever it sits over: each band of the page says whether it is night or day
 * (data-phase), and the header follows the band under its bottom edge.
 */
export function Header() {
  const { t, num } = useI18n();
  const { count } = useBag();
  const nav = NAV.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  const [phase, setPhase] = useState<"night" | "day">("night");
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const y = (document.querySelector(".ln-top")?.getBoundingClientRect().bottom ?? 64) - 2;
      let p: "night" | "day" = (document.querySelector<HTMLElement>(".ln")?.dataset.base as "night" | "day") ?? "night";
      document.querySelectorAll<HTMLElement>("[data-phase]:not([data-live] .ln-ecl-day)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) p = el.dataset.phase as "night" | "day";
      });
      setPhase(p);
      setMoved(scrollY > 24);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const bagLabel = t({ en: `Bag, ${count} items`, fr: `Panier, ${count} articles`, ar: `السلة، ${count} قطع`, da: `السلة، ${count} حوايج` });
  return (
    <header className="ln-top" data-phase-now={phase} data-moved={moved || undefined}>
      <a className="ln-skip" href="#main">{t(KIT.skip)}</a>
      <Logo />
      <NavLinks links={nav} className="ln-nav" />
      <Link href={`${BASE}/bag`} className="ln-baglink" aria-label={bagLabel}>
        <span aria-hidden="true">{t({ en: "Bag", fr: "Panier", ar: "السلة", da: "السلة" })}</span>
        <b aria-hidden="true">{num(count)}</b>
      </Link>
      <MobileMenu
        links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav, { href: `${BASE}/bag`, label: t({ en: "Bag", fr: "Panier", ar: "السلة", da: "السلة" }) }]}
        cta={<Link className="ln-btn" href={`${BASE}/diagnostic`}>{t(DIAG)}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span className="ln-foot-word" dir="ltr"><Mark size={26} /> Lumière Noire</span>}
      tagline={t({
        en: "Four objects for skin and lips, drawn like buildings and made to be refilled. Formulated and filled in Paris.",
        fr: "Quatre objets pour la peau et les lèvres, dessinés comme des bâtiments et faits pour être rechargés. Formulés et remplis à Paris.",
        ar: "أربع قطع للبشرة والشفاه، مرسومة كالمباني ومصنوعة لتُعاد تعبئتها. تُركَّب وتُعبّأ في باريس.",
        da: "ربعة ديال القطع للبشرة والشفايف، مرسومين بحال البنيات ومصاوبين باش يتعاودو يتعمّرو. كيتركبو وكيتعمرو ف باريس.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+33142710830" dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t({ en: "Objects", fr: "Objets", ar: "القطع", da: "القطع" }), links: [
          { href: `${BASE}/collection#eclipse`, label: "Eau Éclipse" },
          { href: `${BASE}/collection#architecte`, label: "Crème Architecte" },
          { href: `${BASE}/collection#monolithe`, label: "Sérum Monolithe" },
          { href: `${BASE}/collection#interdit`, label: "Rouge Interdit" },
        ] },
        { title: t({ en: "Your skin", fr: "Votre peau", ar: "بشرتك", da: "البشرة ديالك" }), links: [
          { href: `${BASE}/diagnostic`, label: t(DIAG) },
          { href: `${BASE}/contact#book`, label: t(BOOK) },
          { href: `${BASE}/contact#faq`, label: t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" }) },
        ] },
        { title: t({ en: "Order", fr: "Commande", ar: "الطلب", da: "الطلب" }), links: [
          { href: `${BASE}/bag`, label: t({ en: "Your bag", fr: "Votre panier", ar: "سلّتك", da: "السلة ديالك" }) },
          { href: `${BASE}/collection#refills`, label: t({ en: "Refills", fr: "Recharges", ar: "عبوات التعبئة", da: "التعبئة" }) },
          { href: `${BASE}/contact`, label: t({ en: "The Salle Noire, Paris", fr: "La Salle Noire, Paris", ar: "سال نوار، باريس", da: "سال نوار، باريس" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note={NAME}
    />
  );
}
