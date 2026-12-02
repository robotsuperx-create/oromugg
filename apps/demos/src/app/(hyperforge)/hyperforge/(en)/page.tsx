import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { PresetLinks } from "../Builder";
import { BASE, img, srcSet } from "../data";
import { Exploded } from "../Exploded";
import { Rack } from "../Gear";
import { Hero } from "../Hero";
import { I18N } from "../i18n";
import { LightRoom } from "../LightRoom";

export const generateMetadata = () => pageMeta(I18N, "", {});

/** How a keyboard case is made: a real order of operations, so the steps are numbered. */
const STEPS: [Tx, Tx][] = [
  [{ en: "Mill", fr: "Fraiser", ar: "التفريز", da: "الخرط" }, { en: "A 2.6 kg block of aluminium spends 41 minutes on a five-axis mill. The chamfer is cut last, in one pass, so it has no seam.", fr: "Un bloc d’aluminium de 2,6 kg passe 41 minutes sur une fraiseuse cinq axes. Le chanfrein est taillé en dernier, d’une seule passe, sans raccord.", ar: "تقضي كتلة ألمنيوم وزنها 2.6 كغ إحدى وأربعين دقيقة على آلة تفريز خماسية المحاور. وتُقطع الحافة المشطوفة أخيرًا في مرور واحد فلا يظهر فيها أي وصل.", da: "بلوك ديال الألومينيوم فيه 2.6 كيلو كيدوز 41 دقيقة فماكينة بخمسة ديال المحاور. الحاشية كتقطع فالتالي، فدوزة وحدة، بلا حتى وصلة." }],
  [{ en: "Finish", fr: "Finir", ar: "التشطيب", da: "التشطيب" }, { en: "Bead-blasted to a matte grey, then the chamfer is polished by hand until it throws light like a blade.", fr: "Microbillé en gris mat, puis le chanfrein est poli à la main jusqu’à renvoyer la lumière comme une lame.", ar: "يُسفع بالحبيبات حتى يصير رماديًا مطفيًا، ثم تُصقل الحافة يدويًا حتى تعكس الضوء كالنصل.", da: "كيترمّل حتى يولّي رمادي مطفي، ومن بعد الحاشية كتصقل باليد حتى ترجّع الضو بحال الموس." }],
  [{ en: "Build and test", fr: "Monter et tester", ar: "التجميع والاختبار", da: "التركيب والتجريب" }, { en: "Every keyboard is typed on before it is boxed. Every PC runs under full load for 24 hours, and the log ships with it.", fr: "Chaque clavier est essayé avant d’être emballé. Chaque PC tourne à pleine charge pendant 24 heures, et le journal part avec lui.", ar: "تُجرَّب كل لوحة مفاتيح بالكتابة قبل تغليفها. ويعمل كل حاسوب بكامل طاقته 24 ساعة، ويُشحن سجلّ الاختبار معه.", da: "كل كلافيي كنكتبو بيه قبل ما يتعلّب. وكل بيسي كيخدم بالجهد كامل 24 ساعة، والسجل ديال التجريب كيمشي معاه." }],
];

const PROMISES: [Tx, Tx][] = [
  [{ en: "Six working days", fr: "Six jours ouvrés", ar: "ستة أيام عمل", da: "ستة أيام ديال الخدمة" }, { en: "From order to a tested PC leaving the bench. Gear ships the next working day.", fr: "De la commande au PC testé qui quitte l’atelier. Le matériel part le jour ouvré suivant.", ar: "من الطلب حتى يغادر الحاسوب المختبَر الورشة. ويُشحن العتاد في يوم العمل التالي.", da: "من الكوموند حتى يخرج البيسي مجرّب من الورشة. والعتاد كيتصيفط نهار الخدمة اللي من بعد." }],
  [{ en: "Three-year warranty", fr: "Garantie trois ans", ar: "ضمان ثلاث سنوات", da: "ضمانة تلت سنين" }, { en: "Parts and labour. If a PC has to come back, we send the box and pay both ways.", fr: "Pièces et main-d’œuvre. Si un PC doit revenir, nous envoyons le carton et payons l’aller et le retour.", ar: "القطع واليد العاملة. وإن احتاج الحاسوب إلى العودة نرسل الصندوق وندفع الشحن ذهابًا وإيابًا.", da: "القطع والخدمة. إلا خصّ البيسي يرجع، كنصيفطو ليك الكرطونة وكنخلصو المشية والجية." }],
  [{ en: "Thirty days to return", fr: "Trente jours pour retourner", ar: "ثلاثون يومًا للإرجاع", da: "تلاتين يوم باش ترجّع" }, { en: "Gear can come back opened. We would rather you keep the thing that suits your hands.", fr: "Le matériel peut revenir ouvert. Nous préférons que vous gardiez ce qui convient à vos mains.", ar: "يمكن إرجاع العتاد مفتوحًا. نفضّل أن تحتفظ بما يناسب يديك.", da: "العتاد يقدر يرجع محلول. كنفضّلو تخلّي عندك داكشي اللي جا على يديك." }],
];

