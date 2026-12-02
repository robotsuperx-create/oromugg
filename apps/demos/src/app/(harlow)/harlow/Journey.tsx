import type { Tx } from "@/kit/i18n/core";
import Link from "@/kit/i18n/client";
import { getI18n } from "@/kit/i18n/server";
import { BASE, PHOTOS, PHOTO_ALT } from "./data";
import { I18N } from "./i18n";
import { Paper, type PaperKind } from "./parts";

const STEPS: { when: Tx; title: Tx; text: Tx; get: Tx; doc: PaperKind }[] = [
  { doc: "receipt",
    when: { en: "Day 1", fr: "Jour 1", ar: "اليوم 1", da: "النهار 1" },
    title: { en: "You describe the problem", fr: "Vous décrivez le problème", ar: "تصف المشكلة", da: "كتشرح المشكل" },
    text: { en: "In your own words, in about five minutes. We check the other side's name against our client list before any lawyer reads it.", fr: "Avec vos mots, en cinq minutes environ. Nous vérifions le nom de la partie adverse dans notre liste de clients avant qu’un avocat ne lise quoi que ce soit.", ar: "بكلماتك، في نحو خمس دقائق. نتحقق من اسم الطرف الآخر في قائمة موكّلينا قبل أن يقرأ أي محامٍ ما كتبت.", da: "بالكلام ديالك، ف شي خمس دقايق. كنشوفو السمية ديال الطرف الآخر ف اللائحة ديال الكليان ديالنا قبل ما يقرا أي محامي داكشي اللي كتبتي." },
    get: { en: "A reference and the name of the lawyer reading it", fr: "Une référence et le nom de l’avocat qui le lit", ar: "رقم مرجعي واسم المحامي الذي يقرؤه", da: "رقم مرجعي والسمية ديال المحامي اللي كيقراه" } },
  { doc: "proposal",
    when: { en: "Day 2", fr: "Jour 2", ar: "اليوم 2", da: "النهار 2" },
    title: { en: "A fixed-fee proposal", fr: "Une proposition au forfait", ar: "عرض بأتعاب ثابتة", da: "اقتراح بثمن ثابت" },
    text: { en: "One price, in writing, with what it covers and what it does not. Nothing is billed until you say yes, and saying no costs nothing.", fr: "Un prix unique, par écrit, avec ce qu’il couvre et ce qu’il ne couvre pas. Rien n’est facturé avant votre accord, et refuser ne coûte rien.", ar: "سعر واحد، مكتوب، مع ما يشمله وما لا يشمله. لا يُحتسب شيء قبل موافقتك، والرفض لا يكلّف شيئًا.", da: "ثمن واحد، مكتوب، فيه شنو داخل وشنو ما داخلش. والو ما كيتخلص حتى توافق، وإلا قلتي لا ما كتخسر والو." },
    get: { en: "The fee proposal", fr: "La proposition d’honoraires", ar: "عرض الأتعاب", da: "اقتراح الأتعاب" } },
  { doc: "plan",
    when: { en: "Week 1", fr: "Semaine 1", ar: "الأسبوع 1", da: "السيمانة 1" },
    title: { en: "Documents and a plan", fr: "Documents et plan", ar: "المستندات والخطة", da: "الوراق والخطة" },
    text: { en: "You send the paperwork. We send back one page: the steps, the dates and what happens if the other side does nothing.", fr: "Vous envoyez les papiers. Nous renvoyons une page : les étapes, les dates et ce qui se passe si la partie adverse ne fait rien.", ar: "ترسل الأوراق، ونعيد إليك صفحة واحدة: الخطوات، والمواعيد، وما يحدث إن لم يفعل الطرف الآخر شيئًا.", da: "كتصيفط الوراق. وحنا كنرجعو ليك صفحة وحدة: الخطوات، التواريخ، وشنو غادي يوقع إلا الطرف الآخر ما دار والو." },
    get: { en: "The plan", fr: "Le plan", ar: "الخطة", da: "الخطة" } },
  { doc: "update",
    when: { en: "Every Friday", fr: "Chaque vendredi", ar: "كل جمعة", da: "كل جمعة" },
    title: { en: "An update, whether or not anything moved", fr: "Un point, que les choses aient bougé ou non", ar: "تحديث، سواء تحرّك شيء أم لا", da: "الخبار، واش تحرك شي حاجة ولا لا" },
    text: { en: "What happened, what is next, what we need from you and where the fee stands. Four lines, before the weekend.", fr: "Ce qui s’est passé, la suite, ce dont nous avons besoin de vous et où en sont les honoraires. Quatre lignes, avant le week-end.", ar: "ما الذي حدث، وما التالي، وما نحتاجه منك، وأين وصلت الأتعاب. أربعة أسطر قبل عطلة نهاية الأسبوع.", da: "شنو وقع، شنو جاي، شنو محتاجين منك، وفين وصلات الأتعاب. ربعة د السطور، قبل الويكاند." },
    get: { en: "The Friday update", fr: "Le point du vendredi", ar: "تحديث الجمعة", da: "خبار الجمعة" } },
  { doc: "closing",
    when: { en: "The last day", fr: "Le dernier jour", ar: "اليوم الأخير", da: "النهار اللخر" },
    title: { en: "A closing letter", fr: "Une lettre de clôture", ar: "خطاب إغلاق", da: "رسالة السدّان" },
    text: { en: "What we did, how it ended and which papers to keep. Then the file is closed and the meter, if there ever was one, stops.", fr: "Ce que nous avons fait, comment cela s’est terminé et quels papiers garder. Puis le dossier est clos et le compteur, s’il y en a jamais eu un, s’arrête.", ar: "ما الذي فعلناه، وكيف انتهى الأمر، وأي الأوراق تحتفظ بها. ثم يُغلق الملف ويتوقف العدّاد، إن وُجد أصلًا.", da: "شنو درنا، كيفاش سالات، وشمن وراق تخلّي عندك. ومن بعد الملف كيتسدّ والكونتور، إلا كان شي كونتور أصلا، كيوقف." },
    get: { en: "The closing letter", fr: "La lettre de clôture", ar: "خطاب الإغلاق", da: "رسالة السدّان" } },
];

