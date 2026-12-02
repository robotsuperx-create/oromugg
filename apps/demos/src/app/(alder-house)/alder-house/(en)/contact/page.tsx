import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { ltr, type Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { ContactForm } from "../../ContactForm";
import { ADDRESS, BASE, EMAIL, HOUSE_FAQ, PHONE } from "../../data";
import { I18N } from "../../i18n";

const TITLE: Tx = { en: "Contact & FAQ", fr: "Contact et questions fréquentes", ar: "اتصل بنا والأسئلة الشائعة", da: "تواصل معانا والأسئلة اللي كيتعاودو" };
export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: TITLE,
  description: { en: "Call, email or write to The Alder House. Answers to common questions about check-in, dogs, children, accessibility and cancellations.", fr: "Appelez, écrivez ou envoyez un e-mail à The Alder House. Réponses aux questions fréquentes sur l’arrivée, les chiens, les enfants, l’accessibilité et les annulations.", ar: "اتصل بـ The Alder House أو راسلنا بالبريد الإلكتروني أو اكتب إلينا. إجابات عن الأسئلة الشائعة حول الوصول والكلاب والأطفال وإمكانية الوصول والإلغاء.", da: "عيّط، صيفط إيميل ولا كتب ل The Alder House. الأجوبة على الأسئلة اللي كيتعاودو على الدخول، الكلاب، الدراري، التجهيز لذوي الإعاقة والإلغاء." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HOUSE_FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/contact`, label: t(L.contact) }]} eyebrow={t({ en: "The desk is staffed 8am – 9pm", fr: "La réception est ouverte de 8:00 à 21:00", ar: "الاستقبال مفتوح من 8 صباحًا حتى 9 مساءً", da: "الاستقبال خدام من 8 د الصباح حتى ل 9 د الليل" })} title={t({ en: "Contact us", fr: "Nous contacter", ar: "اتصل بنا", da: "تواصل معانا" })} />
      <section className="ah-section ah-contact">
        <div className="ah-contact-info">
          <h2>{t({ en: "Talk to the desk", fr: "Parler à la réception", ar: "تحدّث إلى الاستقبال", da: "هضر مع الاستقبال" })}</h2>
          <dl>
            <div><dt>{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</dt><dd><a href="tel:+18455550148" dir="ltr">{PHONE}</a></dd></div>
            <div><dt>{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
            <div><dt>{t({ en: "Address", fr: "Adresse", ar: "العنوان", da: "العنوان" })}</dt><dd>{ltr(ADDRESS)}</dd></div>
            <div><dt>{t({ en: "Desk hours", fr: "Horaires de la réception", ar: "ساعات الاستقبال", da: "الوقت ديال الاستقبال" })}</dt><dd>{t({ en: "Every day, 8am – 9pm", fr: "Tous les jours, 8:00 – 21:00", ar: "كل يوم، 8 صباحًا – 9 مساءً", da: "كل نهار، 8 د الصباح – 9 د الليل" })}</dd></div>
          </dl>
          <p className="ah-muted">{t({
            en: <>We answer emails within a day. For bookings, the <Link href={`${BASE}/book`}>booking page</Link> is the quickest way.</>,
            fr: <>Nous répondons aux e-mails sous un jour. Pour réserver, la <Link href={`${BASE}/book`}>page de réservation</Link> est le plus rapide.</>,
            ar: <>نردّ على الرسائل خلال يوم واحد. وللحجز، <Link href={`${BASE}/book`}>صفحة الحجز</Link> هي الطريقة الأسرع.</>,
            da: <>كنجاوبو على الإيميلات ف نهار. وللحجز، <Link href={`${BASE}/book`}>الصفحة ديال الحجز</Link> هي الطريقة الأسرع.</>,
          })}</p>
        </div>
        <ContactForm />
      </section>
      <section className="ah-section ah-faq" id="faq">
        <h2 className="ah-h2">{t({ en: "Questions guests ask", fr: "Les questions de nos hôtes", ar: "أسئلة يطرحها النزلاء", da: "الأسئلة اللي كيسوّلو الضياف" })}</h2>
        {HOUSE_FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
      </section>
    </>
  );
}
