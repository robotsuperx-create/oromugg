import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ALL, BASE, DIET_MARK, DRINKS } from "../../data";
import { I18N } from "../../i18n";
import { Facts, Masthead } from "../../Masthead";
import { MenuView } from "../../MenuView";

export const generateMetadata = () => pageMeta(I18N, "/menu", {
  title: { en: "Menu & wine", fr: "Carte & vins", ar: "القائمة والنبيذ", da: "المنيو والنبيذ" },
  description: {
    en: "Wood-fired small plates, whole fish and lamb, house desserts and a short list of Greek and Sicilian wines.",
    fr: "Petites assiettes au feu de bois, poisson entier et agneau, desserts maison et une courte liste de vins grecs et siciliens.",
    ar: "أطباق صغيرة من فرن الحطب، سمك كامل ولحم خروف، حلويات من مطبخنا وقائمة قصيرة من النبيذ اليوناني والصقلي.",
    da: "طباسل صغار من فران الحطب، حوت كامل ولحم الحولي، حلو ديال الدار وليستة قصيرة ديال النبيذ اليوناني والصقلي.",
  },
});

export default async function Menu() {
  const { t } = await getI18n(I18N);
  const marks = `${t(DIET_MARK.V)}, ${t(DIET_MARK.VG)} ${t({ en: "and", fr: "et", ar: "و", da: "و" })} ${t(DIET_MARK.GF)}`;
  return (
    <>
      <Masthead
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/menu`, label: t({ en: "Menu", fr: "Carte", ar: "القائمة", da: "المنيو" }) }]}
        hand={t({ en: "changes with the season", fr: "change avec les saisons", ar: "تتغيّر مع الفصول", da: "كيتبدّل مع الفصول" })}
        title={t({ en: "The menu", fr: "La carte", ar: "القائمة", da: "المنيو" })}
        intro={t({
          en: "Everything is cooked over oak and made to share. For two people we suggest two or three small plates and one dish from the fire.",
          fr: "Tout est cuit au feu de chêne et se partage. Pour deux, nous conseillons deux ou trois petites assiettes et un plat du feu.",
          ar: "كل شيء يُطهى على خشب البلوط ويُقدَّم للمشاركة. لشخصين، نقترح طبقين أو ثلاثة من الأطباق الصغيرة وطبقًا واحدًا من النار.",
          da: "كلشي كيطيب على حطب البلوط وباش يتقسم. لجوج د الناس، كنقترحو جوج ولا تلاتة طباسل صغار وطبسيل واحد من العافية.",
        })}
        photo={{ src: "/img/olive-ember/table.webp", alt: t({ en: "A table seen from above: octopus, flatbread and burrata in the middle, two hands reaching in", fr: "Une table vue d’en haut : poulpe, galette et burrata au centre, deux mains qui se servent", ar: "طاولة من الأعلى: أخطبوط وخبز وبوراتا في الوسط، ويدان تمتدّان إليها", da: "طابلة من الفوق: قرنيط وخبز وبوراتا ف الوسط، وجوج يدين كيمدّو" }), width: 1264, height: 848, position: "50% 55%", caption: t({ en: "Everything lands in the middle of the table", fr: "Tout arrive au milieu de la table", ar: "كل شيء يوضع في وسط الطاولة", da: "كلشي كيتحط ف وسط الطابلة" }) }}
      >
        <Facts items={[
          [t({ en: "On tonight", fr: "Ce soir", ar: "الليلة", da: "هاد الليلة" }), t({ en: `${ALL.length} plates`, fr: `${ALL.length} assiettes`, ar: `${ALL.length} طبقًا`, da: `${ALL.length} طبسيل` })],
          [t({ en: "By the glass", fr: "Au verre", ar: "بالكأس", da: "بالكاس" }), t({ en: `${DRINKS[0].items.length} wines`, fr: `${DRINKS[0].items.length} vins`, ar: `${DRINKS[0].items.length} أنواع من النبيذ`, da: `${DRINKS[0].items.length} د النبيذ` })],
          [t({ en: "Marked", fr: "Repères", ar: "الرموز", da: "العلامات" }), marks],
        ]} />
      </Masthead>
      <MenuView />
    </>
  );
}
