import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, C, EMAIL, FAQ, PHONE, hoursText } from "../../data";
import { I18N } from "../../i18n";
import { OpenNow } from "../../OpenNow";
import { StreetMap } from "../../parts";
import { ContactForm } from "../../ContactForm";

const TITLE = { en: "Visit & contact", fr: "Accès & contact", ar: "الزيارة والتواصل", da: "الزيارة والتواصل" };
export const generateMetadata = () => pageMeta(I18N, "/visit", {
  title: TITLE,
  description: {
    en: "Find Brightsmile Dental at 214 Larch Street, Portland: hours, parking, accessibility, and a message form.",
    fr: "Brightsmile Dental, 214 Larch Street, Portland : horaires, stationnement, accessibilité et formulaire de contact.",
    ar: "تجد Brightsmile Dental في 214 شارع لارش، بورتلاند: مواعيد العمل والمواقف وسهولة الوصول ونموذج للمراسلة.",
    da: "لقا Brightsmile Dental ف 214 زنقة لارش، بورتلاند: الأوقات، الباركينگ، الولوجية وفورمولير باش تراسلنا.",
  },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: i.locale, mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/visit`, label: t(TITLE) }]} eyebrow={t({ en: "Northwest Portland", fr: "Northwest Portland", ar: "شمال غرب بورتلاند", da: "شمال غرب بورتلاند" })} title={t(TITLE)} intro={<bdi dir="ltr">{ADDRESS}</bdi>} />
      <section className="bs-section bs-visit-page">
        <div>
          <OpenNow className="bs-open-lg" />
          <dl className="bs-hours">{hoursText(i).map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
          <h2 className="bs-h3">{t({ en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" })}</h2>
          <p>{t({
            en: "Free parking behind the building, entered from 15th Avenue, with two accessible bays by the door. The Streetcar stop on 14th Avenue is a two-minute walk, and there are bike racks by the front door.",
            fr: "Parking gratuit derrière le bâtiment, accès par la 15th Avenue, avec deux places PMR près de la porte. L’arrêt du Streetcar sur la 14th Avenue est à deux minutes à pied, et des arceaux à vélos se trouvent près de l’entrée.",
            ar: "موقف مجاني خلف المبنى، مدخله من الجادة 15، وفيه موقفان لذوي الإعاقة قرب الباب. محطة الترام في الجادة 14 على بُعد دقيقتين سيرًا، وتوجد حوامل للدراجات عند الباب الأمامي.",
            da: "باركينگ بلاش مور البني، الدخلة من الشارع 15، وفيه جوج بلايص لذوي الإعاقة حدا الباب. محطة الترام ف الشارع 14 بعيدة بجوج دقايق على رجليك، وكاين فين تحط البشكليط حدا الباب.",
          })}</p>
          <h2 className="bs-h3">{t({ en: "Accessibility", fr: "Accessibilité", ar: "سهولة الوصول", da: "الولوجية" })}</h2>
          <p>{t({
            en: "Step-free entrance, a lift to all treatment rooms and an accessible restroom. Tell us if you need a longer appointment or a ground-floor room.",
            fr: "Entrée de plain-pied, ascenseur vers toutes les salles de soins et toilettes accessibles. Dites-nous si vous avez besoin d’un rendez-vous plus long ou d’une salle au rez-de-chaussée.",
            ar: "مدخل بلا درج، ومصعد إلى جميع غرف العلاج، ودورة مياه مهيّأة. أخبرنا إن احتجت إلى موعد أطول أو غرفة في الطابق الأرضي.",
            da: "دخلة بلا دروج، أسانسور لكاع البيوت ديال العلاج وطواليط مجهزة. قول لينا إلا كان خاصك موعد طويل شوية ولا بيت ف الطابق السفلي.",
          })}</p>
          <p className="bs-contact-lines"><a href="tel:+15035550142" dir="ltr">{PHONE}</a><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></p>
        </div>
        <figure className="bs-visit-map">
          <StreetMap id="visit-map" />
        </figure>
      </section>
      <section className="bs-section bs-contact" id="contact">
        <div>
          <h2 className="bs-h2">{t({ en: "Send us a message", fr: "Écrivez-nous", ar: "راسلنا", da: "صيفط لينا ميساج" })}</h2>
          <p className="bs-muted">{t({ en: "For appointments, booking online is quickest. For anything else, we reply within a working day. Please don't send medical details by email.", fr: "Pour un rendez-vous, la réservation en ligne est le plus rapide. Pour le reste, nous répondons sous un jour ouvré. Merci de ne pas envoyer d’informations médicales par e-mail.", ar: "للمواعيد، الحجز أونلاين هو الأسرع. ولأي أمر آخر، نردّ خلال يوم عمل. يُرجى عدم إرسال تفاصيل طبية عبر البريد الإلكتروني.", da: "للمواعيد، الحجز أونلاين هو الزربان. ولأي حاجة أخرى، كنجاوبو ف ظرف نهار خدمة. عافاك ما تصيفطش معلومات طبية ف الإيميل." })}</p>
        </div>
        <ContactForm />
      </section>
      <section className="bs-section bs-faq-wrap" id="faq">
        <h2 className="bs-h2">{t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" })}</h2>
        <div className="bs-faq">{FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
      </section>
    </>
  );
}
