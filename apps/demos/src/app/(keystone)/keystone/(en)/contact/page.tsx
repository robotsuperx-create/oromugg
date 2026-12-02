import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, EMAIL, FAQ, PHONE, W } from "../../data";
import { ContactForm } from "../../ContactForm";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: W.contact,
  description: { en: "Call, email or message Keystone Renovations in Denver.", fr: "Appelez, écrivez ou envoyez un message à Keystone Renovations à Denver.", ar: "اتصل بـKeystone Renovations في دنفر أو راسلها بالبريد أو عبر نموذج التواصل.", da: "عيّط، صيفط إيميل ولا ميساج لـKeystone Renovations ف دنڤر." },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const up = (s: string) => (i.lang === "en" ? s.toUpperCase() : s);
  const est = <Link href={`${BASE}/estimate`}>{t({ en: "instant estimate", fr: "estimation immédiate", ar: "التقدير الفوري", da: "التقدير الدغيا" })}</Link>;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/contact`, label: t(W.contact) }]} eyebrow={t({ en: "Office open Mon – Fri, 8am – 5pm", fr: "Bureau ouvert du lundi au vendredi, de 8 h à 17 h", ar: "المكتب مفتوح من الاثنين إلى الجمعة، من 8 صباحًا إلى 5 مساءً", da: "البيرو محلول من التنين حتى للجمعة، من 8 ديال الصباح حتى 5 ديال العشية" })} title={t(W.contact)} />
      <section className="ks-section ks-contact">
        <div>
          <dl className="ks-case-facts ks-case-facts-1">
            <div><dt className="ks-mono">{up(t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" }))}</dt><dd><a href="tel:+17205550117" dir="ltr">{PHONE}</a></dd></div>
            <div><dt className="ks-mono">{up(t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }))}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
            <div><dt className="ks-mono">{up(t({ en: "Office", fr: "Bureau", ar: "المكتب", da: "البيرو" }))}</dt><dd><bdi dir="ltr">{ADDRESS}</bdi></dd></div>
          </dl>
          <p className="ks-note">{t({
            en: <>Planning a project? The {est} and site-visit booking are the fastest route to a quote.</>,
            fr: <>Un projet en tête ? L’{est} et la réservation d’une visite sont le chemin le plus rapide vers un devis.</>,
            ar: <>تخطط لمشروع؟ {est} وحجز الزيارة الميدانية هما أسرع طريق إلى عرض السعر.</>,
            da: <>عندك شي مشروع؟ {est} والحجز ديال الزيارة هوما أقصر طريق للدوفي.</>,
          })}</p>
        </div>
        <ContactForm />
      </section>
      <section className="ks-section ks-faq">
        <h2 className="ks-h2">{t(W.questions)}</h2>
        {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
      </section>
    </>
  );
}
