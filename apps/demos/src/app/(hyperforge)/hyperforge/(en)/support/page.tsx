import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import type { Tx } from "@/kit/i18n/core";
import { ADDRESS, BASE, EMAIL, PHONE } from "../../data";
import { I18N } from "../../i18n";
import { SupportForm } from "../../SupportForm";

const TITLE = { en: "Support", fr: "Assistance", ar: "الدعم", da: "المساعدة" };
export const generateMetadata = () => pageMeta(I18N, "/support", {
  title: TITLE,
  description: { en: "Write to the Hyperforge bench about an order, a build, a warranty claim or a return.", fr: "Écrivez à l’atelier Hyperforge pour une commande, une configuration, une garantie ou un retour.", ar: "راسل ورشة Hyperforge بشأن طلب أو تجميع أو ضمان أو إرجاع.", da: "كتب لورشة Hyperforge على كوموند، تركيبة، ضمانة ولا رجوع." },
});

const FAQ: [Tx, Tx][] = [
  [{ en: "How long does a PC take?", fr: "Combien de temps pour un PC ?", ar: "كم يستغرق تجميع الحاسوب؟", da: "شحال كياخد البيسي؟" }, { en: "Six working days from the order to dispatch: two to build and cable, one for the 24-hour burn-in, and the rest for parts to arrive. Delivery is 3 to 5 days after that, or the next day with express.", fr: "Six jours ouvrés entre la commande et l’envoi : deux pour monter et câbler, un pour le rodage de 24 heures, le reste pour recevoir les pièces. Puis 3 à 5 jours de livraison, ou le lendemain en express.", ar: "ستة أيام عمل من الطلب حتى الشحن: يومان للتجميع والكابلات، ويوم لاختبار 24 ساعة، والباقي لوصول القطع. ثم يصل خلال 3 إلى 5 أيام، أو في اليوم التالي مع الشحن السريع.", da: "ستة أيام ديال الخدمة من الكوموند حتى الصيفطة: جوج للتركيب والكابلات، واحد للتجريب ديال 24 ساعة، والباقي باش يوصلو القطع. ومن بعد 3 حتى 5 أيام ديال التوصيل، ولا النهار اللي من بعد بالسريع." }],
  [{ en: "What does the warranty cover?", fr: "Que couvre la garantie ?", ar: "ماذا يغطي الضمان؟", da: "آش كتغطي الضمانة؟" }, { en: "Three years on parts and labour for PCs and gear. If a PC needs to come back, we send a box and pay shipping both ways.", fr: "Trois ans pièces et main-d’œuvre sur les PC et le matériel. Si un PC doit revenir, nous envoyons un carton et payons le transport aller et retour.", ar: "ثلاث سنوات على القطع واليد العاملة للحواسيب والعتاد. إن احتاج الحاسوب إلى العودة نرسل صندوقًا وندفع الشحن ذهابًا وإيابًا.", da: "تلت سنين على القطع والخدمة للبيسيات والعتاد. إلا خصّ البيسي يرجع، كنصيفطو كرطونة وكنخلصو المشية والجية." }],
  [{ en: "Can I return something I opened?", fr: "Puis-je retourner un produit ouvert ?", ar: "هل يمكنني إرجاع منتج فتحته؟", da: "نقدر نرجّع حاجة حلّيتها؟" }, { en: "Yes, within 30 days, for gear. Custom PCs can be returned within 14 days; we check them and refund the full price minus return shipping.", fr: "Oui, sous 30 jours, pour le matériel. Les PC sur mesure peuvent être retournés sous 14 jours ; nous les vérifions et remboursons le prix complet moins le transport retour.", ar: "نعم، خلال 30 يومًا بالنسبة للعتاد. ويمكن إرجاع الحواسيب المخصّصة خلال 14 يومًا؛ نفحصها ونردّ كامل الثمن مخصومًا منه شحن الإرجاع.", da: "إيه، ف 30 يوم، للعتاد. البيسيات اللي على الطلب تقدر ترجّعهم ف 14 يوم؛ كنشيّكوهم وكنرجعو الثمن كامل غير الصيفطة ديال الرجوع." }],
  [{ en: "Do you ship outside the United States?", fr: "Livrez-vous hors des États-Unis ?", ar: "هل تشحنون خارج الولايات المتحدة؟", da: "واش كتصيفطو برّا ميريكان؟" }, { en: "Yes, to Canada, the United Kingdom, the European Union and the United Arab Emirates. Duties are shown before you pay.", fr: "Oui, au Canada, au Royaume-Uni, dans l’Union européenne et aux Émirats arabes unis. Les droits de douane sont affichés avant le paiement.", ar: "نعم، إلى كندا والمملكة المتحدة والاتحاد الأوروبي والإمارات العربية المتحدة. تظهر الرسوم الجمركية قبل أن تدفع عبر الرابط.", da: "إيه، لكندا، النگليز، أوروبا والإمارات. الديوانة كتبان قبل ما تخلّص فاللينك." }],
];

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/support`, label: t(TITLE) }]}
        title={t({ en: "Talk to the bench.", fr: "Parlez à l’atelier.", ar: "تحدّث إلى الورشة.", da: "هضر مع الورشة." })}
        intro={t({ en: "The people who build the PCs answer the messages, usually within one working day.", fr: "Les personnes qui montent les PC répondent aux messages, en général sous un jour ouvré.", ar: "من يجمّعون الحواسيب هم من يردّون على الرسائل، غالبًا خلال يوم عمل واحد.", da: "الناس اللي كيركّبو البيسيات هوما اللي كيجاوبو على الميساجات، غالبا ف نهار ديال الخدمة." })}
      />
      <div className="hf-wrap hf-support">
        <div>
          <SupportForm />
          <address className="hf-support-direct">
            <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
            <a href="tel:+15035550187" dir="ltr">{PHONE}</a>
            <bdi>{ADDRESS}</bdi>
          </address>
        </div>
        <section id="faq" aria-labelledby="faq-title" className="hf-faq">
          <h2 id="faq-title">{t({ en: "Before you ask", fr: "Avant de demander", ar: "قبل أن تسأل", da: "قبل ما تسوّل" })}</h2>
          {FAQ.map(([q, a]) => (
            <details key={q.en}>
              <summary>{t(q)}</summary>
              <p>{t(a)}</p>
            </details>
          ))}
        </section>
      </div>
    </>
  );
}
