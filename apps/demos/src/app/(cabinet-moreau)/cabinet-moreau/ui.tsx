"use client";
import { useEffect, useMemo, useState } from "react";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import { ADDRESS, BASE, EMAIL, HOURS, OFFERS, PHONE, PHONE_HREF, SAMPLE, fx, initials, iso, type Devis, type Dossier, type Rdv } from "./data";

/** La date du jour, connue seulement après le montage (évite les écarts entre serveur et navigateur). */
export function useToday() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => { setT(iso(new Date())); }, []);
  return t;
}
/** Formats and copy of the page's language, plus the localizing href and the language helpers. */
export function useFx() {
  const i = useI18n();
  const f = useMemo(() => fx(i.lang), [i.lang]);
  return { ...f, href: i.href, arrow: i.rtl ? "←" : "→", back: i.rtl ? "→" : "←" };
}
export const useDossiers = () => useDemoStore<Dossier[]>("cm-dossiers", []);
export const useDevis = () => useDemoStore<Devis[]>("cm-devis", []);
export const useRdvs = () => useDemoStore<Rdv[]>("cm-rdv", []);

export function useSession() {
  const [sid, setSid] = useDemoStore<string | null>("cm-session", null);
  const [list] = useDossiers();
  const dossier = !sid ? null : sid === SAMPLE.id ? SAMPLE : list.find((d) => d.id === sid) ?? null;
  return { dossier, setSession: setSid };
}

