"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import { ADDRESS, BASE, EMAIL, NAME, PHONE, W, type Booking, type Build } from "./data";

export const STORE = { builds: "vantor-builds", bookings: "vantor-bookings" } as const;

export function Logo({ as = "link" }: { as?: "link" | "span" }) {
  const { t } = useI18n();
  const mark = <><span className="vm-logo-word">VANTOR</span><span className="vm-logo-line" aria-hidden="true" /></>;
  if (as === "span") return <span className="vm-logo" dir="ltr">{mark}</span>;
  return (
    <Link href={BASE} className="vm-logo" dir="ltr" aria-label={t({ en: `${NAME}, home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      {mark}
    </Link>
  );
}

/** Saved builds plus upcoming drives, for the garage link. */
function useGarageCount() {
  const [builds] = useDemoStore<Build[]>(STORE.builds, []);
  const [bookings] = useDemoStore<Booking[]>(STORE.bookings, []);
  return builds.length + bookings.length;
}

export function Header() {
  const { t, href } = useI18n();
  const path = usePathname();
  const count = useGarageCount();
  // over the home page's film the header starts clear; it gains a backdrop once the page moves
  const home = path === href(BASE);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const nav = [
    { href: `${BASE}/models/kestrel`, label: "Kestrel GT" },
    { href: `${BASE}/models/strata`, label: "Strata" },
    { href: `${BASE}/models/nocturne`, label: "Nocturne" },
    { href: `${BASE}/configure`, label: t(W.configure) },
    { href: `${BASE}/contact`, label: t(W.showrooms) },
  ];
  const garage = `${t(W.garage)}${count ? ` (${count})` : ""}`;
  return (
    <header className="vm-top" data-over={home && !scrolled ? "" : undefined}>
      <Logo />
      <NavLinks links={nav} className="vm-nav" />
      <div className="vm-top-end">
        <Link href={`${BASE}/garage`} className="vm-garage">{garage}</Link>
        <Link href={`${BASE}/test-drive`} className="vm-btn vm-btn-sm vm-top-cta">{t(W.bookDrive)}</Link>
      </div>
      <MobileMenu
        links={[{ href: BASE, label: t(W.home) }, ...nav, { href: `${BASE}/test-drive`, label: t(W.bookDrive) }, { href: `${BASE}/garage`, label: garage }]}
        cta={<Link className="vm-btn" href={`${BASE}/configure`}>{t(W.configureCar)}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<Logo as="span" />}
      tagline={t({
        en: "Three cars, shaped in a dark studio under one strip of light. Configured online, driven after dark.",
        fr: "Trois voitures, façonnées dans un studio sombre sous une seule bande de lumière. Configurées en ligne, essayées de nuit.",
        ar: "ثلاث سيارات، تتشكّل في استوديو مظلم تحت شريط ضوء واحد. تُهيّأ عبر الإنترنت، وتُجرَّب بعد حلول الظلام.",
        da: "تلاتة ديال الطوموبيلات، مصاوبين ف ستوديو مضلم تحت خيط واحد ديال الضو. كيتركّبو أونلاين، وكيتجرّبو ف الليل.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href={`tel:${PHONE.replace(/\s/g, "")}`} dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t(W.models), links: [
          { href: `${BASE}/models/kestrel`, label: "Kestrel GT" },
          { href: `${BASE}/models/strata`, label: "Strata" },
          { href: `${BASE}/models/nocturne`, label: "Nocturne" },
        ] },
        { title: t({ en: "Own one", fr: "En posséder une", ar: "امتلك واحدة", da: "دير وحدة ديالك" }), links: [
          { href: `${BASE}/configure`, label: t(W.configureCar) },
          { href: `${BASE}/test-drive`, label: t(W.bookDrive) },
          { href: `${BASE}/garage`, label: t({ en: "Your garage", fr: "Votre garage", ar: "مرآبك", da: "الگاراج ديالك" }) },
        ] },
        { title: t(W.showrooms), links: [
          { href: `${BASE}/contact#geneva`, label: t({ en: "Geneva", fr: "Genève", ar: "جنيف", da: "جنيف" }) },
          { href: `${BASE}/contact#munich`, label: t({ en: "Munich", fr: "Munich", ar: "ميونخ", da: "ميونيخ" }) },
          { href: `${BASE}/contact#milan`, label: t({ en: "Milan", fr: "Milan", ar: "ميلانو", da: "ميلانو" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t(W.privacy) }, { href: `${BASE}/terms`, label: t(W.terms) }]}
      note={NAME}
    />
  );
}
