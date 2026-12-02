import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, EMAIL, FAQ, PHONE } from "../../data";
import { I18N } from "../../i18n";
import { Journey } from "../../Journey";
import { StayForm } from "../../StayForm";

const TITLE = { en: "Getting here", fr: "Venir", ar: "طريق الوصول", da: "كيفاش توصل" };
export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "Getting here & contact", fr: "Venir & contact", ar: "طريق الوصول والتواصل", da: "كيفاش توصل وتواصل معانا" },
  description: {
    en: "How to reach Halden by train, bus, car and the valley lift, when the lift runs, and answers to the questions guests ask before they come.",
    fr: "Comment rejoindre Halden en train, en bus, en voiture et par le téléphérique de la vallée, les horaires du téléphérique et les réponses aux questions que se posent les hôtes avant de venir.",
    ar: "كيف تصل إلى Halden بالقطار والحافلة والسيارة ومصعد الوادي، ومواعيد المصعد، وأجوبة الأسئلة التي يطرحها الضيوف قبل مجيئهم.",
    da: "كيفاش توصل ل Halden بالتران، الطوبيس، الطوموبيل والتيليفيريك ديال الوادي، إمتى خدام التيليفيريك، والأجوبة على الأسئلة اللي كيسولو الضياف قبل ما يجيو.",
  },
});

const LIFT = Array.from({ length: 15 }, (_, i) => `${String(8 + i).padStart(2, "0")}:00`);

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/contact`, label: t(TITLE) }]}
        eyebrow={t({ en: "The desk answers 07:00 to 22:00", fr: "La réception répond de 07:00 à 22:00", ar: "يردّ الاستقبال من 07:00 إلى 22:00", da: "الاستقبال كيجاوب من 07:00 حتى ل 22:00" })}
        title={t(TITLE)}
        intro={t({
          en: "Leave the car at the valley gate in Lom. From there it is eleven minutes on the lift and the rest of your stay on foot.",
          fr: "Laissez la voiture à la porte de la vallée, à Lom. De là, onze minutes de téléphérique, et le reste du séjour à pied.",
          ar: "اترك السيارة عند بوابة الوادي في Lom. ومن هناك إحدى عشرة دقيقة في المصعد، وبقية إقامتك سيرًا على الأقدام.",
          da: "خلّي الطوموبيل عند باب الوادي ف Lom. ومن تما حداش دقيقة ف التيليفيريك، والباقي ديال الإقامة على رجليك.",
        })}
      />

      <section className="hd-wrap hd-contact-way" aria-label={t({ en: "The way up from Oslo", fr: "La montée depuis Oslo", ar: "الطريق صعودًا من أوسلو", da: "الطريق من أوسلو حتى للفوق" })}>
        <Journey />
      </section>

      <div className="hd-contact-band">
        <section className="hd-wrap hd-split hd-contact" aria-labelledby="lift-title">
          <div>
            <div className="hd-lift" id="lift">
              <p className="hd-mono hd-eyebrow">{t({ en: "The lift", fr: "Le téléphérique", ar: "المصعد", da: "التيليفيريك" })}</p>
              <h2 id="lift-title">{t({ en: "On the hour, every hour.", fr: "À chaque heure, toutes les heures.", ar: "على رأس كل ساعة.", da: "كل ساعة على راسها." })}</h2>
              <p className="hd-muted">{t({
                en: "Eleven minutes from the gate to the lake. Your bags ride in the same cabin as you. In storm conditions the lift holds at the gate and we put the kettle on in the waiting room.",
                fr: "Onze minutes de la porte jusqu’au lac. Vos bagages voyagent dans la même cabine que vous. Par tempête, le téléphérique reste à la porte et nous mettons l’eau à chauffer dans la salle d’attente.",
                ar: "إحدى عشرة دقيقة من البوابة إلى البحيرة. تركب أمتعتك المقصورة نفسها معك. وعند العواصف يبقى المصعد عند البوابة، ونضع الإبريق على النار في قاعة الانتظار.",
                da: "حداش دقيقة من الباب حتى للبحيرة. الباليزات ديالك كيطلعو معاك ف نفس الكابينة. ملي كتكون العاصفة التيليفيريك كيتسنى عند الباب، وحنا كنحطو البراد على العافية ف صالة الانتظار.",
              })}</p>
              <ul className="hd-lift-times" aria-label={t({ en: "Lift departures from the valley gate", fr: "Départs du téléphérique depuis la porte de la vallée", ar: "انطلاقات المصعد من بوابة الوادي", da: "الخرجات ديال التيليفيريك من باب الوادي" })}>
                {LIFT.map((x) => <li key={x}><time>{x}</time></li>)}
              </ul>
              <p className="hd-muted">{t({ en: "Arriving after 22:00? Call the desk and the lift will wait.", fr: "Vous arrivez après 22:00 ? Appelez la réception et le téléphérique vous attendra.", ar: "ستصل بعد 22:00؟ اتصل بالاستقبال وسينتظرك المصعد.", da: "غادي توصل من بعد 22:00؟ عيّط للاستقبال والتيليفيريك غادي يتسناك." })}</p>
            </div>
            <dl className="hd-contact-list">
              <div><dt>{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</dt><dd><a href="tel:+4761550142" dir="ltr">{PHONE}</a></dd></div>
              <div><dt>{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
              <div><dt>{t({ en: "Valley gate", fr: "Porte de la vallée", ar: "بوابة الوادي", da: "باب الوادي" })}</dt><dd><bdi>{ADDRESS}</bdi></dd></div>
              <div><dt>{t({ en: "Parking", fr: "Parking", ar: "الموقف", da: "الباركينگ" })}</dt><dd>{t({ en: "Covered, free for guests, eight chargers", fr: "Couvert, gratuit pour les hôtes, huit bornes de recharge", ar: "مغطّى، مجاني للضيوف، وفيه ثمانية شواحن", da: "مغطي، فابور للضياف، فيه تمنية ديال الشارجورات" })}</dd></div>
            </dl>
          </div>
          <StayForm />
        </section>
      </div>

      <section className="hd-wrap hd-faq" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">{t({ en: "Before you come", fr: "Avant de venir", ar: "قبل أن تأتي", da: "قبل ما تجي" })}</h2>
        <div>
          {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        </div>
      </section>
    </>
  );
}
