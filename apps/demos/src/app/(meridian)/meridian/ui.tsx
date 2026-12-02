"use client";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { ADDRESS, BASE, DESK, EMAIL, NAME, PHONE, PHONE_HREF } from "./data";
import { DeskStatus, HubClocks } from "./Clocks";

export function Logo() {
  const { t } = useI18n();
  return (
    <Link href={BASE} className="md-logo" aria-label={t({ en: `${NAME} home`, fr: `${NAME}, accueil`, ar: `${NAME}، الصفحة الرئيسية`, da: `${NAME}، الصفحة الرئيسية` })}>
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path d="M3 24 L13 8 L19 18 L23 12 L29 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M3 27h26" stroke="var(--signal)" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span>Meridian</span>
    </Link>
  );
}

export const QUOTE = { en: "Get a quote", fr: "Demander un prix", ar: "اطلب عرض سعر", da: "طلب الثمن" };
const NAV_COPY = [
  ["#track", { en: "Track a load", fr: "Suivre un envoi", ar: "تتبّع شحنة", da: "تبّع شحنة" }],
  ["#how", { en: "How it moves", fr: "Le parcours", ar: "كيف تتحرّك", da: "كيفاش كتمشي" }],
  ["#services", { en: "Services", fr: "Services", ar: "الخدمات", da: "الخدمات" }],
  ["#rates", { en: "Rates", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" }],
  ["/contact", { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }],
] as const;

export function Header() {
  const { t } = useI18n();
  const nav = NAV_COPY.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  return (
    <header className="md-top">
      <Logo />
      <NavLinks links={nav} className="md-nav" />
      <a href={PHONE_HREF} className="md-top-phone md-mono" dir="ltr"><span className="md-dot" aria-hidden="true" />{PHONE}</a>
      <Link href={`${BASE}#quote`} className="md-btn md-btn-sm md-top-cta">{t(QUOTE)}</Link>
      <MobileMenu links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav]} cta={<Link className="md-btn" href={`${BASE}#quote`}>{t(QUOTE)}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  const desk = <bdi dir="ltr">{DESK.label}</bdi>;
  return (
    <>
      <section className="md-desk" aria-labelledby="desk-title">
        <div className="md-wrap">
          <div className="md-desk-top">
            <div>
              <p className="md-mono md-eyebrow"><span className="md-dot" aria-hidden="true" /><DeskStatus /></p>
              <h2 id="desk-title">{t({
                en: <>A person answers. <em>Every time.</em></>,
                fr: <>Une personne répond. <em>À chaque fois.</em></>,
                ar: <>إنسان يردّ عليك. <em>في كل مرة.</em></>,
                da: <>بنادم اللي كيجاوبك. <em>كل مرة.</em></>,
              })}</h2>
            </div>
            <div className="md-desk-reach">
              <a className="md-desk-phone" href={PHONE_HREF} dir="ltr">{PHONE}</a>
              <a className="md-desk-mail" href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
              <p className="md-muted">{t({
                en: <>Planners at the desk {desk}. Something urgent on the road? Your tracking link carries your planner&apos;s direct line.</>,
                fr: <>Planificateurs au bureau {desk}. Une urgence sur la route ? Votre lien de suivi indique la ligne directe de votre planificateur.</>,
                ar: <>المخطّطون في المكتب {desk}. أمر عاجل على الطريق؟ رابط التتبّع يحمل الخط المباشر لمخطّطك.</>,
                da: <>الپلانيفيكاتورات ف البيرو {desk}. شي حاجة مزروبة فالطريق؟ اللينك ديال التتبع فيه النمرة المباشرة ديال الپلانيفيكاتور ديالك.</>,
              })}</p>
              <div className="md-row">
                <Link className="md-btn" href={`${BASE}#quote`}>{t(QUOTE)}</Link>
                <Link className="md-btn md-btn-ghost" href={`${BASE}/contact`}>{t({ en: "All eight hubs", fr: "Les huit plateformes", ar: "المراكز الثمانية", da: "التمنية ديال المراكز" })}</Link>
              </div>
            </div>
          </div>
          <HubClocks />
        </div>
      </section>
      <SiteFooter
        brand={<span className="md-logo">Meridian Freight</span>}
        tagline={t({
          en: "Road, rail, ocean and air freight from eight hubs, with a firm quote in two working hours and a live link for every load.",
          fr: "Fret routier, ferroviaire, maritime et aérien depuis huit plateformes, avec un prix ferme en deux heures ouvrées et un lien en direct pour chaque chargement.",
          ar: "شحن بري وسككي وبحري وجوي من ثمانية مراكز، مع عرض سعر نهائي خلال ساعتي عمل ورابط مباشر لكل شحنة.",
          da: "الشحن فالطريق، فالتران، فالبحر وفالطيارة من تمنية ديال المراكز، بثمن نهائي ف جوج سوايع ديال الخدمة ولينك مباشر لكل شحنة.",
        })}
        contact={<><bdi>{ADDRESS}</bdi><br /><a href={PHONE_HREF} dir="ltr">{PHONE}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a><br />{t({ en: "Planning desk", fr: "Bureau de planification", ar: "مكتب التخطيط", da: "بيرو التخطيط" })} {desk}</>}
        columns={[
          { title: t({ en: "Ship", fr: "Expédier", ar: "اشحن", da: "صيفط" }), links: [
            { href: `${BASE}#track`, label: t({ en: "Track a load", fr: "Suivre un envoi", ar: "تتبّع شحنة", da: "تبّع شحنة" }) },
            { href: `${BASE}#rates`, label: t({ en: "Estimate a lane", fr: "Estimer une ligne", ar: "قدّر خطًّا", da: "قدّر خط" }) },
            { href: `${BASE}#quote`, label: t(QUOTE) },
            { href: `${BASE}#services`, label: t({ en: "Road, rail, ocean, air", fr: "Route, rail, mer, air", ar: "بر، سكك، بحر، جو", da: "الطريق، التران، البحر، الطيارة" }) },
          ] },
          { title: t({ en: "Company", fr: "Entreprise", ar: "الشركة", da: "الشركة" }), links: [
            { href: `${BASE}#how`, label: t({ en: "How a load moves", fr: "Le parcours d’un envoi", ar: "كيف تتحرّك الشحنة", da: "كيفاش كتمشي الشحنة" }) },
            { href: `${BASE}#numbers`, label: t({ en: "In numbers", fr: "En chiffres", ar: "بالأرقام", da: "بالأرقام" }) },
            { href: `${BASE}#sectors`, label: t({ en: "Who ships with us", fr: "Qui expédie avec nous", ar: "من يشحن معنا", da: "شكون كيصيفط معانا" }) },
            { href: `${BASE}#standards`, label: t({ en: "Standards and emissions", fr: "Normes et émissions", ar: "المعايير والانبعاثات", da: "المعايير والتلوث" }) },
          ] },
          { title: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }), links: [
            { href: `${BASE}/contact`, label: t({ en: "Contact a planner", fr: "Contacter un planificateur", ar: "تواصل مع مخطّط", da: "تواصل مع پلانيفيكاتور" }) },
            { href: `${BASE}/contact#hubs`, label: t({ en: "Hub directory", fr: "Annuaire des plateformes", ar: "دليل المراكز", da: "لائحة المراكز" }) },
            { href: `${BASE}/contact#faq`, label: t({ en: "Questions shippers ask", fr: "Questions des expéditeurs", ar: "أسئلة الشاحنين", da: "الأسئلة ديال اللي كيصيفطو" }) },
          ] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
        note={NAME}
      />
    </>
  );
}
