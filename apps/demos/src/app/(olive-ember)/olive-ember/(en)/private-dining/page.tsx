import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, dish } from "../../data";
import { I18N } from "../../i18n";
import { Masthead, RoomFacts } from "../../Masthead";
import { EventForm } from "./EventForm";

export const generateMetadata = () => pageMeta(I18N, "/private-dining", {
  title: { en: "Private dining", fr: "Salle privée", ar: "عشاء خاص", da: "عشا خاص" },
  description: {
    en: "The wine room seats 14 at one long table, with a set menu and its own sommelier.",
    fr: "La salle des vins accueille 14 convives autour d’une longue table, avec un menu dédié et son propre sommelier.",
    ar: "تتّسع قاعة النبيذ لأربعة عشر ضيفًا حول طاولة طويلة واحدة، مع قائمة ثابتة وساقٍ خاص بها.",
    da: "قاعة النبيذ فيها بلاصة لـ14 حول طابلة طويلة وحدة، مع منيو ثابت وسوميليي ديالها.",
  },
});

const LONG_TABLE: { course: Tx; ids: string[] }[] = [
  { course: { en: "On the table", fr: "Sur la table", ar: "على الطاولة", da: "فوق الطابلة" }, ids: ["lab", "muh", "fla"] },
  { course: { en: "To follow", fr: "Ensuite", ar: "ثم", da: "من بعد" }, ids: ["oct", "bur"] },
  { course: { en: "From the fire", fr: "Au feu de bois", ar: "من النار", da: "من العافية" }, ids: ["lam", "cau"] },
  { course: { en: "To finish", fr: "Pour finir", ar: "للختام", da: "باش تسالي" }, ids: ["cak"] },
];

export default async function Private() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Masthead
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/private-dining`, label: t({ en: "Private dining", fr: "Salle privée", ar: "عشاء خاص", da: "عشا خاص" }) }]}
        hand={t({ en: "up to forty guests", fr: "jusqu’à quarante convives", ar: "حتى أربعين ضيفًا", da: "حتى لربعين ضيف" })}
        title={t({ en: "The wine room", fr: "La salle des vins", ar: "قاعة النبيذ", da: "قاعة النبيذ" })}
        intro={t({
          en: "One long oak table for fourteen, lined with the cellar. Or take the whole restaurant on a Sunday or Monday, for up to forty seated.",
          fr: "Une longue table en chêne pour quatorze, bordée par la cave. Ou privatisez tout le restaurant un dimanche ou un lundi, jusqu’à quarante personnes assises.",
          ar: "طاولة بلوط طويلة لأربعة عشر شخصًا، تحفّ بها رفوف القبو. أو احجز المطعم كله يوم أحد أو اثنين، لما يصل إلى أربعين ضيفًا جالسين.",
          da: "طابلة طويلة ديال البلوط لربعطاش، حداها الكاڤ. ولا خود الريسطو كامل نهار الحد ولا التنين، حتى لربعين جالسين.",
        })}
        photo={{ src: "/img/olive-ember/private.webp", alt: t({ en: "The wine room: one long oak table set with candles and olive branches under a brick arch, shelves of bottles along the wall", fr: "La salle des vins : une longue table en chêne dressée de bougies et de branches d’olivier sous une voûte en brique, des étagères de bouteilles le long du mur", ar: "قاعة النبيذ: طاولة بلوط طويلة مزيّنة بالشموع وأغصان الزيتون تحت قوس من الطوب، ورفوف القوارير على طول الجدار", da: "قاعة النبيذ: طابلة طويلة ديال البلوط فيها الشموع وغصون الزيتون تحت قوس ديال الياجور، والرفوف ديال القراعي على طول الحيط" }), width: 1264, height: 848, position: "50% 58%", caption: t({ en: "The long table, set for fourteen", fr: "La longue table, dressée pour quatorze", ar: "الطاولة الطويلة، معدّة لأربعة عشر شخصًا", da: "الطابلة الطويلة، موجدة لربعطاش" }) }}
      />
      <section className="oe-section oe-pd">
        <div className="oe-pd-info">
          <dl className="oe-pd-facts">
            <RoomFacts t={t} />
          </dl>
          <div className="oe-pd-menu">
            <p className="oe-carte-kicker">{t({ en: "A sample set menu", fr: "Un exemple de menu", ar: "مثال على قائمة ثابتة", da: "مثال ديال منيو ثابت" })}</p>
            <h2>{t({ en: "The long table", fr: "La longue table", ar: "الطاولة الطويلة", da: "الطابلة الطويلة" })}</h2>
            <p className="oe-pd-price">{t({ en: "$85 a guest · served on boards, to share", fr: "85 $ par personne · servi sur planches, à partager", ar: "⁦$85⁩ للشخص · يُقدَّم على ألواح خشبية للمشاركة", da: "⁦$85⁩ للواحد · كيتقدّم فوق اللوحات، باش تقسموه" })}</p>
            {LONG_TABLE.map((c) => (
              <div key={c.course.en} className="oe-pd-course">
                <h3>{t(c.course)}</h3>
                <ul>{c.ids.map(dish).map((d) => <li key={d.id}>{t(d.name)}</li>)}</ul>
              </div>
            ))}
            <p className="oe-pd-note">{t({
              en: "Four glasses chosen by the sommelier, $55 a guest. Every diet is catered for with a week’s notice.",
              fr: "Quatre verres choisis par le sommelier, 55 $ par personne. Tous les régimes sont prévus avec une semaine de préavis.",
              ar: "أربع كؤوس يختارها الساقي، ⁦$55⁩ للشخص. نلبّي كل الأنظمة الغذائية إذا أُبلغنا قبل أسبوع.",
              da: "ربعة د الكيسان كيختارهم السوميليي، ⁦$55⁩ للواحد. كنوجدو لكل نوع ديال الماكلة إلا قلتيها لينا سيمانة قبل.",
            })}</p>
          </div>
        </div>
        <div className="oe-pd-form"><h2>{t({ en: "Tell us about the evening", fr: "Parlez-nous de la soirée", ar: "حدّثنا عن السهرة", da: "عاود لينا على السهرة" })}</h2><p className="oe-muted">{t({ en: "We reply within one working day with dates and menus.", fr: "Nous répondons sous un jour ouvré avec des dates et des menus.", ar: "نردّ خلال يوم عمل واحد بالمواعيد والقوائم.", da: "كنجاوبو ف ظرف نهار خدمة بالتواريخ والمنيوات." })}</p><EventForm /></div>
      </section>
    </>
  );
}