/** From first call to closing letter: five steps, and the piece of paper each one puts in your hands. */
export async function Journey() {
  const { t } = await getI18n(I18N);
  return (
    <section className="hp-process" id="process" aria-labelledby="process-h">
      <div className="hp-process-head" data-photo={PHOTOS.meeting ? "" : undefined}>
        <div>
          <p className="hp-kicker">{t({ en: "How a matter runs", fr: "Le déroulé d’un dossier", ar: "كيف تسير القضية", da: "كيفاش كيمشي الملف" })}</p>
          <h2 id="process-h">{t({ en: "From first call to closing letter", fr: "Du premier appel à la lettre de clôture", ar: "من المكالمة الأولى إلى خطاب الإغلاق", da: "من أول مكالمة حتى لرسالة السدّان" })}</h2>
        </div>
        <div className="hp-process-intro">
          <p>{t({ en: "Every step leaves a piece of paper in your hands. These are the five you receive, drawn from an ordinary security deposit matter that never went near a courtroom.", fr: "Chaque étape vous laisse un document en main. Voici les cinq que vous recevez, tirés d’un dossier ordinaire de dépôt de garantie qui n’a jamais approché un tribunal.", ar: "كل خطوة تترك في يدك ورقة. هذه هي الأوراق الخمس التي تتسلّمها، مأخوذة من قضية عادية لاسترداد مبلغ تأمين لم تقترب يومًا من قاعة محكمة.", da: "كل خطوة كتخلّي ف يدك ورقة. هادو هوما الخمسة اللي كيوصلوك، من ملف عادي ديال لاكوسيون عمرو ما قرب للمحكمة." })}</p>
          <Link className="hp-btn hp-btn-light" href={`${BASE}/start`}>{t({ en: "Start with step one", fr: "Commencer par l’étape un", ar: "ابدأ بالخطوة الأولى", da: "بدا بالخطوة اللولة" })}</Link>
        </div>
        {PHOTOS.meeting && <img className="hp-process-photo" src="/img/harlow/meeting.webp" alt={t(PHOTO_ALT.meeting)} width={1264} height={848} loading="lazy" decoding="async" />}
      </div>
      <ol className="hp-tl">
        {STEPS.map((s, i) => (
          <li key={s.title.en}>
            <p className="hp-tl-when"><span>{String(i + 1).padStart(2, "0")}</span>{t(s.when)}</p>
            <div className="hp-tl-what">
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
              <p className="hp-tl-get">{t({ en: "You receive", fr: "Vous recevez", ar: "تتسلّم", da: "كيوصلك" })}: {t(s.get)}</p>
            </div>
            <div className="hp-tl-doc" data-no-motion><Paper kind={s.doc} /></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
