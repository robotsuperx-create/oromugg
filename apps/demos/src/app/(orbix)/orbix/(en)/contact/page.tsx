import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Crumbs } from "../../Crumbs";
import { ADDRESS, BASE, COPY, EMAIL, FREE_SHIP, PHONE } from "../../data";
import { HelpForm } from "../../HelpForm";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "Help, shipping and warranty", fr: "Aide, livraison et garantie", ar: "المساعدة والشحن والضمان", da: "المساعدة، التوصيل والضمانة" },
  description: {
    en: "Ask whether something fits your phone, follow an order, return within 30 days or claim the two-year warranty. Answers within one working day.",
    fr: "Demandez si un accessoire va à votre téléphone, suivez une commande, retournez sous 30 jours ou faites jouer la garantie de deux ans. Réponse sous un jour ouvré.",
    ar: "اسأل إن كان شيء يناسب هاتفك، تابع طلبًا، أرجِع خلال 30 يومًا أو استعمل ضمان السنتين. نرد خلال يوم عمل واحد.",
    da: "سوّل واش شي حاجة كتجي مع تيليفونك، تبّع طلب، رجّع ف 30 يوم ولا خدم بالضمانة ديال عامين. كنجاوبو فنهار ديال الخدمة.",
  },
});

const FAQ = [
  [
    { en: "How long does shipping take?", fr: "Combien de temps prend la livraison ?", ar: "كم يستغرق الشحن؟", da: "شحال كياخد التوصيل؟" },
    { en: `Orders leave Rotterdam the working day after payment. Standard delivery takes two to four days in the EU and is free over €${FREE_SHIP}; express takes one to two days for €12.`, fr: `Les commandes quittent Rotterdam le jour ouvré suivant le paiement. La livraison standard prend deux à quatre jours dans l’UE et est offerte dès ${FREE_SHIP} € ; l’express prend un à deux jours pour 12 €.`, ar: `تغادر الطلبات روتردام في يوم العمل التالي للدفع. يستغرق الشحن العادي من يومين إلى أربعة أيام داخل الاتحاد الأوروبي، وهو مجاني فوق ${FREE_SHIP} يورو، والسريع من يوم إلى يومين مقابل 12 يورو.`, da: `الطلبات كتخرج من روتردام النهار ديال الخدمة اللي من بعد الخلاص. التوصيل العادي كياخد من جوج حتى لربعة ديال الأيام فأوروبا، وفابور فوق ${FREE_SHIP} أورو؛ والإكسبريس نهار ولا جوج ب 12 أورو.` },
  ],
  [
    { en: "Can I return something?", fr: "Puis-je retourner un article ?", ar: "هل يمكنني إرجاع منتج؟", da: "واش نقدر نرجّع شي حاجة؟" },
    { en: "Yes, within 30 days, used or not, as long as it is complete. Write to us with the order number and we send a prepaid label. Refunds go out the day the parcel arrives.", fr: "Oui, sous 30 jours, utilisé ou non, tant qu’il est complet. Écrivez-nous avec le numéro de commande : nous envoyons une étiquette prépayée. Le remboursement part le jour où le colis arrive.", ar: "نعم، خلال 30 يومًا، مستعملًا أو لا، ما دام كاملًا. راسلنا برقم الطلب وسنرسل لك ملصقًا مدفوع الأجر. يُصرف المبلغ يوم وصول الطرد.", da: "إيه، ف 30 يوم، مستعمل ولا لا، غير يكون كامل. كتب لينا برقم الطلب ونصيفطو ليك ورقة الإرسال مخلّصة. الفلوس كترجع النهار اللي كيوصل فيه الكوليا." },
  ],
  [
    { en: "What does the warranty cover?", fr: "Que couvre la garantie ?", ar: "ماذا يشمل الضمان؟", da: "شنو كتغطي الضمانة؟" },
    { en: "Two years on everything, from the day it arrives: a magnet that weakens, a cable that frays at the plug, a battery that stops holding charge. We replace it; you keep the old one out of the bin by sending it back for recycling.", fr: "Deux ans sur tout, à partir de la réception : un aimant qui faiblit, un câble qui s’effiloche à la prise, une batterie qui ne tient plus la charge. Nous remplaçons ; renvoyez l’ancien pour qu’il soit recyclé plutôt que jeté.", ar: "سنتان على كل شيء، من يوم الاستلام: مغناطيس يضعف، أو كابل يتمزق عند القابس، أو بطارية لم تعد تحتفظ بالشحن. نستبدله لك، وتعيد القديم لإعادة تدويره بدل رميه.", da: "عامين على كلشي، من النهار اللي كيوصلك: مغناطيس ضعاف، كابل تقطّع عند الراس، باتري ما بقاتش كتشد الشارج. كنبدلوه ليك، ورجّع القديم باش يتعاود يتصاوب بلا ما يتلاح." },
  ],
  [
    { en: "My phone is not on your list. Will a case come?", fr: "Mon téléphone n’est pas dans la liste. Une coque arrivera-t-elle ?", ar: "هاتفي ليس في القائمة. هل سيصدر له غطاء؟", da: "التيليفون ديالي ما كاينش فاللائحة. واش غادي يخرج ليه كوك؟" },
    { en: "We cut new Halo moulds when enough people ask for the same phone. Tell us the model in the form; we write back when it is in production. Everything except Halo works with any phone today.", fr: "Nous taillons un nouveau moule Halo quand assez de personnes demandent le même téléphone. Indiquez le modèle dans le formulaire : nous vous écrivons dès qu’il est en production. Tout le reste fonctionne déjà avec n’importe quel téléphone.", ar: "نصنع قوالب Halo جديدة عندما يطلب عدد كافٍ من الناس الهاتف نفسه. اذكر الطراز في النموذج، وسنكتب لك حين يدخل الإنتاج. كل شيء عدا Halo يعمل اليوم مع أي هاتف.", da: "كنصاوبو قالب Halo جديد ملي كيطلبو بزاف ديال الناس نفس التيليفون. كتب لينا الموديل فالفورمولير، ونكتبو ليك ملي يدخل للإنتاج. كلشي من غير Halo كيخدم اليوم مع أي تيليفون." },
  ],
] as const;

