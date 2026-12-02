import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, usd } from "../../data";
import { BeforeForm } from "../../BeforeForm";
import { I18N } from "../../i18n";
import { ComfortMenu, FirstHour } from "../../parts";

const TITLE = { en: "New patients", fr: "Nouveaux patients", ar: "المرضى الجدد", da: "المرضى الجداد" };
export const generateMetadata = () => pageMeta(I18N, "/new-patients", {
  title: TITLE,
  description: { en: "What happens at your first visit to Brightsmile Dental, what to bring, and how we help nervous patients.", fr: "Le déroulé de votre première visite chez Brightsmile Dental, quoi apporter, et comment nous aidons les patients anxieux.", ar: "ما يحدث في زيارتك الأولى إلى Brightsmile Dental، وماذا تُحضر، وكيف نساعد المرضى القلقين.", da: "شنو كيوقع ف أول زيارة لـBrightsmile Dental، شنو تجيب معاك، وكيفاش كنعاونو اللي كيخافو." },
});

const STEPS: [Tx, Tx][] = [
  [{ en: "Book online or call", fr: "Réservez en ligne ou appelez", ar: "احجز أونلاين أو اتصل", da: "حجز أونلاين ولا عيّط" }, { en: "Choose a checkup, or an emergency visit if something hurts. Tell us if you're nervous; it changes how we plan the visit.", fr: "Choisissez un bilan, ou une urgence si vous avez mal. Dites-nous si vous êtes anxieux : cela change la façon dont nous préparons la visite.", ar: "اختر فحصًا، أو زيارة طوارئ إن كان هناك ما يؤلمك. أخبرنا إن كنت قلقًا؛ فهذا يغيّر طريقة تخطيطنا للزيارة.", da: "ختار فحص، ولا زيارة مستعجلة إلا كان شي وجع. قول لينا إلا كنتي خايف؛ هادشي كيبدل كيفاش كنوجدو الزيارة." }],
  [{ en: "Tell us about you", fr: "Parlez-nous de vous", ar: "حدّثنا عنك", da: "عاود لينا عليك" }, { en: "A two-minute form before your visit: how you feel about the dentist and anything we should know.", fr: "Un formulaire de deux minutes avant la visite : comment vous vivez le dentiste et ce que nous devrions savoir.", ar: "نموذج يستغرق دقيقتين قبل زيارتك: شعورك تجاه طبيب الأسنان وأي شيء يجب أن نعرفه.", da: "فورمولير ديال جوج دقايق قبل الزيارة: كيفاش كتحس مع طبيب السنان وأي حاجة خاصنا نعرفوها." }],
  [{ en: "Your first visit", fr: "Votre première visite", ar: "زيارتك الأولى", da: "أول زيارة ديالك" }, { en: "A full checkup and cleaning, X-rays if needed, and a chat about anything that's bothering you. About an hour.", fr: "Un bilan complet et un détartrage, des radios si besoin, et un échange sur ce qui vous gêne. Environ une heure.", ar: "فحص شامل وتنظيف، وصور أشعة عند الحاجة، وحديث عن أي شيء يزعجك. نحو ساعة.", da: "فحص كامل وتنظيف، راديو إلا كان خاص، وهضرة على أي حاجة مقلقاك. تقريبا ساعة." }],
  [{ en: "A clear plan", fr: "Un plan clair", ar: "خطة واضحة", da: "خطة واضحة" }, { en: "If you need any treatment, you leave with a written plan, the options and the price, after insurance.", fr: "Si un soin est nécessaire, vous repartez avec un plan écrit, les options et le prix, après assurance.", ar: "إن احتجت إلى أي علاج، تغادر ومعك خطة مكتوبة والخيارات والسعر بعد التأمين.", da: "إلا كان خاصك شي علاج، كتخرج معاك خطة مكتوبة، الاختيارات والثمن من بعد التأمين." }],
];

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/new-patients`, label: t(TITLE) }]} eyebrow={t({ en: "Welcome", fr: "Bienvenue", ar: "أهلًا بك", da: "مرحبا بيك" })} title={t({ en: "Your first visit", fr: "Votre première visite", ar: "زيارتك الأولى", da: "أول زيارة ديالك" })}
        intro={t({ en: "Whether it's been six months or ten years, the first visit is the same: no lectures, no surprises, and a clear picture of your teeth.", fr: "Que votre dernière visite date de six mois ou de dix ans, la première visite est la même : pas de leçon de morale, pas de surprise, et une image claire de vos dents.", ar: "سواء مرّت ستة أشهر أو عشر سنوات، فالزيارة الأولى واحدة: لا محاضرات ولا مفاجآت، وصورة واضحة عن أسنانك.", da: "واش داز ستة شهور ولا عشر سنين، أول زيارة هي هي: لا موعظة لا مفاجآت، وصورة واضحة على سنانك." })} />
      <section className="bs-section">
        <ol className="bs-steps-list bs-steps-row">{STEPS.map(([h, p], k) => <li key={h.en}><span>{k + 1}</span><div><h3>{t(h)}</h3><p>{t(p)}</p></div></li>)}</ol>
      </section>
      <section className="bs-section bs-first" aria-labelledby="hour-h">
        <h2 className="bs-h2" id="hour-h">{t({ en: "The first hour, minute by minute", fr: "La première heure, minute par minute", ar: "الساعة الأولى، دقيقة بدقيقة", da: "الساعة اللولة، دقيقة بدقيقة" })}</h2>
        <FirstHour />
        <div className="bs-first-low bs-first-solo"><ComfortMenu /></div>
      </section>
      <section className="bs-section bs-duo">
        <article className="bs-duo-card bs-duo-a">
          <h2>{t({ en: "What to bring", fr: "Quoi apporter", ar: "ماذا تُحضر معك", da: "شنو تجيب معاك" })}</h2>
          <ul className="bs-ticks">
            <li>{t({ en: "Your insurance card, or a photo of it", fr: "Votre carte d’assurance, ou une photo", ar: "بطاقة التأمين، أو صورة منها", da: "الكارطة ديال التأمين، ولا تصويرة ديالها" })}</li>
            <li>{t({ en: "A list of any medicines you take", fr: "La liste de vos médicaments", ar: "قائمة بالأدوية التي تتناولها", da: "لائحة ديال الدوا اللي كتاخد" })}</li>
            <li>{t({ en: "Glasses if you need them for forms", fr: "Vos lunettes si vous en avez besoin pour les formulaires", ar: "نظارتك إن كنت تحتاج إليها لملء النماذج", da: "النظارات إلا كتحتاجهم باش تعمّر الأوراق" })}</li>
            <li>{t({ en: "For children: a favourite toy helps", fr: "Pour les enfants : un jouet préféré aide", ar: "للأطفال: لعبة مفضلة تساعد", da: "للدراري: اللعبة اللي كيبغي كتعاون" })}</li>
          </ul>
        </article>
        <article className="bs-duo-card bs-duo-b">
          <h2>{t({ en: "Nervous? You're not alone.", fr: "Anxieux ? Vous n’êtes pas seul.", ar: "قلق؟ لست وحدك.", da: "خايف؟ ماشي غير نتا." })}</h2>
          <p>{t({
            en: "About one in three adults feels anxious about the dentist. We agree a stop signal before we start, explain each step, and offer nitrous oxide (laughing gas) for $75 if you'd like it.",
            fr: `Environ un adulte sur trois appréhende le dentiste. Nous convenons d’un signal d’arrêt avant de commencer, expliquons chaque étape et proposons le protoxyde d’azote (gaz hilarant) pour ${usd(i, 75)} si vous le souhaitez.`,
            ar: `نحو واحد من كل ثلاثة بالغين يشعر بالقلق من طبيب الأسنان. نتفق معك على إشارة للتوقف قبل أن نبدأ، ونشرح كل خطوة، ونقدّم أكسيد النيتروز (غاز الضحك) بـ${usd(i, 75)} إن رغبت فيه.`,
            da: `تقريبا واحد من كل تلاتة ديال الكبار كيخاف من طبيب السنان. كنتفاهمو معاك على إشارة باش نحبسو قبل ما نبداو، كنشرحو كل خطوة، وكاين الغاز المهدّئ بـ${usd(i, 75)} إلا بغيتيه.`,
          })}</p>
          <Link className="bs-link" href={`${BASE}/dentists/dr-sofia-reyes`}>{t({ en: "Meet Dr. Reyes", fr: "Rencontrer la docteure Reyes", ar: "تعرّف إلى د. رييس", da: "تعرّف على د. رييس" })}</Link>
        </article>
      </section>
      <section className="bs-section bs-before" id="before">
        <div>
          <h2 className="bs-h2">{t({ en: "Before your visit", fr: "Avant votre visite", ar: "قبل زيارتك", da: "قبل الزيارة" })}</h2>
          <p className="bs-muted">{t({ en: "Two minutes now saves ten in the waiting room. Your dentist reads this before you arrive. We'll go through your medical history together at the visit.", fr: "Deux minutes maintenant en font gagner dix en salle d’attente. Votre dentiste lit ceci avant votre arrivée. Nous reverrons ensemble vos antécédents médicaux pendant la visite.", ar: "دقيقتان الآن توفّران عشرًا في غرفة الانتظار. يقرأ طبيبك هذا قبل وصولك، وسنراجع تاريخك الطبي معًا خلال الزيارة.", da: "جوج دقايق دابا كيوفرو عشرة ف قاعة الانتظار. الطبيب ديالك كيقرا هادشي قبل ما توصل. وغادي نشوفو التاريخ الطبي ديالك مع بعض ف الزيارة." })}</p>
        </div>
        <BeforeForm />
      </section>
    </>
  );
}
