"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { ADDRESS, BASE, EMAIL, NAME, PHONE } from "./data";

function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path d="M2 24 L11 10 L16 18 L20 13 L30 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M9 24c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Logo({ className = "hd-logo" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <Link href={BASE} className={className} aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <Mark />
      <span>Halden</span>
    </Link>
  );
}

const PLAN = { en: "Plan a stay", fr: "Préparer un séjour", ar: "خطّط لإقامتك", da: "وجّد الإقامة ديالك" };
const NAV_COPY = [
  ["#day", { en: "A day here", fr: "Une journée ici", ar: "يوم هنا", da: "نهار هنا" }],
  ["#cabins", { en: "Cabins", fr: "Cabanes", ar: "الأكواخ", da: "الكوخات" }],
  ["#seasons", { en: "Seasons", fr: "Saisons", ar: "الفصول", da: "الفصول" }],
  ["#rates", { en: "Rates", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }],
  ["/contact", { en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" }],
] as const;

export function Header() {
  const { t } = useI18n();
  const nav = NAV_COPY.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  // the bar is clear over the hero and turns to frosted paper once the page has moved
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="hd-top" data-solid={solid || undefined}>
      <Logo />
      <NavLinks links={nav} className="hd-nav" />
      <Link href={`${BASE}#stay`} className="hd-btn hd-btn-sm hd-top-cta">{t(PLAN)}</Link>
      <MobileMenu links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav, { href: `${BASE}#stay`, label: t(PLAN) }]} cta={<Link className="hd-btn" href={`${BASE}#stay`}>{t(PLAN)}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <>
      <aside className="hd-signoff" aria-label={t({ en: "Before you go", fr: "Avant de partir", ar: "قبل أن تغادر", da: "قبل ما تمشي" })}>
        <div className="hd-wrap hd-signoff-in">
          <p className="hd-signoff-line">{t({
            en: <>The lift runs on the hour. <em>We will keep the stove lit.</em></>,
            fr: <>Le téléphérique part à chaque heure. <em>Nous garderons le poêle allumé.</em></>,
            ar: <>المصعد ينطلق كل ساعة. <em>وسنُبقي الموقد مشتعلًا.</em></>,
            da: <>التيليفيريك كيخرج كل ساعة. <em>وحنا غادي نخليو الفرناتشي شاعلة.</em></>,
          })}</p>
          <div className="hd-signoff-side">
            <Link className="hd-btn hd-btn-light" href={`${BASE}#stay`}>{t(PLAN)}</Link>
            <p className="hd-mono"><bdi dir="ltr">61°50′ N · 8°34′ E · 2,140 m</bdi></p>
          </div>
        </div>
      </aside>
      <SiteFooter
        brand={<span className="hd-logo hd-logo-foot"><Mark size={24} /><span>Halden</span></span>}
        tagline={t({
          en: "Twelve timber cabins at 2,140 metres, a sauna on the lake and no cars beyond the valley gate. Open all year.",
          fr: "Douze cabanes en bois à 2 140 mètres, un sauna sur le lac et aucune voiture au-delà de la porte de la vallée. Ouvert toute l’année.",
          ar: "اثنا عشر كوخًا خشبيًا على ارتفاع 2,140 مترًا، وساونا على البحيرة، ولا سيارات بعد بوابة الوادي. مفتوح طوال السنة.",
          da: "طناشن كوخ ديال الخشب فوق 2,140 متر، صونا فوق البحيرة، وحتى طوموبيل من بعد باب الوادي. محلول العام كامل.",
        })}
        contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+4761550142" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
        columns={[
          { title: t({ en: "Stay", fr: "Séjourner", ar: "الإقامة", da: "الإقامة" }), links: [
            { href: `${BASE}#cabins`, label: t({ en: "Cabins", fr: "Cabanes", ar: "الأكواخ", da: "الكوخات" }) },
            { href: `${BASE}#rates`, label: t({ en: "Rates", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }) },
            { href: `${BASE}#stay`, label: t(PLAN) },
          ] },
          { title: t({ en: "The place", fr: "Le lieu", ar: "المكان", da: "البلاصة" }), links: [
            { href: `${BASE}#place`, label: t({ en: "The place", fr: "Le lieu", ar: "المكان", da: "البلاصة" }) },
            { href: `${BASE}#day`, label: t({ en: "A day at Halden", fr: "Une journée à Halden", ar: "يوم في Halden", da: "نهار ف Halden" }) },
            { href: `${BASE}#seasons`, label: t({ en: "Seasons", fr: "Saisons", ar: "الفصول", da: "الفصول" }) },
          ] },
          { title: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }), links: [
            { href: `${BASE}/contact`, label: t({ en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" }) },
            { href: `${BASE}/contact#lift`, label: t({ en: "Lift times", fr: "Horaires du téléphérique", ar: "مواعيد المصعد", da: "أوقات التيليفيريك" }) },
            { href: `${BASE}/contact#faq`, label: t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" }) },
          ] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
        note={NAME}
      />
    </>
  );
}