export default async function Page() {
  const { t } = await getI18n(I18N);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="ox-mast">
        <div className="ox-wrap">
          <Crumbs trail={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/contact`, label: t(COPY.help) }]} />
          <h1>{t({ en: "Ask a person.", fr: "Parlez à quelqu’un.", ar: "اسأل شخصًا حقيقيًا.", da: "سوّل بنادم." })}</h1>
          <p className="ox-mast-lead">{t({ en: "Fit questions, orders, returns and the warranty all go to the same small desk in Rotterdam. We answer within one working day.", fr: "Questions de compatibilité, commandes, retours et garantie arrivent au même petit bureau à Rotterdam. Réponse sous un jour ouvré.", ar: "أسئلة التوافق والطلبات والإرجاع والضمان تصل كلها إلى المكتب الصغير نفسه في روتردام. نرد خلال يوم عمل واحد.", da: "الأسئلة على واش كيجي، الطلبات، الرجوع والضمانة كيوصلو كاملين لنفس المكتب الصغير ف روتردام. كنجاوبو فنهار ديال الخدمة." })}</p>
          <ul className="ox-reach">
            <li><span>{t({ en: "Write", fr: "Écrire", ar: "راسلنا", da: "كتب لينا" })}</span><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></li>
            <li><span>{t({ en: "Call, Mon–Fri 9–17", fr: "Appeler, lun.–ven. 9 h–17 h", ar: "اتصل، الإثنين–الجمعة 9–17", da: "عيّط، الاثنين–الجمعة 9–17" })}</span><a href="tel:+31105550182" dir="ltr">{PHONE}</a></li>
            <li><span>{t({ en: "Returns go to", fr: "Retours à envoyer à", ar: "يُرسل الإرجاع إلى", da: "الرجوع كيتصيفط ل" })}</span><bdi>{ADDRESS}</bdi></li>
          </ul>
        </div>
      </header>

      <section className="ox-wrap ox-help" aria-labelledby="form-title">
        <div className="ox-help-form">
          <h2 id="form-title">{t({ en: "Send a message", fr: "Envoyer un message", ar: "أرسل رسالة", da: "صيفط رسالة" })}</h2>
          <HelpForm />
        </div>
        <div className="ox-faq" id="faq">
          <h2>{t({ en: "Shipping, returns, warranty", fr: "Livraison, retours, garantie", ar: "الشحن والإرجاع والضمان", da: "التوصيل، الرجوع، الضمانة" })}</h2>
          {FAQ.map(([q, a], i) => (
            <details key={i} open={i === 0}>
              <summary>{t(q)}</summary>
              <p>{t(a)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
