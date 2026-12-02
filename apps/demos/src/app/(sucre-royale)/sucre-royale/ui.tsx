"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { KIT } from "@/kit/i18n/core";
import { useToast } from "@/kit/Toast";
import { ADDRESS, BASE, COPY, EMAIL, NAME, OPEN, PHONE, PHONE_HREF, piece, type PieceCode } from "./data";
import { useBag } from "./store";

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="sr-logo" aria-label={t({ en: `${NAME}, home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <svg viewBox="0 0 40 28" width="34" height="24" aria-hidden="true">
        <path d="M4 12c0-5 7-8 16-8s16 3 16 8z" fill="currentColor" />
        <rect x="5" y="13.2" width="30" height="2.6" rx="1.3" fill="var(--leaf)" />
        <path d="M4 17h32c0 5-7 7-16 7S4 22 4 17z" fill="currentColor" />
      </svg>
      <span lang="fr">Sucré Royale</span>
    </Link>
  );
}

function BagLink() {
  const { t } = useI18n();
  const { count } = useBag();
  return (
    <Link href={`${BASE}/bag`} className="sr-baglink" aria-label={t({ en: `Bag, ${count} items`, fr: `Panier, ${count} articles`, ar: `السلة، ${count} قطع`, da: `القفة، ${count} حوايج` })}>
      {t(COPY.bag)}<span className="sr-bagcount" data-on={count > 0 || undefined}>{count}</span>
    </Link>
  );
}

/** Clear over the hero, the colour of the gallery wall once the page has moved. */
export function Header() {
  const { t } = useI18n();
  const nav = [
    { href: `${BASE}/collection`, label: t(COPY.collection) },
    { href: `${BASE}/box`, label: t(COPY.box) },
    { href: `${BASE}/cakes`, label: t(COPY.cakes) },
    { href: `${BASE}/visit`, label: t(COPY.salon) },
  ];
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="sr-top" data-solid={solid || undefined}>
      <a className="sr-skip" href="#main">{t(KIT.skip)}</a>
      <Logo />
      <NavLinks links={nav} className="sr-nav" />
      <BagLink />
      <MobileMenu links={[{ href: BASE, label: t(COPY.home) }, ...nav, { href: `${BASE}/bag`, label: t(COPY.bag) }]} cta={<Link className="sr-btn" href={`${BASE}/box`}>{t(COPY.box)}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span className="sr-foot-logo" lang="fr">Sucré Royale</span>}
      tagline={t({
        en: "Haute pâtisserie, made upstairs every morning and shown downstairs like sculpture. Please do touch.",
        fr: "Haute pâtisserie, faite à l’étage chaque matin et montrée en bas comme de la sculpture. Touchez, je vous prie.",
        ar: "حلويات راقية تُصنع في الطابق العلوي كل صباح، وتُعرض في الأسفل كأنها منحوتات. المسها من فضلك.",
        da: "حلويات راقية كتصاوب الفوق كل صباح، وكتعرض لتحت بحال المنحوتات. قيسها عافاك.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href={PHONE_HREF} dir="ltr">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></>}
      columns={[
        { title: t({ en: "Order", fr: "Commander", ar: "اطلب", da: "طلب" }), links: [
          { href: `${BASE}/box`, label: t(COPY.box) },
          { href: `${BASE}/cakes`, label: t(COPY.cakes) },
          { href: `${BASE}/bag`, label: t({ en: "Your bag", fr: "Votre panier", ar: "سلتك", da: "القفة ديالك" }) },
        ] },
        { title: t({ en: "The rooms", fr: "Les salles", ar: "القاعات", da: "القاعات" }), links: [
          { href: `${BASE}/collection`, label: t(COPY.collection) },
          { href: `${BASE}#void`, label: t({ en: "The macarons", fr: "Les macarons", ar: "الماكرون", da: "الماكرون" }) },
          { href: `${BASE}#atelier`, label: t({ en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولييه" }) },
        ] },
        { title: t(COPY.salon), links: [
          { href: `${BASE}/visit`, label: t({ en: "Hours and address", fr: "Horaires et adresse", ar: "المواعيد والعنوان", da: "الأوقات والعنوان" }) },
          { href: `${BASE}/visit#table`, label: t({ en: "Reserve a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طبلة" }) },
          { href: `${BASE}/visit#faq`, label: t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note={NAME}
    />
  );
}

/** Adds one piece to the bag and says so. */
export function Acquire({ code, label, className = "sr-acquire" }: { code: PieceCode; label?: string; className?: string }) {
  const { t, money } = useI18n();
  const { add } = useBag();
  const { show, node } = useToast();
  const p = piece(code);
  return (
    <>
      <button type="button" className={className} onClick={() => { add({ kind: "piece", code, qty: 1 }); show(t({ en: `${p.title} added to your bag`, fr: `${p.title} ajouté au panier`, ar: `أُضيفت ${p.title} إلى سلتك`, da: `${p.title} تزادت للقفة` })); }}>
        <span>{label ?? t({ en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى السلة", da: "زيد للقفة" })}</span><span className="sr-acquire-price">{money(p.price, "EUR")}</span>
      </button>
      {node}
    </>
  );
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** Whether the salon is open at this minute, Paris time. Renders nothing until the browser has answered. */
export function OpenNow() {
  const { t } = useI18n();
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const get = (k: string) => parts.find((p) => p.type === k)?.value ?? "";
      const day = DAYS.indexOf(get("weekday"));
      const h = (Number(get("hour")) % 24) + Number(get("minute")) / 60;
      setOn(OPEN.days.includes(day) && h >= OPEN.opens && h < OPEN.closes);
    };
    read();
    const id = setInterval(read, 60_000);
    return () => clearInterval(id);
  }, []);
  if (on === null) return null;
  return <p className="sr-open" data-on={on || undefined}>{on
    ? t({ en: "Open now, until 19:30", fr: "Ouvert, jusqu’à 19 h 30", ar: "مفتوح الآن حتى 19:30", da: "محلول دابا حتى ل 19:30" })
    : t({ en: "Closed now. Opens at 8:30, Tuesday to Sunday", fr: "Fermé. Ouverture à 8 h 30, du mardi au dimanche", ar: "مغلق الآن. يفتح في 8:30 من الثلاثاء إلى الأحد", da: "مسدود دابا. كيتحل مع 8:30 من الثلاثاء حتى للحد" })}</p>;
}
