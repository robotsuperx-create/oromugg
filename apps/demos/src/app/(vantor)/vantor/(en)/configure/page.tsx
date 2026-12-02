import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Configurator } from "../../Configurator";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/configure", {
  title: { en: "Configure your car", fr: "Configurer votre voiture", ar: "هيّئ سيارتك", da: "ركّب الطوموبيل ديالك" },
  description: {
    en: "Choose the model, paint, wheels, interior and packs of your Vantor, with the price and what fits together shown as you go. Save the build or take it to a night drive.",
    fr: "Choisissez le modèle, la teinte, les jantes, l’intérieur et les packs de votre Vantor, avec le prix et les compatibilités au fil des choix. Enregistrez la configuration ou essayez-la de nuit.",
    ar: "اختر طراز سيارتك من فانتور ولونها وعجلاتها ومقصورتها وباقاتها، مع السعر وما يتوافق معًا أثناء الاختيار. احفظ التهيئة أو جرّبها في قيادة ليلية.",
    da: "ختار الموديل، الصباغة، الروايض، الداخل والباقات ديال الـVantor ديالك، والثمن وشنو كيمشي مع شنو كيبانو وانت كتختار. سجّل التركيب ولا جرّبو ف الليل.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <div className="vm-studio">
      <header className="vm-studio-head">
        <h1>{t({ en: "Configure your car", fr: "Configurer votre voiture", ar: "هيّئ سيارتك", da: "ركّب الطوموبيل ديالك" })}</h1>
        <p>{t({
          en: "The white studio is where every Vantor is specified. Pick a car, then work down the list: the price and the strip of light follow each choice.",
          fr: "Le studio blanc est l’endroit où chaque Vantor est spécifiée. Choisissez une voiture, puis descendez la liste : le prix et la bande de lumière suivent chaque choix.",
          ar: "الاستوديو الأبيض هو المكان الذي تُحدَّد فيه مواصفات كل فانتور. اختر سيارة، ثم انزل في القائمة: السعر وشريط الضوء يتبعان كل اختيار.",
          da: "الستوديو البيض هو فين كتتحدد كل Vantor. ختار طوموبيل، ومن بعد هبط مع اللائحة: الثمن وخيط الضو كيتبعو كل اختيار.",
        })}</p>
      </header>
      <Configurator />
    </div>
  );
}
