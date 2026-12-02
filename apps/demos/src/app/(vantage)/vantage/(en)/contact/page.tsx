import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, EMAIL, FAQ, NEXT, OFFICES, PHONE } from "../../data";
import { I18N } from "../../i18n";
import { RequestForm } from "../../RequestForm";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  description: {
    en: "Talk to a Vantage Orbital mission planner: tasking requests, offices in Denver and Luxembourg, and answers to the questions buyers ask most.",
    fr: "Parlez à un planificateur de mission Vantage Orbital : demandes de programmation, bureaux à Denver et à Luxembourg, et réponses aux questions les plus fréquentes des acheteurs.",
    ar: "تحدّث إلى مخطّط مهام في Vantage Orbital: طلبات التكليف، ومكاتبنا في دنفر ولوكسمبورغ، وأجوبة الأسئلة الأكثر شيوعًا لدى المشترين.",
    da: "هضر مع پلانيفيكاتور ديال المهام ف Vantage Orbital: طلبات البرمجة، البيروات ف دنفر ولوكسمبورغ، والأجوبة على الأسئلة اللي كيسولو بزاف الكليان.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/contact`, label: t({ en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) }]}
        eyebrow={t({ en: "Mission planners on duty 24 / 7", fr: "Planificateurs de mission de permanence 24 h/24", ar: "مخطّطو المهام في الخدمة على مدار الساعة", da: "الپلانيفيكاتورات ديال المهام خدامين 24 / 7" })}
        title={t({ en: "Talk to a planner", fr: "Parler à un planificateur", ar: "تحدّث إلى مخطّط", da: "هضر مع پلانيفيكاتور" })}
        intro={t({
          en: "Tasking requests, data licences and anything the console cannot answer. A person replies within the hour, day or night.",
          fr: "Demandes de programmation, licences de données et tout ce à quoi la console ne sait pas répondre. Une personne répond dans l’heure, de jour comme de nuit.",
          ar: "طلبات التكليف، وتراخيص البيانات، وكل ما لا تجيب عنه لوحة التحكم. يردّ عليك إنسان خلال ساعة، ليلًا أو نهارًا.",
          da: "طلبات البرمجة، الرخص ديال الداتا، وأي حاجة ما كيجاوبش عليها الكونسول. بنادم كيجاوبك ف ساعة، بالليل ولا بالنهار.",
        })}
      />

      <section className="vt-wrap vt-contact" aria-labelledby="reach-title">
        <div className="vt-contact-side">
          <h2 id="reach-title" className="vt-sr">{t({ en: "Reach us", fr: "Nous joindre", ar: "تواصل معنا", da: "تواصل معانا" })}</h2>
          <dl className="vt-direct">
            <div><dt className="vt-mono">{t({ en: "Operations desk", fr: "Salle des opérations", ar: "مكتب العمليات", da: "بيرو العمليات" })}</dt><dd><a href="tel:+13035550144" dir="ltr">{PHONE}</a></dd></div>
            <div><dt className="vt-mono">{t({ en: "Tasking", fr: "Programmation", ar: "التكليف", da: "البرمجة" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
          </dl>

          <div className="vt-urgent" role="note">
            <p className="vt-mono"><span aria-hidden="true" />{t({ en: "Responding to an emergency?", fr: "Vous intervenez sur une urgence ?", ar: "تستجيب لحالة طوارئ؟", da: "كتدخل ف شي حالة طوارئ؟" })}</p>
            <p>{t({
              en: "Say so in the first line of your message. The request jumps the queue and priority tasking is free for the length of the declared emergency.",
              fr: "Indiquez-le dès la première ligne de votre message. La demande passe en tête de file et la programmation prioritaire est gratuite pendant toute la durée de l’urgence déclarée.",
              ar: "اذكر ذلك في السطر الأول من رسالتك. يتقدّم الطلب على الطابور، ويكون التكليف بالأولوية مجانيًا طوال مدة حالة الطوارئ المعلنة.",
              da: "قولها ف أول سطر ف الميساج ديالك. الطلب كيدوز قبل الصف، والبرمجة بالأولوية فابور طول المدة ديال حالة الطوارئ المعلنة.",
            })}</p>
          </div>

          <ul className="vt-offices">
            {OFFICES.map((o) => (
              <li key={o.city.en}>
                <p className="vt-mono">{t(o.role)}</p>
                <h3>{t(o.city)}</h3>
                <address>{o.lines.map((l) => <span key={l}><bdi>{l}</bdi></span>)}</address>
                <p className="vt-office-hours">{t(o.hours)}<span className="vt-mono">{t(o.tz)}</span></p>
              </li>
            ))}
          </ul>
        </div>

        <div className="vt-contact-form">
          <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Tasking request", fr: "Demande de programmation", ar: "طلب تكليف", da: "طلب البرمجة" })}</p>
          <h2>{t({ en: "Tell us where to look.", fr: "Dites-nous où regarder.", ar: "أخبرنا أين ننظر.", da: "قول لينا فين نشوفو." })}</h2>
          <RequestForm />
        </div>
      </section>

      <section className="vt-next" aria-labelledby="next-title">
        <div className="vt-wrap">
          <h2 id="next-title">{t({ en: "What happens next", fr: "La suite", ar: "ماذا يحدث بعد ذلك", da: "شنو كيوقع من بعد" })}</h2>
          <ol className="vt-next-list">
            {NEXT.map(([when, what, text], i) => (
              <li key={what.en}>
                <span className="vt-mono vt-next-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <p className="vt-mono vt-next-when">{t(when)}</p>
                <h3>{t(what)}</h3>
                <p className="vt-muted">{t(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="vt-wrap vt-faq" id="faq" aria-labelledby="faq-title">
        <div className="vt-faq-head">
          <p className="vt-mono vt-eyebrow"><span className="vt-dot" aria-hidden="true" />{t({ en: "Before you write", fr: "Avant d’écrire", ar: "قبل أن تكتب", da: "قبل ما تكتب" })}</p>
          <h2 id="faq-title">{t({ en: "Questions buyers ask", fr: "Les questions des acheteurs", ar: "أسئلة المشترين", da: "الأسئلة ديال الكليان" })}</h2>
          <p className="vt-muted">{t({ en: "Not here? Put it in the form. Planners answer technical questions themselves, without a sales call first.", fr: "Pas ici ? Posez-la dans le formulaire. Les planificateurs répondent eux-mêmes aux questions techniques, sans appel commercial préalable.", ar: "لم تجد سؤالك؟ اكتبه في الاستمارة. يجيب المخطّطون بأنفسهم عن الأسئلة التقنية، دون مكالمة مبيعات أولًا.", da: "ما لقيتيش السؤال ديالك؟ كتبو ف الفورمولير. الپلانيفيكاتورات كيجاوبو بنفسهم على الأسئلة التقنية، بلا مكالمة ديال البيع قبل." })}</p>
        </div>
        <div className="vt-faq-list">
          {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        </div>
      </section>
    </>
  );
}