export default async function Home() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Hero />

      <section className="hf-craft" id="craft" aria-labelledby="craft-title">
        <figure className="hf-band">
          <img src={img("s09")} srcSet={srcSet("s09")} sizes="100vw" alt={t({ en: "A milling cutter carving the chamfer of an aluminium keyboard case, chips and coolant flying", fr: "Une fraise taille le chanfrein d’un boîtier de clavier en aluminium, copeaux et liquide de coupe projetés", ar: "أداة تفريز تنحت حافة هيكل لوحة مفاتيح من الألمنيوم وتتطاير الرقائق وسائل التبريد", da: "فريزة كتقطع الحاشية ديال بواطة الكلافيي ديال الألومينيوم، والتراب ديال الحديد والما طايرين" })} width={2400} height={1018} loading="lazy" decoding="async" />
        </figure>
        <div className="hf-wrap hf-craft-body">
          <h2 id="craft-title">{t({ en: "Cut from one block, finished by hand.", fr: "Taillé dans un bloc, fini à la main.", ar: "مقطوع من كتلة واحدة، ومُشطَّب يدويًا.", da: "مقطوع من بلوك واحد، ومشطّب باليد." })}</h2>
          <ol className="hf-steps">
            {STEPS.map(([h, p], i) => (
              <li key={h.en}><span className="hf-steps-n" aria-hidden="true">{i + 1}</span><h3>{t(h)}</h3><p>{t(p)}</p></li>
            ))}
          </ol>
        </div>
        <div className="hf-wrap">
          <div className="hf-exp-head">
            <h2>{t({ en: "Five layers between your fingers and the desk.", fr: "Cinq couches entre vos doigts et le bureau.", ar: "خمس طبقات بين أصابعك والمكتب.", da: "خمسة ديال الطبقات بين صبعانك والبيرو." })}</h2>
            <p>{t({ en: "The Anvil 75, taken apart. Pick a layer to see what it does.", fr: "L’Anvil 75, démonté. Choisissez une couche pour voir son rôle.", ar: "لوحة Anvil 75 مفكّكة. اختر طبقة لترى وظيفتها.", da: "Anvil 75 مفكّك. ختار طبقة باش تشوف آش كتدير." })}</p>
          </div>
          <Exploded />
        </div>
      </section>

      <section className="hf-gear" aria-labelledby="gear-title">
        <div className="hf-wrap">
          <div className="hf-gear-head">
            <h2 id="gear-title">{t({ en: "On the bench this season.", fr: "Sur l’établi cette saison.", ar: "على الطاولة هذا الموسم.", da: "فوق الطابلة هاد الموسم." })}</h2>
            <Link className="hf-textlink" href={`${BASE}/gear`}>{t({ en: "All the gear", fr: "Tout le matériel", ar: "كل العتاد", da: "العتاد كامل" })}</Link>
          </div>
          <Rack />
        </div>
      </section>

      <section className="hf-pc" aria-labelledby="pc-title">
        <img className="hf-pc-bg" src={img("s02")} srcSet={srcSet("s02")} sizes="100vw" alt="" width={2400} height={1018} loading="lazy" decoding="async" />
        <div className="hf-wrap hf-pc-body">
          <h2 id="pc-title">{t({ en: "Spec a Monolith. Watch the watts.", fr: "Configurez une Monolith. Surveillez les watts.", ar: "هيّئ Monolith وراقب الواطات.", da: "وجّد Monolith وراقب الواطات." })}</h2>
          <p>{t({ en: "The builder checks every part against the case, the cooler and the power supply as you choose it, and tells you plainly when something will not fit. Start from one of these three.", fr: "Le configurateur vérifie chaque pièce face au boîtier, au refroidissement et à l’alimentation au moment où vous la choisissez, et vous dit clairement quand quelque chose n’entre pas. Partez de l’une de ces trois.", ar: "يفحص المُجمِّع كل قطعة مقابل الهيكل والمبرّد ومزوّد الطاقة لحظة اختيارها، ويخبرك بوضوح متى لا تناسب. ابدأ من أحد هذه الثلاثة.", da: "المركّب كيشيّك كل قطعة مع البواطة، التبريد والآليمونطاسيون ملي كتختارها، وكيقول ليك بالواضح إلا شي حاجة ما كتدخلش. بدا من وحدة من هادو التلاتة." })}</p>
          <PresetLinks />
          <Link className="hf-btn hf-btn-line" href={`${BASE}/builder`}>{t({ en: "Open the builder", fr: "Ouvrir le configurateur", ar: "افتح المُجمِّع", da: "حلّ المركّب" })}</Link>
        </div>
      </section>

      <section className="hf-roomsec" aria-label={t({ en: "Desk light", fr: "Éclairage de bureau", ar: "إضاءة المكتب", da: "الضو ديال البيرو" })}>
        <LightRoom />
      </section>

      <section className="hf-promises" aria-labelledby="prom-title">
        <div className="hf-wrap">
          <h2 id="prom-title">{t({ en: "What happens after you order.", fr: "Ce qui se passe après la commande.", ar: "ما يحدث بعد أن تطلب.", da: "آش كيوقع من بعد ما تكومندي." })}</h2>
          <dl>
            {PROMISES.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
          </dl>
          <Link className="hf-textlink" href={`${BASE}/support`}>{t({ en: "Questions before you buy", fr: "Des questions avant d’acheter", ar: "أسئلة قبل الشراء", da: "عندك شي سؤال قبل ما تشري" })}</Link>
        </div>
      </section>
    </>
  );
}
