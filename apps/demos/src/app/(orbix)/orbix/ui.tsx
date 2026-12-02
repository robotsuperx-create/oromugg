"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { KIT } from "@/kit/i18n/core";
import { Mark } from "./Art";
import { ADDRESS, BASE, COPY, EMAIL, NAME, PHONE, modelById, totals } from "./data";
import { useBag, usePhone } from "./store";

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="ox-logo" aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <Mark />
      <span>orbix</span>
    </Link>
  );
}

/** The bag button with its live count. */
function BagLink() {
  const { t } = useI18n();
  const { lines } = useBag();
  const n = totals(lines).count;
  return (
    <Link href={`${BASE}/bag`} className="ox-baglink" data-magnetic aria-label={`${t(COPY.bag)}, ${n}`}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Zm3.5 0V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
      <span className="ox-bagcount" data-n={n} dir="ltr">{n}</span>
    </Link>
  );
}

/** Which phone the site is talking about. Opens the finder. */
export function PhoneChip({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const { phone } = usePhone();
  const m = modelById(phone);
  return (
    <Link href={`${BASE}#fit`} className={`ox-phonechip ${className}`}>
      <span className="ox-phonechip-dot" data-on={m ? "" : undefined} aria-hidden="true" />
      {m ? <><span className="ox-sr">{t(COPY.yourPhone)}: </span><bdi>{m.name}</bdi></> : t(COPY.pickPhone)}
    </Link>
  );
}

const NAV = [
  ["/shop", COPY.shop],
  ["#fit", COPY.fit],
  ["#bundle", COPY.bundle],
  ["/contact", COPY.help],
] as const;

/** A floating capsule: reads on the cobalt hero and on the light inner pages alike. */
export function Header() {
  const { t } = useI18n();
  const nav = NAV.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  const [lifted, setLifted] = useState(false);
  useEffect(() => {
    const on = () => setLifted(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="ox-top" data-lifted={lifted || undefined}>
      <a className="ox-skip" href="#main">{t(KIT.skip)}</a>
      <div className="ox-top-in">
        <Logo />
        <NavLinks links={nav} className="ox-nav" />
        <div className="ox-top-end">
          <PhoneChip className="ox-top-phone" />
          <BagLink />
          <MobileMenu links={[{ href: BASE, label: t(COPY.home) }, ...nav, { href: `${BASE}/bag`, label: t(COPY.bag) }]} cta={<PhoneChip />} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span className="ox-logo ox-logo-foot"><Mark /><span>orbix</span></span>}
      tagline={t({
        en: "Cases, chargers, sound, mounts, lenses and cables that find each other by magnet. Designed in Rotterdam, cut for one phone at a time.",
        fr: "Coques, chargeurs, son, supports, objectifs et câbles qui se trouvent par aimant. Dessinés à Rotterdam, taillés pour un téléphone à la fois.",
        ar: "أغطية وشواحن وصوت وحوامل وعدسات وكوابل يجد بعضها بعضًا بالمغناطيس. صُممت في روتردام، وتُفصَّل لهاتف واحد في كل مرة.",
        da: "كوكات، شارجورات، صوت، حوامل، عدسات وكابلات كيلقاو بعضياتهم بالمغناطيس. مصمّمين ف روتردام، ومفصّلين لتيليفون واحد فكل مرة.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+31105550182" dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t(COPY.shop), links: [
          { href: `${BASE}/shop`, label: t({ en: "Everything", fr: "Tout voir", ar: "كل المنتجات", da: "كلشي" }) },
          { href: `${BASE}/shop/halo-case`, label: t({ en: "Halo cases", fr: "Coques Halo", ar: "أغطية Halo", da: "كوكات Halo" }) },
          { href: `${BASE}/shop/puck-charger`, label: t({ en: "Chargers and power", fr: "Recharge et batteries", ar: "الشحن والطاقة", da: "الشارج والباتري" }) },
          { href: `${BASE}/shop/pebble-earbuds`, label: "Pebble" },
        ] },
        { title: t({ en: "Your phone", fr: "Votre téléphone", ar: "هاتفك", da: "التيليفون ديالك" }), links: [
          { href: `${BASE}#fit`, label: t(COPY.fit) },
          { href: `${BASE}#bundle`, label: t({ en: "Build a bundle", fr: "Composer un lot", ar: "كوّن حزمة", da: "دير باك" }) },
          { href: `${BASE}/shop/ring`, label: t({ en: "No magnets? The Ring", fr: "Pas d’aimants ? Le Ring", ar: "بلا مغناطيس؟ Ring", da: "ما فيهش المغناطيس؟ Ring" }) },
        ] },
        { title: t(COPY.help), links: [
          { href: `${BASE}/contact`, label: t({ en: "Contact and warranty", fr: "Contact et garantie", ar: "التواصل والضمان", da: "التواصل والضمانة" }) },
          { href: `${BASE}/contact#faq`, label: t({ en: "Shipping and returns", fr: "Livraison et retours", ar: "الشحن والإرجاع", da: "التوصيل والرجوع" }) },
          { href: `${BASE}/bag`, label: t(COPY.bag) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note={NAME}
    />
  );
}
