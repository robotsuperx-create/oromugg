import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, EMAIL } from "../../data";
import { I18N } from "../../i18n";
import { ContactForm } from "../../Widgets";

const TITLE = { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" };
export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: TITLE,
  description: { en: "Talk to the Orbit team about enterprise plans, security reviews, integrations or partnerships.", fr: "Parlez à l’équipe Orbit des offres Enterprise, des revues de sécurité, des intégrations ou des partenariats.", ar: "تحدّث إلى فريق Orbit عن خطط Enterprise أو المراجعات الأمنية أو التكاملات أو الشراكات.", da: "هضر مع الفريق ديال Orbit على باقات Enterprise، مراجعات الأمان، الربط ولا الشراكات." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/contact`, label: t(TITLE) }]} eyebrow={t(TITLE)} title={t({ en: "Talk to us", fr: "Parlons-en", ar: "تحدّث إلينا", da: "هضر معانا" })} intro={t({ en: "Enterprise plans, security reviews, a missing integration or anything else. A person reads every message.", fr: "Offres Enterprise, revues de sécurité, une intégration manquante ou autre chose. Une personne lit chaque message.", ar: "خطط Enterprise، أو مراجعات أمنية، أو تكامل ناقص، أو أي شيء آخر. يقرأ إنسان كل رسالة.", da: "باقات Enterprise، مراجعات الأمان، شي ربط ناقص ولا أي حاجة أخرى. بنادم هو اللي كيقرا كل ميساج." })} />
      <section className="ob-section ob-section-tight ob-contact">
        <ContactForm />
        <aside className="ob-side-card">
          <dl className="ob-dl">
            <div><dt>{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
            <div><dt>{t({ en: "Security", fr: "Sécurité", ar: "الأمان", da: "الأمان" })}</dt><dd><a href="mailto:security@orbit.example" dir="ltr">security@orbit.example</a></dd></div>
            <div><dt>{t({ en: "Response", fr: "Réponse", ar: "الرد", da: "الجواب" })}</dt><dd>{t({ en: "Within one business day", fr: "Sous un jour ouvré", ar: "خلال يوم عمل واحد", da: "فنهار ديال الخدمة" })}</dd></div>
            <div><dt>{t({ en: "Office", fr: "Bureau", ar: "المكتب", da: "البيرو" })}</dt><dd>{t({ en: "Amsterdam, the Netherlands. The team works remotely across European time zones.", fr: "Amsterdam, Pays-Bas. L’équipe travaille à distance sur plusieurs fuseaux horaires européens.", ar: "أمستردام، هولندا. يعمل الفريق عن بُعد عبر مناطق زمنية أوروبية.", da: "أمستردام، هولندا. الفريق خدام من بعيد على بزاف ديال المناطق الزمنية فأوروبا." })}</dd></div>
          </dl>
        </aside>
      </section>
    </>
  );
}
