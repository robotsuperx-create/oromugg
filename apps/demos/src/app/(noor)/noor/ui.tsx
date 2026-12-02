"use client";
import { useEffect, useState, type ReactNode } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { KIT } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { ADDRESS, BASE, EMAIL, NAME, PARIS, PHONE } from "./data";

export function Logo({ className = "nr-logo" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Link href={BASE} className={className} aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <path d="M16 3c2 6 6 9 11 10-5 1-9 4-11 10-2-6-6-9-11-10 5-1 9-4 11-10Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="16" cy="13" r="2.2" fill="var(--gold)" />
      </svg>
      <span>Noor</span>
    </Link>
  );
}

export const BOOK = { en: "Book a consultation", fr: "Réserver une consultation", ar: "احجز استشارة", da: "حجز استشارة" };
const NAV_COPY = [
  ["#notes", { en: "The notes", fr: "Les notes", ar: "النفحات", da: "النفحات" }],
  ["#collection", { en: "Collection", fr: "Collection", ar: "المجموعة", da: "الكوليكسيون" }],
  ["#finder", { en: "Find your scent", fr: "Trouver votre parfum", ar: "اعثر على عطرك", da: "لقا العطر ديالك" }],
  ["#atelier", { en: "Atelier", fr: "Atelier", ar: "المشغل", da: "الأتولييه" }],
  ["/contact", { en: "Boutiques", fr: "Boutiques", ar: "المتاجر", da: "البوتيكات" }],
] as const;

/** Clear over the silk, a dark pane of glass once the page has moved. */
export function Header() {
  const { t } = useI18n();
  const nav = NAV_COPY.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="nr-top" data-solid={solid || undefined}>
      <a className="nr-skip" href="#main">{t(KIT.skip)}</a>
      <Logo />
      <NavLinks links={nav} className="nr-nav" />
      <Link href={`${BASE}#visit`} className="nr-btn nr-btn-sm nr-top-cta">{t(BOOK)}</Link>
      <MobileMenu links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav]} cta={<Link className="nr-btn" href={`${BASE}#visit`}>{t(BOOK)}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span className="nr-logo">Noor Parfums</span>}
      tagline={t({
        en: "A perfume house in Grasse since 1931. Four perfumers, one scent each a year, and bottles that are refilled rather than replaced.",
        fr: "Une maison de parfum à Grasse depuis 1931. Quatre parfumeurs, un parfum chacun par an, et des flacons que l’on recharge plutôt que de les remplacer.",
        ar: "دار عطور في غراس منذ 1931. أربعة عطّارين، عطر واحد لكلّ منهم في السنة، وقوارير تُعاد تعبئتها بدل أن تُستبدل.",
        da: "دار ديال العطور ف غراس من 1931. ربعة ديال العطّارين، كل واحد عطر واحد ف العام، وقرعات كيتعاودو يتعمرو بلا ما يتبدلو.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><bdi>{PARIS}</bdi><br /><a href="tel:+33493550131" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t({ en: "Scents", fr: "Parfums", ar: "العطور", da: "العطور" }), links: [
          { href: `${BASE}#collection`, label: t({ en: "The collection", fr: "La collection", ar: "المجموعة", da: "الكوليكسيون" }) },
          { href: `${BASE}#finder`, label: t({ en: "Find your scent", fr: "Trouver votre parfum", ar: "اعثر على عطرك", da: "لقا العطر ديالك" }) },
          { href: `${BASE}#notes`, label: t({ en: "How a scent unfolds", fr: "Comment un parfum se déploie", ar: "كيف يتفتّح العطر", da: "كيفاش كيتحل العطر" }) },
        ] },
        { title: t({ en: "House", fr: "Maison", ar: "الدار", da: "الدار" }), links: [
          { href: `${BASE}#atelier`, label: t({ en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولييه" }) },
          { href: `${BASE}#materials`, label: t({ en: "Raw materials", fr: "Matières premières", ar: "المواد الخام", da: "المواد الخام" }) },
          { href: `${BASE}#refill`, label: t({ en: "The refill", fr: "La recharge", ar: "إعادة التعبئة", da: "التعبئة" }) },
        ] },
        { title: t({ en: "Visit", fr: "Venir", ar: "الزيارة", da: "الزيارة" }), links: [
          { href: `${BASE}#visit`, label: t(BOOK) },
          { href: `${BASE}/contact`, label: t({ en: "Boutiques and hours", fr: "Boutiques et horaires", ar: "المتاجر والمواعيد", da: "البوتيكات والأوقات" }) },
          { href: `${BASE}/contact#faq`, label: t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note={NAME}
    />
  );
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Whether a boutique is open at this minute, on its own clock (both keep Paris time). Nothing is
 * rendered until the browser has answered, so the server and the first paint always agree.
 */
export function OpenNow({ from, to, opens, closes }: { from: number; to: number; opens: number; closes: number }) {
  const { t } = useI18n();
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const get = (k: string) => parts.find((p) => p.type === k)?.value ?? "";
      const day = DAYS.indexOf(get("weekday"));
      const hour = (Number(get("hour")) % 24) + Number(get("minute")) / 60;
      setOn(day >= from && day <= to && hour >= opens && hour < closes);
    };
    read();
    const timer = setInterval(read, 60_000);
    return () => clearInterval(timer);
  }, [from, to, opens, closes]);
  if (on === null) return null;
  return <span className="nr-open" data-on={on || undefined}>{on
    ? t({ en: `Open now, until ${closes}:00`, fr: `Ouvert, jusqu’à ${closes}:00`, ar: `مفتوح الآن، حتى ${closes}:00`, da: `محلول دابا، حتى ل ${closes}:00` })
    : t({ en: "Closed at this hour", fr: "Fermé à cette heure", ar: "مغلق في هذه الساعة", da: "مسدود ف هاد الساعة" })}</span>;
}

/**
 * A link to the consultation form that takes a scent with it: the form's select arrives already set.
 * Without JavaScript it is still a plain link to the form.
 */
export function SmellFirst({ scent, children, className = "nr-btn nr-btn-ghost", href = `${BASE}#visit` }: { scent: string; children: ReactNode; className?: string; href?: string }) {
  const [, setPicked] = useDemoStore<string>("noor-scent", "");
  return <Link className={className} href={href} onClick={() => setPicked(scent)}>{children}</Link>;
}