/** Télécharge un fichier généré dans le navigateur. */
export function download(name: string, content: string, type = "text/calendar;charset=utf-8") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Header() {
  const { dossier } = useSession();
  const { t } = useFx();
  const nav = [
    { href: `${BASE}/offres`, label: t({ fr: "Offres", en: "Packages", ar: "العروض", da: "العروض" }) },
    { href: `${BASE}/honoraires`, label: t({ fr: "Honoraires", en: "Fees", ar: "الأتعاب", da: "الأتعاب" }) },
    { href: `${BASE}/creation`, label: t({ fr: "Création", en: "Starting up", ar: "التأسيس", da: "التأسيس" }) },
    { href: `${BASE}/cabinet`, label: t({ fr: "Le cabinet", en: "The firm", ar: "المكتب", da: "المكتب" }) },
    { href: `${BASE}/actualites`, label: t({ fr: "Actualités", en: "News", ar: "المستجدات", da: "الجديد" }) },
    { href: `${BASE}/contact`, label: t({ fr: "Contact", en: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) },
  ];
  const space = t({ fr: "Espace client", en: "Client area", ar: "فضاء العميل", da: "الفضاء ديال الكليان" });
  const mySpace = t({ fr: "Mon espace", en: "My area", ar: "فضائي", da: "الفضاء ديالي" });
  const book = t({ fr: "Rendez-vous", en: "Book a meeting", ar: "موعد", da: "موعد" });
  return (
    <header className="cm-top">
      <Link href={BASE} className="cm-logo" dir="ltr">Cabinet <em>Moreau</em></Link>
      <NavLinks links={nav} className="cm-nav" />
      <Link className="cm-space" href={`${BASE}/espace-client`} aria-label={dossier ? t({ fr: `Mon espace client, ${dossier.company}`, en: `My client area, ${dossier.company}`, ar: `فضائي، ${dossier.company}`, da: `الفضاء ديالي، ${dossier.company}` }) : space}>
        <span className="cm-space-av" aria-hidden="true">{dossier ? initials(`${dossier.first} ${dossier.last}`) : <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.3-8 5.2V21h16v-1.8c0-2.9-3.6-5.2-8-5.2Z" fill="currentColor" /></svg>}</span>
        <span className="cm-space-t">{dossier ? mySpace : space}</span>
      </Link>
      <Link className="cm-btn cm-btn-sm cm-top-cta" href={`${BASE}/rendez-vous`}>{book}</Link>
      <MobileMenu
        className="cm-burger"
        links={[
          { href: BASE, label: t({ fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav,
          { href: `${BASE}/calendrier-fiscal`, label: t({ fr: "Calendrier fiscal", en: "Tax calendar", ar: "الرزنامة الضريبية", da: "الأجندة ديال الضرائب" }) },
          { href: `${BASE}/espace-client`, label: dossier ? t({ fr: "Mon espace client", en: "My client area", ar: "فضائي", da: "الفضاء ديالي" }) : space },
        ]}
        cta={<Link className="cm-btn" href={`${BASE}/rendez-vous`}>{t({ fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" })}</Link>}
      />
    </header>
  );
}

export function Footer() {
  const { t } = useFx();
  return (
    <SiteFooter
      brand={<>CABINET <em style={{ color: "#d8bd84", fontStyle: "italic", textTransform: "none" }}>Moreau</em></>}
      tagline={t({
        fr: "Expertise comptable pour les indépendants et les TPE, à Lyon et à distance. Un prix fixe pour l’année, un interlocuteur qui connaît votre dossier.",
        en: "Accounting for freelancers and small businesses, in Lyon and remotely. A fixed price for the year, and one contact who knows your file.",
        ar: "خبرة محاسبية للمستقلين والمقاولات الصغيرة، في ليون وعن بُعد. ثمن ثابت للسنة، ومحاور واحد يعرف ملفك.",
        da: "محاسبة للمستقلين والشركات الصغيرة، فليون ولا عن بعد. ثمن ثابت للعام، وواحد كيعرف الملف ديالك.",
      })}
      contact={<><bdi>{ADDRESS}</bdi><br /><a href={`tel:${PHONE_HREF}`} dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a><br />{t(HOURS)}</>}
      columns={[
        { title: t({ fr: "Offres", en: "Packages", ar: "العروض", da: "العروض" }), links: [...OFFERS.map((o) => ({ href: `${BASE}/offres/${o.slug}`, label: t(o.name) })), { href: `${BASE}/creation`, label: t({ fr: "Création d’entreprise", en: "Starting a business", ar: "تأسيس المقاولة", da: "تأسيس الشركة" }) }] },
        { title: t({ fr: "Outils", en: "Tools", ar: "أدوات", da: "أدوات" }), links: [
          { href: `${BASE}/honoraires`, label: t({ fr: "Simulateur d’honoraires", en: "Fee calculator", ar: "محاكي الأتعاب", da: "حاسبة الأتعاب" }) },
          { href: `${BASE}/calendrier-fiscal`, label: t({ fr: "Calendrier fiscal", en: "Tax calendar", ar: "الرزنامة الضريبية", da: "الأجندة ديال الضرائب" }) },
          { href: `${BASE}/creation#statut`, label: t({ fr: "Quel statut choisir ?", en: "Which legal form?", ar: "أي شكل قانوني تختار؟", da: "أشمن شكل قانوني تختار؟" }) },
          { href: `${BASE}/devenir-client`, label: t({ fr: "Devenir client en ligne", en: "Become a client online", ar: "كن عميلًا عبر الإنترنت", da: "ولي كليان أونلاين" }) },
        ] },
        { title: t({ fr: "Cabinet", en: "The firm", ar: "المكتب", da: "المكتب" }), links: [
          { href: `${BASE}/cabinet`, label: t({ fr: "Le cabinet", en: "About the firm", ar: "عن المكتب", da: "على المكتب" }) },
          { href: `${BASE}/actualites`, label: t({ fr: "Actualités", en: "News", ar: "المستجدات", da: "الجديد" }) },
          { href: `${BASE}/contact`, label: t({ fr: "Contact et accès", en: "Contact and directions", ar: "الاتصال والوصول", da: "التواصل وكيفاش توصل" }) },
          { href: `${BASE}/espace-client`, label: t({ fr: "Espace client", en: "Client area", ar: "فضاء العميل", da: "الفضاء ديال الكليان" }) },
        ] },
      ]}
      legal={[
        { href: `${BASE}/mentions-legales`, label: t({ fr: "Mentions légales", en: "Legal notice", ar: "الإشعار القانوني", da: "المعلومات القانونية" }) },
        { href: `${BASE}/confidentialite`, label: t({ fr: "Confidentialité", en: "Privacy", ar: "الخصوصية", da: "الخصوصية" }) },
      ]}
      note={t({ fr: "Cabinet Moreau · Expertise comptable, Lyon", en: "Cabinet Moreau · Chartered accountants, Lyon", ar: "Cabinet Moreau · خبرة محاسبية، ليون", da: "Cabinet Moreau · خبرة فالمحاسبة، ليون" })}
    />
  );
}
