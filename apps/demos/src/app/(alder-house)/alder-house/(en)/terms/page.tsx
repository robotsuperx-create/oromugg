import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { Terms } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { ADDRESS, BASE, EMAIL } from "../../data";
import { I18N } from "../../i18n";

const TITLE: Tx = { en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const usd = (n: number) => i.money(n, "USD", { maximumFractionDigits: 0 });
  const ITEMS: Tx[] = [
    { en: "Rates are per room per night and include breakfast. Friday and Saturday nights are 20% above the weeknight rate. Taxes of 12% are added.", fr: "Les tarifs s’entendent par chambre et par nuit, petit-déjeuner compris. Les nuits du vendredi et du samedi sont 20 % au-dessus du tarif en semaine. Des taxes de 12 % s’ajoutent.", ar: "الأسعار لكل غرفة في الليلة وتشمل الفطور. ليالي الجمعة والسبت أعلى بنسبة 20% من سعر وسط الأسبوع. وتُضاف ضرائب بنسبة 12%.", da: "الأثمنة لكل بيت ف الليلة وفيها الفطور. ليالي الجمعة والسبت كيزيدو ب 20% على الثمن ديال وسط السيمانة. وكتزاد الضرائب ديال 12%." },
    { en: "Saturday nights require a two-night stay.", fr: "Les nuits du samedi exigent un séjour de deux nuits.", ar: "تتطلب ليالي السبت إقامة من ليلتين.", da: "ليلة السبت خاصها إقامة ديال جوج ليالي." },
    { en: "No deposit is taken. The full amount is settled at the end of your stay.", fr: "Aucun acompte n’est demandé. La totalité est réglée à la fin de votre séjour.", ar: "لا يُؤخذ أي عربون. ويُدفع المبلغ كاملًا في نهاية إقامتك.", da: "ما كناخدو حتى عربون. والمبلغ كامل كيتخلّص ف اللخر ديال الإقامة ديالك." },
    { en: "You can cancel free of charge up to 7 days before arrival. Inside 7 days, or if you don't arrive, the first night is charged.", fr: "Vous pouvez annuler sans frais jusqu’à 7 jours avant l’arrivée. Dans les 7 derniers jours, ou si vous ne venez pas, la première nuit est facturée.", ar: "يمكنك الإلغاء مجانًا حتى 7 أيام قبل الوصول. وخلال الأيام السبعة الأخيرة، أو إن لم تحضر، تُحتسب الليلة الأولى.", da: "تقدر تلغي فابور حتى ل 7 أيام قبل ما توصل. وف السبعة د الأيام اللخرين، ولا إلا ما جيتيش، كنحسبو الليلة اللولة." },
    { en: `Check-in is from 3pm to 8pm, check-out by 11am. Late check-out at 2pm is ${usd(50)} and confirmed the day before.`, fr: `L’arrivée se fait de 15:00 à 20:00, le départ avant 11:00. Le départ tardif à 14:00 coûte ${usd(50)} et se confirme la veille.`, ar: `الوصول من 3 عصرًا حتى 8 مساءً، والمغادرة قبل 11 صباحًا. والمغادرة المتأخرة الساعة 2 ظهرًا بـ${usd(50)} وتُؤكَّد في اليوم السابق.`, da: `الدخول من 3 د العشية حتى ل 8 د الليل، والخروج قبل 11 د الصباح. والخروج المعطّل مع 2 د العشية ب ${usd(50)} وكيتأكّد النهار اللي قبل.` },
    { en: `Dogs stay in the Fern garden rooms only, for ${usd(35)} a night.`, fr: `Les chiens ne sont admis que dans les chambres jardin Fern, pour ${usd(35)} la nuit.`, ar: `تقيم الكلاب في غرف حديقة Fern فقط، مقابل ${usd(35)} لليلة.`, da: `الكلاب كيباتو غير ف البيوت ديال Fern، ب ${usd(35)} لليلة.` },
  ];
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms lang={lang} site={{ name: "The Alder House", base: BASE, email: EMAIL, address: ADDRESS }} />
      <section className="kit-legal">
        <h2>{t({ en: "Booking terms", fr: "Conditions de réservation", ar: "شروط الحجز", da: "الشروط ديال الحجز" })}</h2>
        <ul>{ITEMS.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
      </section>
    </>
  );
}
