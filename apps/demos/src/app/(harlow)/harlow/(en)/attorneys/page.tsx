import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, LAWYERS } from "../../data";
import { I18N } from "../../i18n";
import { CloseBand, LawyerProfile } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/attorneys", {
  title: L.attorneys,
  description: { en: "The lawyers at Harlow & Price: employment, property, family and small-business law in Boston.", fr: "Les avocats de Harlow & Price : droit du travail, immobilier, de la famille et des petites entreprises à Boston.", ar: "محامو Harlow & Price: قانون العمل والعقارات والأسرة والشركات الصغيرة في بوسطن.", da: "المحامين ديال Harlow & Price: قانون الشغل، العقار، الأسرة والمقاولات الصغيرة ف بوسطن." },
});

export default async function Page() {
  const { t, money } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/attorneys`, label: t(L.attorneys) }]}
        eyebrow={t({ en: "Three lawyers, one extension each", fr: "Trois avocats, une ligne directe chacun", ar: "ثلاثة محامين، لكلٍّ منهم تحويلته", da: "تلاتة د المحامين، كل واحد عندو الرقم ديالو" })}
        title={t({ en: "The firm", fr: "Le cabinet", ar: "المكتب", da: "المكتب" })}
        intro={t({ en: "You deal with one named lawyer from the first call to the closing letter, and you can always reach them directly. No call centre, no hand-offs to someone you have never met.", fr: "Vous avez affaire à un seul avocat nommé, du premier appel à la lettre de clôture, et vous pouvez toujours le joindre directement. Pas de centre d’appels, pas de passage de relais à quelqu’un que vous n’avez jamais rencontré.", ar: "تتعامل مع محامٍ واحد معروف بالاسم من المكالمة الأولى إلى خطاب الإغلاق، ويمكنك دائمًا الوصول إليه مباشرة. لا مركز اتصال، ولا تحويل إلى شخص لم تلتقه قط.", da: "كتتعامل مع محامي واحد بسميتو من أول مكالمة حتى لرسالة السدّان، وديما تقدر توصل ليه نيشان. لا سونطر ديال المكالمات، لا تحويل لشي واحد عمرك ما شفتيه." })} />
      <section className="hp-section hp-roster">
        {LAWYERS.map((l) => <LawyerProfile key={l.id} l={l} lead full heading="h2" />)}
        <dl className="hp-roster-notes">
          <div><dt>{t({ en: "Who else you may hear from", fr: "Qui d’autre peut vous contacter", ar: "من قد يتواصل معك أيضًا", da: "شكون آخر يقدر يتواصل معاك" })}</dt><dd>{t({ en: `Our paralegal prepares filings and chases paperwork. Her time is billed at ${money(160, "USD", { maximumFractionDigits: 0 })} an hour only on hourly matters, never on a fixed fee.`, fr: `Notre assistante juridique prépare les actes et relance les documents. Son temps est facturé ${money(160, "USD", { maximumFractionDigits: 0 })} de l’heure uniquement sur les dossiers à l’heure, jamais sur un forfait.`, ar: `تُعدّ مساعدتنا القانونية المستندات وتتابع الأوراق. ويُحتسب وقتها بـ${money(160, "USD", { maximumFractionDigits: 0 })} في الساعة فقط في القضايا المحتسبة بالساعة، ولا يُحتسب أبدًا في الأتعاب الثابتة.`, da: `المساعدة القانونية ديالنا كتوجد الوراق وكتتبع الملفات. الوقت ديالها كيتحسب ب ${money(160, "USD", { maximumFractionDigits: 0 })} ف الساعة غير ف الملفات اللي بالساعة، وعمرو ما كيتحسب ف الثمن الثابت.` })}</dd></div>
          <div><dt>{t({ en: "If your lawyer is away", fr: "Si votre avocat est absent", ar: "إن غاب محاميك", da: "إلا كان المحامي ديالك غايب" })}</dt><dd>{t({ en: "One of the other two has read your Friday updates and can pick up the phone. You are told who, in advance.", fr: "L’un des deux autres a lu vos points du vendredi et peut prendre le relais. On vous dit qui, à l’avance.", ar: "يكون أحد المحاميَين الآخرين قد قرأ تحديثات الجمعة الخاصة بك ويمكنه الرد على الهاتف. ونخبرك مسبقًا بمن سيكون.", da: "واحد من الجوج الآخرين كيكون قرا الخبار ديال الجمعة ديالك ويقدر يهز التيليفون. وكنقولو ليك شكون من قبل." })}</dd></div>
          <div><dt>{t({ en: "What we do not do", fr: "Ce que nous ne faisons pas", ar: "ما لا نقوم به", da: "شنو ما كنديروش" })}</dt><dd>{t({ en: "Criminal defence, immigration, personal injury and tax. Ask anyway and we will give you two names we would call ourselves.", fr: "Défense pénale, immigration, dommages corporels et fiscalité. Demandez quand même : nous vous donnerons deux noms que nous appellerions nous-mêmes.", ar: "الدفاع الجنائي، والهجرة، والإصابات الشخصية، والضرائب. اسأل مع ذلك، وسنعطيك اسمين كنا سنتصل بهما نحن أنفسنا.", da: "الدفاع الجنائي، الهجرة، الأضرار الجسدية، والضرائب. سول واخا هكاك، وغادي نعطيوك جوج سميات كنا غادي نعيطو ليهم حنا بنفسنا." })}</dd></div>
        </dl>
      </section>
      <CloseBand />
    </>
  );
}
