"use client";
import { MobileMenu, NavLinks } from "@/kit/chrome";
import { KIT, type Tx } from "@/kit/i18n/core";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, EMAIL, L, NAME, PHONE, PLACES, WATCHES } from "./data";

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="fr-logo" aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="16" r="9.5" fill="none" stroke="var(--gold)" strokeWidth=".9" />
        <path d="M16 16 L16 8.5 M16 16 L21.5 19.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="16" cy="16" r="1.3" fill="var(--gold)" />
      </svg>
      <span dir="ltr">Ferrand <i>&amp;</i> Co.</span>
    </Link>
  );
}


const NAV: [string, Tx][] = [
  [`${BASE}#collection`, L.collection],
  [`${BASE}#movement`, L.movement],
  [`${BASE}#craft`, L.finishing],
  [`${BASE}#house`, L.house],
  [`${BASE}#commission`, L.commission],
  [`${BASE}/contact`, L.contact],
];

export function Header() {
  const { t } = useI18n();
  const nav = NAV.map(([href, label]) => ({ href, label: t(label) }));
  return (
    <header className="fr-top">
      <Logo />
      <NavLinks links={nav} className="fr-nav" />
      <Link href={`${BASE}#visit`} className="fr-btn fr-btn-sm fr-top-cta">{t(L.viewing)}</Link>
      <MobileMenu links={[{ href: BASE, label: t(L.home) }, ...nav]} cta={<Link className="fr-btn fr-btn-solid" href={`${BASE}#visit`}>{t(L.requestViewing)}</Link>} />
    </header>
  );
}

const HOUSE: [string, Tx][] = [
  [`${BASE}#bench`, { en: "The bench dial", fr: "Le cadran de l’établi", ar: "ساعة طاولة العمل", da: "الساعة ديال الطبلة" }],
  [`${BASE}#movement`, { en: "Calibre F-312", fr: "Calibre F-312", ar: "العيار F-312", da: "العيار F-312" }],
  [`${BASE}#craft`, L.finishing],
  [`${BASE}#house`, { en: "Since 1884", fr: "Depuis 1884", ar: "منذ 1884", da: "من 1884" }],
  [`${BASE}#commission`, { en: "The commission", fr: "La commande", ar: "مراحل الطلب", da: "مراحل الطلبية" }],
];
const HELP: [string, Tx][] = [
  [`${BASE}#visit`, L.viewing],
  [`${BASE}/contact`, L.contact],
  [`${BASE}/contact#service`, { en: "Servicing", fr: "Révisions", ar: "الصيانة", da: "الريفيزيون" }],
  [`${BASE}/contact#faq`, { en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" }],
];

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="fr-foot">
      <div className="fr-foot-sign">
        <p className="fr-foot-word" aria-hidden="true" dir="ltr">Ferrand <i>&amp;</i> Co.</p>
        <div className="fr-foot-say">
          <p>{t({
            en: "Four hundred watches a year, each one assembled, regulated and signed by a single watchmaker in the Vallée de Joux since 1884.",
            fr: "Quatre cents montres par an, chacune assemblée, réglée et signée par un seul horloger à la Vallée de Joux, depuis 1884.",
            ar: "أربعمئة ساعة في السنة، يجمّع كلًّا منها ويضبطها ويوقّعها صانع ساعات واحد في وادي جو منذ 1884.",
            da: "ربعمية ساعة ف العام، كل وحدة كيركّبها ويضبطها ويوقّعها صانع واحد ف وادي جو، من 1884.",
          })}</p>
          <Link className="fr-btn fr-btn-solid" href={`${BASE}#visit`}>{t(L.requestViewing)}</Link>
        </div>
      </div>

      <div className="fr-foot-grid">
        {PLACES.map((p) => (
          <div key={p.key} className="fr-foot-place">
            <p className="fr-mono fr-foot-h">{t(p.name)}</p>
            <address>{p.lines.map((line, i) => <span key={i}><bdi>{t(line)}</bdi></span>)}</address>
            <p className="fr-foot-open">{t(p.open)}</p>
          </div>
        ))}
        <nav className="fr-foot-col" aria-label={t(L.theCollection)}>
          <p className="fr-mono fr-foot-h">{t(L.collection)}</p>
          <ul>{WATCHES.map((w) => <li key={w.slug}><Link href={`${BASE}#${w.slug}`}><bdi>{w.name}</bdi></Link></li>)}</ul>
        </nav>
        <nav className="fr-foot-col" aria-label={t(L.house)}>
          <p className="fr-mono fr-foot-h">{t(L.house)}</p>
          <ul>{HOUSE.map(([href, label]) => <li key={href}><Link href={href}>{t(label)}</Link></li>)}</ul>
        </nav>
        <nav className="fr-foot-col" aria-label={t({ en: "Visit and service", fr: "Visite et révisions", ar: "الزيارة والصيانة", da: "الزيارة والريفيزيون" })}>
          <p className="fr-mono fr-foot-h">{t({ en: "Visit", fr: "Visite", ar: "الزيارة", da: "الزيارة" })}</p>
          <ul>
            {HELP.map(([href, label]) => <li key={href}><Link href={href}>{t(label)}</Link></li>)}
            <li><a href="tel:+41215550184" dir="ltr">{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></li>
          </ul>
        </nav>
      </div>

      <div className="fr-foot-base fr-mono">
        <span><bdi>© {new Date().getFullYear()} {NAME}</bdi></span>
        <ul>
          <li><Link href={`${BASE}/privacy`}>{t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" })}</Link></li>
          <li><Link href={`${BASE}/terms`}>{t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" })}</Link></li>
        </ul>
        <span>{t(KIT.label)}</span>
      </div>
    </footer>
  );
}
