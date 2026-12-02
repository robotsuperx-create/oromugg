import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Fit } from "../../Fit";
import { I18N } from "../../i18n";
import { Mast } from "../../Mast";
import { Photo } from "../../media";

const TITLE = { en: "Size finder", fr: "Trouver sa taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/fit", {
  title: TITLE,
  description: {
    en: "Measure your foot on a sheet of paper and get your size in the Halo, the Origin 77 and the Pulse, which do not fit alike.",
    fr: "Mesurez votre pied sur une feuille et obtenez votre taille en Halo, en Origin 77 et en Pulse, qui ne chaussent pas pareil.",
    ar: "قِس قدمك على ورقة واحصل على مقاسك في Halo وOrigin 77 وPulse، فهي لا تتشابه في المقاس.",
    da: "قيس رجلك فوق ورقة وخود القياس ديالك ف Halo وOrigin 77 وPulse، حيت ماشي بحال بحال.",
  },
});

const STEPS = [
  { en: "Put a sheet of paper on the floor, its short edge against a wall.", fr: "Posez une feuille au sol, le petit côté contre un mur.", ar: "ضع ورقة على الأرض، وحافتها القصيرة ملاصقة للجدار.", da: "حط ورقة فالأرض، والجنب القصير ديالها لاصق مع الحيط." },
  { en: "Stand on it barefoot, heel touching the wall, weight on that foot.", fr: "Montez dessus pieds nus, talon contre le mur, le poids sur ce pied.", ar: "قف عليها حافيًا، والكعب يلامس الجدار، والثقل على تلك القدم.", da: "وقف فوقها حافي، الكعب لاصق مع الحيط، والتقل على هاديك الرجل." },
  { en: "Mark the tip of your longest toe. It is not always the big one.", fr: "Marquez le bout de l’orteil le plus long. Ce n’est pas toujours le gros.", ar: "علّم طرف أطول إصبع. ليس دائمًا الإبهام.", da: "علّم الراس ديال الصبع الطويل. ماشي ديما هو الكبير." },
  { en: "Measure from the edge to the mark in millimetres. Do both feet and keep the longer.", fr: "Mesurez du bord à la marque en millimètres. Faites les deux pieds et gardez le plus long.", ar: "قِس من الحافة إلى العلامة بالملّيمتر. قِس القدمين واحتفظ بالأطول.", da: "قيس من الطرف حتى للعلامة بالمليمتر. قيس جوج رجلين وخود الطويلة." },
];

export default async function Page() {
  const i = await getI18n(I18N);
  return (
    <>
      <Mast i={i} here={i.t(TITLE)}
        title={i.t({ en: "One minute, three sizes.", fr: "Une minute, trois tailles.", ar: "دقيقة واحدة، ثلاثة مقاسات.", da: "دقيقة وحدة، تلاتة د القياسات." })}
        lead={i.t({ en: "Our shoes do not fit alike: leather gives, knit stretches, a cage holds. Tell us your foot and we give you the size for each.", fr: "Nos chaussures ne chaussent pas pareil : le cuir se fait, la maille s’étire, une cage tient. Donnez-nous votre pied, nous vous donnons la taille pour chacune.", ar: "أحذيتنا لا تتشابه في المقاس: الجلد يلين، والحياكة تتمدّد، والقفص يشدّ. أخبرنا عن قدمك نعطِك المقاس لكل منها.", da: "السبرديلات ديالنا ماشي بحال بحال: الجلد كيرطاب، التريكو كيتمدّ، والقفص كيشدّ. قول لينا على رجلك نعطيوك القياس ديال كل وحدة." })} />
      <section className="ns-wrap ns-page" aria-label={i.t(TITLE)}>
        <Fit />
      </section>
      <section className="ns-measure" id="measure" aria-labelledby="measure-title">
        <Photo id="s07" alt="" sizes="(max-width: 860px) 100vw, 45vw" className="ns-measure-img" />
        <div className="ns-measure-copy">
          <h2 id="measure-title">{i.t({ en: "Measure your foot", fr: "Mesurer votre pied", ar: "قِس قدمك", da: "قيس رجلك" })}</h2>
          <ol className="ns-steps">{STEPS.map((s) => <li key={s.en}>{i.t(s)}</li>)}</ol>
          <p className="ns-note">{i.t({ en: "Measure in the evening, when feet are at their longest, and with the socks you run or play in.", fr: "Mesurez le soir, quand le pied est le plus long, et avec les chaussettes que vous portez pour courir ou jouer.", ar: "قِس في المساء حين تكون القدم في أطول حالاتها، وبالجوارب التي تجري أو تلعب بها.", da: "قيس فالعشية ملي كتكون الرجل فأطول حالة، وبالتقاشر اللي كتجري ولا كتلعب بيهم." })}</p>
        </div>
      </section>
    </>
  );
}
