import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, eur } from "../../data";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/help", {
  title: { en: "Shipping, returns & sizing", fr: "Livraison, retours et tailles", ar: "الشحن والإرجاع والمقاسات", da: "التوصيل، الرجوع والقياسات" },
  description: { en: "Delivery times and costs, free 30-day returns, repairs and the Maison Lune size guide.", fr: "Délais et frais de livraison, retours gratuits sous 30 jours, réparations et guide des tailles Maison Lune.", ar: "مدد التوصيل وتكاليفه، والإرجاع المجاني خلال 30 يومًا، والإصلاحات، ودليل مقاسات Maison Lune.", da: "شحال كياخد التوصيل وبشحال، الرجوع فابور ف 30 يوم، الترقاع، ودليل القياسات ديال Maison Lune." },
});
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Help() {
  const { t, lang } = await getI18n(I18N);
  const e = (n: number) => eur(n, lang);
  const FAQ: [string, Tx, [Tx, Tx][]][] = [
    ["shipping", { en: "Shipping", fr: "Livraison", ar: "الشحن", da: "التوصيل" }, [
      [{ en: "Where do you ship?", fr: "Où livrez-vous ?", ar: "إلى أين تشحنون؟", da: "فين كتوصلو؟" }, { en: "Across the EU, the UK, Switzerland and Norway. Orders leave Lisbon within one working day.", fr: "Dans toute l’UE, au Royaume-Uni, en Suisse et en Norvège. Les commandes quittent Lisbonne sous un jour ouvré.", ar: "إلى كل دول الاتحاد الأوروبي والمملكة المتحدة وسويسرا والنرويج. تغادر الطلبات لشبونة خلال يوم عمل واحد.", da: "لأوروبا كاملة، النجليز، سويسرا والنرويج. الطلبات كيخرجو من لشبونة ف نهار ديال الخدمة." }],
      [{ en: "How much does it cost?", fr: "Combien coûte la livraison ?", ar: "كم تبلغ التكلفة؟", da: "بشحال؟" }, { en: `Standard delivery is ${e(9)}, free on orders over ${e(200)}. Express next-day delivery is ${e(18)}. Collecting from the atelier is free.`, fr: `La livraison standard coûte ${e(9)}, offerte dès ${e(200)} d’achat. L’express en 24 h coûte ${e(18)}. Le retrait à l’atelier est gratuit.`, ar: `التوصيل العادي بـ${e(9)}، ومجاني للطلبات فوق ${e(200)}. التوصيل السريع في اليوم الموالي بـ${e(18)}. والاستلام من المشغل مجاني.`, da: `التوصيل العادي ب ${e(9)}، وفابور إلا فاتت الطلبية ${e(200)}. السريع للنهار اللي من بعد ب ${e(18)}. وإلا جيتي تاخدها من الأتولي فابور.` }],
      [{ en: "Do I pay customs?", fr: "Dois-je payer des droits de douane ?", ar: "هل أدفع رسومًا جمركية؟", da: "واش كنخلص الديوانة؟" }, { en: "Not within the EU. For the UK, Switzerland and Norway, duties are included in the price you pay at checkout.", fr: "Pas dans l’UE. Pour le Royaume-Uni, la Suisse et la Norvège, les droits sont inclus dans le prix payé à la commande.", ar: "لا داخل الاتحاد الأوروبي. أما المملكة المتحدة وسويسرا والنرويج، فالرسوم مشمولة في السعر الذي تدفعه عند الطلب.", da: "لا، داخل أوروبا. أما النجليز وسويسرا والنرويج، الديوانة داخلة فالثمن اللي كتخلص فالطلبية." }],
    ]],
    ["returns", { en: "Returns & exchanges", fr: "Retours et échanges", ar: "الإرجاع والاستبدال", da: "الرجوع والتبديل" }, [
      [{ en: "What is your returns policy?", fr: "Quelle est votre politique de retour ?", ar: "ما سياسة الإرجاع لديكم؟", da: "كيفاش داير الرجوع عندكم؟" }, { en: "Return anything unworn within 30 days for a full refund. A prepaid label is in every parcel.", fr: "Retournez toute pièce non portée sous 30 jours pour un remboursement complet. Une étiquette prépayée est glissée dans chaque colis.", ar: "أرجِع أي قطعة لم تُلبس خلال 30 يومًا واسترجع ثمنها كاملًا. يوجد ملصق مدفوع مسبقًا في كل طرد.", da: "رجع أي حويجة ما تلبساتش ف 30 يوم وترجع ليك الفلوس كاملة. كاينة إتيكيت مخلصة فكل كولي." }],
      [{ en: "How long do refunds take?", fr: "Sous quel délai suis-je remboursé ?", ar: "كم يستغرق استرداد المبلغ؟", da: "شحال كتاخد الفلوس باش ترجع؟" }, { en: "We refund within 3 working days of receiving your parcel, to your original payment method.", fr: "Nous remboursons sous 3 jours ouvrés après réception du colis, sur le moyen de paiement d’origine.", ar: "نعيد المبلغ خلال 3 أيام عمل من استلام طردك، بوسيلة الدفع الأصلية.", da: "كنرجعو الفلوس ف 3 أيام ديال الخدمة من نهار يوصلنا الكولي، بنفس الطريقة اللي خلصتي بيها." }],
      [{ en: "Can I exchange a size?", fr: "Puis-je échanger une taille ?", ar: "هل يمكنني استبدال المقاس؟", da: "واش نقدر نبدل القياس؟" }, { en: "Yes. Start a return, choose 'exchange', and we send the new size as soon as the old one is scanned by the courier.", fr: "Oui. Lancez un retour, choisissez « échange », et nous envoyons la nouvelle taille dès que l’ancienne est scannée par le transporteur.", ar: "نعم. ابدأ عملية إرجاع، واختر «استبدال»، وسنرسل المقاس الجديد بمجرد أن يمسح عامل التوصيل القديم.", da: "آه. بدا الرجوع، ختار «تبديل»، وغادي نصيفطو القياس الجديد غير يسكاني الليفرور القديم." }],
    ]],
    ["sizing", { en: "Sizing", fr: "Tailles", ar: "المقاسات", da: "القياسات" }, [
      [{ en: "How do your clothes fit?", fr: "Comment taillent vos vêtements ?", ar: "كيف تأتي مقاسات ملابسكم؟", da: "كيفاش كيجيو القياسات ديالكم؟" }, { en: "Our shirts and coats are cut relaxed; trousers and dresses fit true to size. Each product page says how the model wears it.", fr: "Nos chemises et manteaux sont amples ; pantalons et robes taillent normalement. Chaque fiche produit indique comment le mannequin le porte.", ar: "قمصاننا ومعاطفنا واسعة القَصّة، والسراويل والفساتين بمقاس مطابق. وتبيّن كل صفحة منتج كيف ترتديه العارضة.", da: "القمايج والكبابط ديالنا واسعين؛ السراول والكساوي القياس ديالهم عادي. وكل صفحة ديال المنتوج كتقول كيفاش لابساه المانيكان." }],
      [{ en: "Between two sizes?", fr: "Entre deux tailles ?", ar: "بين مقاسين؟", da: "بين جوج قياسات؟" }, { en: "Take the larger size for shirts and coats, the smaller for knitwear, which relaxes with wear.", fr: "Prenez la plus grande pour les chemises et manteaux, la plus petite pour les mailles, qui se détendent à l’usage.", ar: "اختر الأكبر في القمصان والمعاطف، والأصغر في الكنزات التي تتمدد مع الاستعمال.", da: "خود الكبير فالقمايج والكبابط، والصغير فالتريكو حيت كيتمد مع اللبس." }],
    ]],
    ["care", { en: "Care & repairs", fr: "Entretien et réparations", ar: "العناية والإصلاح", da: "العناية والترقاع" }, [
      [{ en: "How do I look after linen?", fr: "Comment entretenir le lin ?", ar: "كيف أعتني بالكتان؟", da: "كيفاش نعتني بالكتان؟" }, { en: "Wash cold, line dry and iron while slightly damp. Linen gets softer with every wash.", fr: "Lavez à froid, séchez sur fil et repassez légèrement humide. Le lin s’assouplit à chaque lavage.", ar: "اغسله بالماء البارد، وجففه على الحبل، واكوِه وهو رطب قليلًا. يزداد الكتان نعومة مع كل غسلة.", da: "صبنو بالما البارد، نشرو فالحبل وحدّدو وهو فازك شوية. الكتان كيرطاب مع كل تصبينة." }],
      [{ en: "Do you repair clothes?", fr: "Réparez-vous les vêtements ?", ar: "هل تصلحون الملابس؟", da: "واش كتصلحو الحوايج؟" }, { en: "Yes, for free, for life. Email us a photo and we send a prepaid label.", fr: "Oui, gratuitement, à vie. Envoyez-nous une photo par e-mail et nous vous adressons une étiquette prépayée.", ar: "نعم، مجانًا ومدى الحياة. أرسل إلينا صورة بالبريد الإلكتروني ونرسل لك ملصقًا مدفوعًا مسبقًا.", da: "آه، فابور وطول العمر. صيفط لينا تصويرة فالإيميل ونصيفطو ليك إتيكيت مخلصة." }],
    ]],
  ];
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/help`, label: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }) }]} eyebrow={t({ en: "Customer care", fr: "Service client", ar: "خدمة الزبناء", da: "خدمة الكليان" })} title={t({ en: "Shipping, returns & sizing", fr: "Livraison, retours et tailles", ar: "الشحن والإرجاع والمقاسات", da: "التوصيل، الرجوع والقياسات" })} intro={t({ en: "Everything about getting your order, sending it back and finding your size. Still stuck? Write to us and a person answers within one working day.", fr: "Tout sur la réception de votre commande, son retour et le choix de votre taille. Toujours bloqué ? Écrivez-nous, une personne vous répond sous un jour ouvré.", ar: "كل ما يتعلق باستلام طلبك وإرجاعه وإيجاد مقاسك. ما زلت محتارًا؟ راسلنا وسيرد عليك شخص خلال يوم عمل واحد.", da: "كلشي على كيفاش توصلك الطلبية، كيفاش ترجعها وكيفاش تلقى القياس ديالك. مازال حاير؟ كتب لينا وغادي يجاوبك شي واحد ف نهار ديال الخدمة." })} />
      <section className="ml-section ml-help">
        <nav className="ml-help-nav" aria-label={t({ en: "Help topics", fr: "Rubriques d’aide", ar: "مواضيع المساعدة", da: "المواضيع ديال المساعدة" })}>{FAQ.map(([id, x]) => <a key={id} href={`#${id}`}>{t(x)}</a>)}</nav>
        <div>
          {FAQ.map(([id, x, qs]) => (
            <section key={id} id={id} className="ml-help-sec">
              <h2>{t(x)}</h2>
              {qs.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
