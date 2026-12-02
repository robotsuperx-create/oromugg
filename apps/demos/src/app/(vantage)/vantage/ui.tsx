"use client";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { ADDRESS, ADDRESS_EU, BASE, EMAIL, NAME, PHONE } from "./data";

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="vt-logo" dir="ltr" aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <ellipse cx="16" cy="16" rx="14.5" ry="5" fill="none" stroke="var(--cyan)" strokeWidth="1.8" transform="rotate(-28 16 16)" />
        <circle cx="27.5" cy="9.5" r="2.4" fill="var(--cyan)" />
      </svg>
      <span>Vantage<b>Orbital</b></span>
    </Link>
  );
}

export const REQUEST = { en: "Request imagery", fr: "Demander des images", ar: "اطلب صورًا", da: "طلب التصاور" };
const NAV_COPY = [
  ["#imagery", { en: "Imagery", fr: "Imagerie", ar: "الصور", da: "التصاور" }],
  ["#tasking", { en: "Tasking", fr: "Programmation", ar: "التكليف", da: "البرمجة" }],
  ["#passes", { en: "Next pass", fr: "Prochain passage", ar: "المرور التالي", da: "الدوزة الجاية" }],
  ["#api", { en: "API", fr: "API", ar: "API", da: "API" }],
  ["#pricing", { en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }],
  ["/contact", { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }],
] as const;

export function Header() {
  const { t } = useI18n();
  const nav = NAV_COPY.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  return (
    <header className="vt-top">
      <Logo />
      <NavLinks links={nav} className="vt-nav" />
      <Link href={`${BASE}#request`} className="vt-btn vt-btn-sm vt-top-cta">{t(REQUEST)}</Link>
      <MobileMenu links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav]} cta={<Link className="vt-btn" href={`${BASE}#request`}>{t(REQUEST)}</Link>} />
    </header>
  );
}

const STATUS: [Tx, Tx][] = [
  [{ en: "Constellation", fr: "Constellation", ar: "الكوكبة", da: "الساتلات" }, { en: "48 of 48 in service", fr: "48 sur 48 en service", ar: "48 من 48 في الخدمة", da: "48 من 48 خدامين" }],
  [{ en: "Ground stations", fr: "Stations au sol", ar: "المحطات الأرضية", da: "المحطات الأرضية" }, { en: "11 of 11 in contact", fr: "11 sur 11 en contact", ar: "11 من 11 على اتصال", da: "11 من 11 متاصلين" }],
  [{ en: "Archive", fr: "Archive", ar: "الأرشيف", da: "الأرشيف" }, { en: "Every frame since 2021", fr: "Toutes les images depuis 2021", ar: "كل إطار منذ 2021", da: "كل تصويرة من 2021" }],
  [{ en: "Planners", fr: "Planificateurs", ar: "المخطّطون", da: "الپلانيفيكاتورات" }, { en: "On duty 24 / 7", fr: "De permanence 24 h/24, 7 j/7", ar: "في الخدمة على مدار الساعة", da: "خدامين 24 / 7" }],
];

export function Footer() {
  const { t } = useI18n();
  return (
    <>
      <div className="vt-status" data-no-motion>
        <ul className="vt-mono">
          {STATUS.map(([k, v]) => <li key={k.en}><span className="vt-status-dot" aria-hidden="true" /><span>{t(k)}</span><b>{t(v)}</b></li>)}
        </ul>
      </div>
      <SiteFooter
        brand={<span className="vt-logo" dir="ltr">Vantage<b>Orbital</b></span>}
        tagline={t({
          en: "Forty-eight imaging satellites, any point on Earth every ninety minutes, delivered as analysis-ready pixels.",
          fr: "Quarante-huit satellites d’imagerie, n’importe quel point du globe toutes les quatre-vingt-dix minutes, livré en pixels prêts à l’analyse.",
          ar: "ثمانية وأربعون قمرًا صناعيًا للتصوير، أي نقطة على الأرض كل تسعين دقيقة، تُسلَّم بكسلات جاهزة للتحليل.",
          da: "تمنية وربعين ساتل ديال التصوير، أي بلاصة ف الأرض كل تسعين دقيقة، كتوصل پيكسلات واجدة للتحليل.",
        })}
        contact={<><bdi>{ADDRESS}</bdi><br /><bdi>{ADDRESS_EU}</bdi><br /><a href="tel:+13035550144" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
        columns={[
          { title: t({ en: "Imagery", fr: "Imagerie", ar: "الصور", da: "التصاور" }), links: [
            { href: `${BASE}#change`, label: t({ en: "Change detection", fr: "Détection des changements", ar: "رصد التغييرات", da: "كشف التغييرات" }) },
            { href: `${BASE}#imagery`, label: t({ en: "Band viewer", fr: "Visionneuse de bandes", ar: "عارض النطاقات", da: "عارض البوندات" }) },
            { href: `${BASE}#passes`, label: t({ en: "Next pass over you", fr: "Prochain passage au-dessus de vous", ar: "المرور التالي فوقك", da: "الدوزة الجاية فوقك" }) },
            { href: `${BASE}#products`, label: t({ en: "Products", fr: "Produits", ar: "المنتجات", da: "المنتوجات" }) },
          ] },
          { title: t({ en: "Build", fr: "Développer", ar: "البناء", da: "البناء" }), links: [
            { href: `${BASE}#tasking`, label: t({ en: "How tasking works", fr: "Comment fonctionne la programmation", ar: "كيف يعمل التكليف", da: "كيفاش خدامة البرمجة" }) },
            { href: `${BASE}#api`, label: t({ en: "API and formats", fr: "API et formats", ar: "API والصيغ", da: "API والفورمات" }) },
            { href: `${BASE}#pricing`, label: t({ en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }) },
            { href: `${BASE}#constellation`, label: t({ en: "The constellation", fr: "La constellation", ar: "الكوكبة", da: "الساتلات" }) },
          ] },
          { title: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }), links: [
            { href: `${BASE}#request`, label: t(REQUEST) },
            { href: `${BASE}/contact`, label: t({ en: "Talk to a planner", fr: "Parler à un planificateur", ar: "تحدّث إلى مخطّط", da: "هضر مع پلانيفيكاتور" }) },
            { href: `${BASE}/contact#faq`, label: t({ en: "Questions buyers ask", fr: "Questions des acheteurs", ar: "أسئلة المشترين", da: "الأسئلة ديال الكليان" }) },
          ] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
        note={NAME}
      />
    </>
  );
}
