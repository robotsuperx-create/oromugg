import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { FiscalCalendar } from "../../FiscalCalendar";

const TITLE = { fr: "Calendrier fiscal", en: "Tax calendar", ar: "الرزنامة الضريبية", da: "الأجندة ديال الضرائب" };
export const generateMetadata = () => pageMeta(I18N, "/calendrier-fiscal", {
  title: { fr: "Calendrier fiscal 2026-2027", en: "Tax calendar 2026-2027", ar: "الرزنامة الضريبية 2026-2027", da: "الأجندة ديال الضرائب 2026-2027" },
  description: { fr: "TVA, impôt sur les sociétés, CFE, DSN, URSSAF : vos échéances fiscales et sociales sur douze mois, selon votre forme juridique, à ajouter à votre agenda.", en: "VAT, corporation tax, CFE, payroll filings, URSSAF: your tax and payroll deadlines over twelve months, by legal form, ready to add to your calendar.", ar: "ضريبة القيمة المضافة، والضريبة على الشركات، وCFE، والتصريح الاجتماعي، وURSSAF: آجالك الضريبية والاجتماعية على مدى اثني عشر شهرًا حسب شكلك القانوني، لإضافتها إلى رزنامتك.", da: "الـTVA، الضريبة على الشركات، CFE، التصريح الاجتماعي، URSSAF: الآجال ديالك على 12 شهر، على حساب الشكل القانوني، باش تزيدهم للأجندة ديالك." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/calendrier-fiscal`, label: t(TITLE) }]} eyebrow={t({ fr: "Outil gratuit", en: "Free tool", ar: "أداة مجانية", da: "أداة فابور" })} title={t({ fr: "Votre calendrier fiscal, sur douze mois.", en: "Your tax calendar, twelve months ahead.", ar: "رزنامتك الضريبية، على اثني عشر شهرًا.", da: "الأجندة ديال الضرائب ديالك، على 12 شهر." })} intro={t({ fr: "Indiquez votre forme juridique, votre régime de TVA et votre date de clôture : nous calculons vos échéances et vous pouvez les ajouter à votre agenda, avec un rappel trois jours avant.", en: "Enter your legal form, VAT scheme and year-end date: we work out your deadlines and you can add them to your calendar, with a reminder three days before.", ar: "أدخل شكلك القانوني ونظام الضريبة وتاريخ الإقفال: نحسب آجالك ويمكنك إضافتها إلى رزنامتك، مع تذكير قبلها بثلاثة أيام.", da: "دخّل الشكل القانوني، النظام ديال الـTVA وتاريخ الإغلاق: كنحسبو الآجال ديالك وتقدر تزيدهم للأجندة، مع تفكير تلت أيام قبل." })} />
      <section className="cm-section cm-section-tight"><FiscalCalendar /></section>
    </>
  );
}
