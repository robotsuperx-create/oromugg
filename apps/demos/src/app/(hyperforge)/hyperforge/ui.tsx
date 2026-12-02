"use client";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { ADDRESS, BASE, EMAIL, NAME, PHONE } from "./data";
import { useCart } from "./store";

/** The mark: an ingot cut on the diagonal, one half cold, one half hot. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="hf-mark">
      <path d="M9 3h14l6 6v14l-6 6H9l-6-6V9z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 3h14l6 6L3 23V9z" fill="var(--frost)" opacity=".9" />
      <path d="M29 9v14l-6 6H9l-6-6z" fill="var(--melt)" opacity=".9" />
    </svg>
  );
}

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="hf-logo" dir="ltr" aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <Mark />
      <span>Hyperforge</span>
    </Link>
  );
}

export const NAV: [string, Tx][] = [
  ["/gear", { en: "Gear", fr: "Matériel", ar: "العتاد", da: "العتاد" }],
  ["/builder", { en: "PC builder", fr: "Configurateur PC", ar: "مُجمِّع الحاسوب", da: "ركّب البيسي" }],
  ["#craft", { en: "How it’s made", fr: "Fabrication", ar: "كيف يُصنع", da: "كيفاش كيتصنع" }],
  ["/support", { en: "Support", fr: "Assistance", ar: "الدعم", da: "المساعدة" }],
];

export function CartLink() {
  const { t, num } = useI18n();
  const { count } = useCart();
  const label = t({ en: "Cart", fr: "Panier", ar: "السلة", da: "الپانيي" });
  return (
    <Link href={`${BASE}/cart`} className="hf-cartlink" aria-label={`${label}, ${t({ en: `${count} items`, fr: `${count} articles`, ar: `${count} عناصر`, da: `${count} ديال الحوايج` })}`}>
      <span>{label}</span>
      <b data-on={count > 0 || undefined}>{num(count)}</b>
    </Link>
  );
}

export function Header() {
  const { t } = useI18n();
  const nav = NAV.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  return (
    <header className="hf-top">
      <Logo />
      <NavLinks links={nav} className="hf-nav" />
      <CartLink />
      <MobileMenu
        links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav, { href: `${BASE}/cart`, label: t({ en: "Cart", fr: "Panier", ar: "السلة", da: "الپانيي" }) }]}
        cta={<Link className="hf-btn hf-btn-hot" href={`${BASE}/builder`}>{t({ en: "Build a PC", fr: "Configurer un PC", ar: "جمّع حاسوبك", da: "ركّب البيسي ديالك" })}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span className="hf-logo" dir="ltr"><Mark /><span>Hyperforge</span></span>}
      tagline={t({
        en: "Gaming gear machined, tested and built by hand at one bench in Portland. Every PC ships with the name of the person who built it.",
        fr: "Du matériel de jeu usiné, testé et monté à la main sur un seul établi à Portland. Chaque PC part avec le nom de la personne qui l’a monté.",
        ar: "عتاد ألعاب يُخرط ويُختبر ويُجمَّع يدويًا على طاولة واحدة في بورتلاند. كل حاسوب يُشحن باسم من جمّعه.",
        da: "عتاد ديال اللعب مخروط، مجرّب ومركّب باليد فطابلة وحدة ف پورتلاند. كل بيسي كيمشي معاه السمية ديال اللي ركّبو.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+15035550187" dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t({ en: "Gear", fr: "Matériel", ar: "العتاد", da: "العتاد" }), links: [
          { href: `${BASE}/gear/anvil-75`, label: "Anvil 75" },
          { href: `${BASE}/gear/shard`, label: "Shard" },
          { href: `${BASE}/gear/halo`, label: "Halo" },
          { href: `${BASE}/gear/pulse`, label: "Pulse" },
          { href: `${BASE}/gear`, label: t({ en: "Everything", fr: "Tout le matériel", ar: "كل العتاد", da: "كلشي" }) },
        ] },
        { title: t({ en: "PCs", fr: "PC", ar: "الحواسيب", da: "البيسيات" }), links: [
          { href: `${BASE}/builder`, label: t({ en: "PC builder", fr: "Configurateur PC", ar: "مُجمِّع الحاسوب", da: "ركّب البيسي" }) },
          { href: `${BASE}/gear/monolith`, label: "Monolith" },
          { href: `${BASE}#craft`, label: t({ en: "How it’s made", fr: "Fabrication", ar: "كيف يُصنع", da: "كيفاش كيتصنع" }) },
        ] },
        { title: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }), links: [
          { href: `${BASE}/support`, label: t({ en: "Contact the bench", fr: "Écrire à l’atelier", ar: "راسل الورشة", da: "كتب للورشة" }) },
          { href: `${BASE}/support#faq`, label: t({ en: "Shipping and returns", fr: "Livraison et retours", ar: "الشحن والإرجاع", da: "التوصيل والرجوع" }) },
          { href: `${BASE}/cart`, label: t({ en: "Cart and orders", fr: "Panier et commandes", ar: "السلة والطلبات", da: "الپانيي والكوموندات" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note={NAME}
    />
  );
}
