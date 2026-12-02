import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, W } from "../../data";
import { I18N } from "../../i18n";
import { TrialPicker } from "../../TrialPicker";

export const generateMetadata = () => pageMeta(I18N, "/trial", {
  title: W.trial,
  description: {
    en: "Your first class at Forge Fitness is free. Pick a beginner-friendly class this week, no card needed.",
    fr: "Votre premier cours chez Forge Fitness est offert. Choisissez un cours accessible aux débutants cette semaine, sans carte bancaire.",
    ar: "حصتك الأولى في Forge Fitness مجانية. اختر حصة مناسبة للمبتدئين هذا الأسبوع، دون الحاجة إلى بطاقة.",
    da: "أول حصة ديالك ف Forge Fitness بلاش. ختار حصة مناسبة للمبتدئين هاد السيمانة، بلا كارطة.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/trial`, label: t(W.trial) }]} eyebrow={t({ en: "No card, no catch", fr: "Sans carte, sans piège", ar: "دون بطاقة ودون شروط خفية", da: "بلا كارطة، بلا تقوليب" })} title={t({ en: "FIRST CLASS FREE", fr: "PREMIER COURS OFFERT", ar: "الحصة الأولى مجانًا", da: "أول حصة بلاش" })}
        intro={t({ en: "Pick any beginner-friendly class in the next week. Arrive ten minutes early; your coach will show you around, set up your weights and scale everything to you.", fr: "Choisissez n’importe quel cours accessible aux débutants dans la semaine qui vient. Arrivez dix minutes en avance ; votre coach vous fera visiter, préparera vos charges et adaptera tout à votre niveau.", ar: "اختر أي حصة مناسبة للمبتدئين خلال الأسبوع القادم. احضر قبل عشر دقائق؛ وسيعرّفك مدرّبك على المكان، ويجهّز أوزانك، ويكيّف كل شيء على مستواك.", da: "ختار أي حصة مناسبة للمبتدئين ف السيمانة الجاية. جي عشر دقايق قبل؛ الكوتش ديالك يدورك ف البلاصة، يوجد ليك التقال ويقاد كلشي على قدك." })} />
      <TrialPicker />
    </>
  );
}
