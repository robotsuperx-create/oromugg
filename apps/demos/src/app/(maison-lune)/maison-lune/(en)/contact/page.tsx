import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { ContactForm } from "./ContactForm";

const TITLE = { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" };
export const generateMetadata = () => pageMeta(I18N, "/contact", { title: TITLE, description: { en: "Write to Maison Lune, book a fitting at the Lisbon atelier, or ask about an order.", fr: "Écrivez à Maison Lune, réservez un essayage à l’atelier de Lisbonne ou posez une question sur une commande.", ar: "راسل Maison Lune، أو احجز موعدًا للقياس في مشغل لشبونة، أو استفسر عن طلب.", da: "كتب ل Maison Lune، حجز موعد للقياس فالأتولي ديال لشبونة، ولا سول على شي طلبية." } });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Contact() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/contact`, label: t(TITLE) }]} eyebrow={t({ en: "Customer care", fr: "Service client", ar: "خدمة الزبناء", da: "خدمة الكليان" })} title={t({ en: "Write to us", fr: "Écrivez-nous", ar: "راسلنا", da: "كتب لينا" })} intro={t({ en: "A person from the atelier answers every message within one working day.", fr: "Une personne de l’atelier répond à chaque message sous un jour ouvré.", ar: "يرد شخص من المشغل على كل رسالة خلال يوم عمل واحد.", da: "واحد من الأتولي كيجاوب على كل ميساج ف نهار ديال الخدمة." })} />
      <section className="ml-section ml-contact">
        <ContactForm />
        <aside>
          <h2>{t({ en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولي" })}</h2>
          <p>Rua da Rosa 112<br /><bdi>1200-388</bdi> {t({ en: "Lisbon, Portugal", fr: "Lisbonne, Portugal", ar: "لشبونة، البرتغال", da: "لشبونة، البرتغال" })}</p>
          <p>{t({ en: <>Tuesday to Saturday<br />11:00 to 19:00</>, fr: <>Du mardi au samedi<br />11 h à 19 h</>, ar: <>من الثلاثاء إلى السبت<br /><bdi dir="ltr">11:00 – 19:00</bdi></>, da: <>من الثلاثاء حتى للسبت<br /><bdi dir="ltr">11:00 – 19:00</bdi></> })}</p>
          <p><a href="mailto:hello@maisonlune.example" dir="ltr">hello@maisonlune.example</a><br /><a href="tel:+351210000000" dir="ltr">+351 21 000 0000</a></p>
        </aside>
      </section>
    </>
  );
}
