"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { KIT } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { ADDRESS, BAG_KEY, BASE, EMAIL, NAME, PHONE, type BagItem } from "./data";

/** The wordmark: the name in the display italic, with the plate line under the "step". */
export function Logo({ className = "ns-logo" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Link href={BASE} className={className} aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <span dir="ltr">Nova<span className="ns-logo-step">step</span></span>
    </Link>
  );
}

export const NAV = [
  ["#line", { en: "The line", fr: "La gamme", ar: "التشكيلة", da: "التشكيلة" }],
  ["#anatomy", { en: "Inside the Halo", fr: "Dans la Halo", ar: "داخل Halo", da: "داخل Halo" }],
  ["/customize", { en: "Studio", fr: "Studio", ar: "الاستوديو", da: "الستوديو" }],
  ["/fit", { en: "Size finder", fr: "Trouver sa taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" }],
  ["/help", { en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }],
] as const;

export const BAG = { en: "Bag", fr: "Panier", ar: "الحقيبة", da: "الصاك" };

function BagLink({ className }: { className: string }) {
  const { t, num } = useI18n();
  const [bag] = useDemoStore<BagItem[]>(BAG_KEY, []);
  const n = bag.reduce((s, x) => s + x.qty, 0);
  return (
    <Link href={`${BASE}/bag`} className={className} aria-label={`${t(BAG)}, ${num(n)}`}>
      <span>{t(BAG)}</span>
      <b dir="ltr">{num(n)}</b>
    </Link>
  );
}

/** Clear over the hero, solid chalk once the page moves. */
export function Header() {
  const { t } = useI18n();
  const nav = NAV.map(([p, label]) => ({ href: p.startsWith("#") ? `${BASE}${p}` : `${BASE}${p}`, label: t(label) }));
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="ns-top" data-solid={solid || undefined}>
      <a className="ns-skip" href="#main">{t(KIT.skip)}</a>
      <Logo />
      <NavLinks links={nav} className="ns-nav" />
      <BagLink className="ns-bag" />
      <MobileMenu
        links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav, { href: `${BASE}/bag`, label: t(BAG) }]}
        cta={<Link className="ns-btn" href={`${BASE}/customize`}>{t({ en: "Build your pair", fr: "Créer votre paire", ar: "صمّم زوجك", da: "صاوب الجوج ديالك" })}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span className="ns-logo" dir="ltr">Nova<span className="ns-logo-step">step</span></span>}
      tagline={t({
        en: "Three shoes, made in one hall in Rotterdam: a road runner, a court classic and a basketball shoe for after dark.",
        fr: "Trois chaussures, fabriquées dans un seul hall à Rotterdam : une chaussure de route, un classique de court et une chaussure de basket pour la nuit.",
        ar: "ثلاثة أحذية تُصنع في قاعة واحدة في روتردام: حذاء للجري على الطريق، وكلاسيكي للملاعب، وحذاء كرة سلة لما بعد الغروب.",
        da: "تلاتة د السبرديلات، مصنوعين ف هال واحد ف روتردام: وحدة للجري فالطريق، كلاسيك ديال التيران، ووحدة ديال الباسكيط لليل.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+31105550174" dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t({ en: "Shoes", fr: "Chaussures", ar: "الأحذية", da: "السبرديلات" }), links: [
          { href: `${BASE}#line`, label: t({ en: "Halo, Origin 77 and Pulse", fr: "Halo, Origin 77 et Pulse", ar: "Halo وOrigin 77 وPulse", da: "Halo، Origin 77 وPulse" }) },
          { href: `${BASE}#anatomy`, label: t({ en: "Inside the Halo", fr: "Dans la Halo", ar: "داخل Halo", da: "داخل Halo" }) },
          { href: `${BASE}#craft`, label: t({ en: "How the Origin 77 is made", fr: "Comment est faite l’Origin 77", ar: "كيف يُصنع Origin 77", da: "كيفاش كتصاوب Origin 77" }) },
        ] },
        { title: t({ en: "Make it yours", fr: "À votre mesure", ar: "اجعله لك", da: "ردّها ديالك" }), links: [
          { href: `${BASE}/customize`, label: t({ en: "The studio", fr: "Le studio", ar: "الاستوديو", da: "الستوديو" }) },
          { href: `${BASE}/fit`, label: t({ en: "Size finder", fr: "Trouver sa taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" }) },
          { href: `${BASE}/bag`, label: t(BAG) },
        ] },
        { title: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }), links: [
          { href: `${BASE}/help`, label: t({ en: "Returns and repairs", fr: "Retours et réparations", ar: "الإرجاع والإصلاح", da: "الترجيع والإصلاح" }) },
          { href: `${BASE}/help#write`, label: t({ en: "Write to us", fr: "Nous écrire", ar: "راسلنا", da: "كتب لينا" }) },
          { href: `${BASE}/fit#measure`, label: t({ en: "Measure your foot", fr: "Mesurer votre pied", ar: "قِس قدمك", da: "قيس رجلك" }) },
        ] },
      ]}
      legal={[
        { href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) },
        { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) },
      ]}
      note={NAME}
    />
  );
}
