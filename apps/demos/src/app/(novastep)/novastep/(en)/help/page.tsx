import { getI18n, pageMeta } from "@/kit/i18n/server";
import { HelpForm } from "../../Blocks";
import { EMAIL, FAQ, PHONE } from "../../data";
import { I18N } from "../../i18n";
import { Mast } from "../../Mast";

const TITLE = { en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" };
export const generateMetadata = () => pageMeta(I18N, "/help", {
  title: TITLE,
  description: {
    en: "Returns after 30 days of running, custom pairs remade in the right size, the free resole on the Origin 77, shipping, and how to reach the hall in Rotterdam.",
    fr: "Retours après 30 jours de course, paires personnalisées refaites à la bonne taille, ressemelage offert de l’Origin 77, livraison, et comment joindre l’atelier de Rotterdam.",
    ar: "الإرجاع بعد 30 يومًا من الجري، وإعادة صنع الأزواج المخصّصة بالمقاس الصحيح، وتغيير نعل Origin 77 مجانًا، والشحن، وكيفية التواصل مع القاعة في روتردام.",
    da: "الترجيع من بعد 30 يوم ديال الجري، الصبابط المخصّصين كيتعاودو فالقياس الصحيح، تبديل السميلة فابور ف Origin 77، التوصيل، وكيفاش تتواصل مع الهال ف روتردام.",
  },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Mast i={i} here={t(TITLE)}
        title={t({ en: "Run in them. Then decide.", fr: "Courez avec. Puis décidez.", ar: "اجرِ بها. ثم قرّر.", da: "جري بيهم. ومن بعد قرّر." })}
        lead={t({ en: "Thirty days on the road or the court, a remake if a custom pair is the wrong size, and one resole on every Origin 77.", fr: "Trente jours sur la route ou le terrain, une paire refaite si la taille personnalisée ne va pas, et un ressemelage sur chaque Origin 77.", ar: "ثلاثون يومًا على الطريق أو الملعب، وإعادة صنع إن لم يناسب مقاس الزوج المخصّص، وتغيير نعل واحد لكل Origin 77.", da: "تلاتين يوم فالطريق ولا فالتيران، نعاودو نصاوبو إلا ما جاش القياس ديال الصبّاطة المخصّصة، وتبديل سميلة وحدة لكل Origin 77." })}>
        <ul className="ns-reach">
          <li><span>{t({ en: "Telephone, weekdays 9 to 18", fr: "Téléphone, en semaine de 9 h à 18 h", ar: "الهاتف، أيام العمل من 9 إلى 18", da: "التيليفون، أيام الخدمة من 9 حتى لـ 18" })}</span><a href="tel:+31105550174" dir="ltr">{PHONE}</a></li>
          <li><span>{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</span><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></li>
        </ul>
      </Mast>
      <section className="ns-wrap ns-help" aria-labelledby="faq-title">
        <h2 id="faq-title">{t({ en: "What people ask us", fr: "Ce qu’on nous demande", ar: "ما يسألنا عنه الناس", da: "شنو كيسولونا الناس" })}</h2>
        <div className="ns-faq">
          {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        </div>
      </section>
      <section className="ns-wrap ns-help ns-write" id="write" aria-labelledby="write-title">
        <h2 id="write-title">{t({ en: "Write to the hall", fr: "Écrire à l’atelier", ar: "راسل القاعة", da: "كتب للهال" })}</h2>
        <HelpForm />
      </section>
    </>
  );
}
