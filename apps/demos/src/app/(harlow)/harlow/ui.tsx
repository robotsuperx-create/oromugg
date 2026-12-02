"use client";
import { useEffect, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import { L } from "./copy";
import { ADDRESS, AREAS, BASE, EMAIL, PHONE, PHOTOS, iso, type Lawyer, type Matter, type PhotoKey } from "./data";

export function useMatters() { return useDemoStore<Matter[]>("hp-matters", []); }

export function useNow() {
  const [now, setNow] = useState<{ today: string; ms: number } | null>(null);
  useEffect(() => {
    const tick = () => setNow({ today: iso(new Date()), ms: Date.now() });
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const NAV = [
  [`${BASE}/practice`, L.practice],
  [`${BASE}/attorneys`, L.attorneys],
  [`${BASE}/fees`, L.fees],
  [`${BASE}/insights`, L.insights],
  [`${BASE}/contact`, L.contact],
] as const;

export function Header() {
  const { t } = useI18n();
  const [matters] = useMatters();
  const open = matters.filter((m) => m.status === "open").length;
  const nav = NAV.map(([href, label]) => ({ href, label: t(label) }));
  return (
    <header className="hp-top">
      <Link className="hp-logo" href={BASE} dir="ltr"><span>Harlow</span> &amp; <span>Price</span></Link>
      <NavLinks links={nav} className="hp-nav" />
      {open > 0 && <Link className="hp-mine" href={`${BASE}/matters`}>{t(L.requests)} <b>{open}</b></Link>}
      <Link className="hp-btn hp-btn-sm hp-top-cta" href={`${BASE}/start`}>{t(L.start)}</Link>
      <MobileMenu links={[{ href: BASE, label: t(L.home) }, ...nav, { href: `${BASE}/matters`, label: t(L.requests) }]} cta={<Link className="hp-btn" href={`${BASE}/start`}>{t(L.start)}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span dir="ltr">Harlow <span style={{ color: "#c9a96a" }}>&amp;</span> Price</span>}
      tagline={t({
        en: "A small Boston law firm for employment, property, family and small-business matters. Fixed fees, published. A reply within one working day.",
        fr: "Un petit cabinet de Boston pour le droit du travail, l’immobilier, la famille et les petites entreprises. Des forfaits publiés. Une réponse sous un jour ouvré.",
        ar: "مكتب محاماة صغير في بوسطن لقضايا العمل والعقارات والأسرة والشركات الصغيرة. أتعاب ثابتة ومنشورة. وردّ خلال يوم عمل واحد.",
        da: "مكتب محاماة صغير ف بوسطن لقضايا الشغل، العقار، العائلة والمقاولات الصغيرة. أتعاب ثابتة ومنشورة. وجواب ف ظرف نهار ديال الخدمة.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href="tel:+16175550136" dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a><br />{t({ en: "Monday to Friday, 8:30 am to 6 pm", fr: "Du lundi au vendredi, de 8:30 à 18:00", ar: "من الاثنين إلى الجمعة، من 8:30 صباحًا إلى 6 مساءً", da: "من الثنين حتى للجمعة، من 8:30 الصباح حتى ل 6 العشية" })}</>}
      columns={[
        { title: t(L.practice), links: AREAS.map((a) => ({ href: `${BASE}/practice/${a.slug}`, label: t(a.name) })) },
        { title: t({ en: "The firm", fr: "Le cabinet", ar: "المكتب", da: "المكتب" }), links: [
          { href: `${BASE}/attorneys`, label: t(L.attorneys) },
          { href: `${BASE}/fees`, label: t({ en: "Schedule of fees", fr: "Barème des honoraires", ar: "جدول الأتعاب", da: "جدول الأتعاب" }) },
          { href: `${BASE}/insights`, label: t({ en: "Guides", fr: "Guides", ar: "الأدلة", da: "الأدلة" }) },
          { href: `${BASE}/contact`, label: t({ en: "Office and contact", fr: "Bureau et contact", ar: "المكتب والتواصل", da: "المكتب والتواصل" }) },
        ] },
        { title: t({ en: "Clients", fr: "Clients", ar: "الموكّلون", da: "الكليان" }), links: [
          { href: `${BASE}/#triage`, label: t(L.needLawyer) },
          { href: `${BASE}/start`, label: t(L.start) },
          { href: `${BASE}/matters`, label: t(L.requests) },
          { href: `${BASE}/#process`, label: t({ en: "How a matter runs", fr: "Le déroulé d’un dossier", ar: "كيف تسير القضية", da: "كيفاش كيمشي الملف" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms & disclaimer", fr: "Conditions et avertissement", ar: "الشروط وإخلاء المسؤولية", da: "الشروط وإخلاء المسؤولية" }) }]}
      note={t({
        en: "Harlow & Price LLP · Attorney advertising · Prior results do not guarantee a similar outcome",
        fr: "Harlow & Price LLP · Publicité d’avocats · Les résultats passés ne garantissent pas un résultat similaire",
        ar: "Harlow & Price LLP · إعلان صادر عن محامين · النتائج السابقة لا تضمن نتيجة مماثلة",
        da: "Harlow & Price LLP · إشهار ديال المحامين · النتائج اللي فاتت ما كتضمنش نتيجة بحالها",
      })}
    />
  );
}

/** Small signet for bylines and side panels: the lawyer's photograph once it exists, otherwise the initials. */
export function Monogram({ l, size = 64 }: { l: Lawyer; size?: number }) {
  return (
    <span className="hp-mono" style={{ width: size, height: size, fontSize: size * 0.34 }} aria-hidden="true">
      {PHOTOS[l.id as PhotoKey] ? <img src={`/img/harlow/${l.id}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" /> : l.initials}
    </span>
  );
}
