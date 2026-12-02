import type { ReactNode } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { ContactForm } from "./ContactForm";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  description: { en: "Call, email or visit Northgate Realty on Canal Street.", fr: "Appelez, écrivez ou passez chez Northgate Realty, sur Canal Street.", ar: "اتصل بـNorthgate Realty أو راسلها أو زُرها في Canal Street.", da: "عيّط، كتب ولا دوز عند Northgate Realty ف Canal Street." },
});

export default async function Contact() {
  const { t } = await getI18n(I18N);
  const T = (s: string) => <bdi dir="ltr">{s}</bdi>;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/contact`, label: t({ en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) }]} eyebrow={t({ en: "Contact", fr: "Contact", ar: "تواصل", da: "تواصل" })} title={t({ en: "Talk to an agent", fr: "Parler à un agent", ar: "تحدّث إلى وكيل", da: "هضر مع وكيل" })} intro={t<ReactNode>({ en: "Weekdays 9:00–19:00, Saturdays 10:00–16:00. We reply to every message the same day.", fr: "En semaine de 9 h à 19 h, le samedi de 10 h à 16 h. Nous répondons à chaque message le jour même.", ar: <>أيام الأسبوع {T("9:00–19:00")}، والسبت {T("10:00–16:00")}. نردّ على كل رسالة في اليوم نفسه.</>, da: <>من الاثنين للجمعة {T("9:00–19:00")}، والسبت {T("10:00–16:00")}. كنجاوبو على كل ميساج فنفس النهار.</> })} />
      <section className="ng-block ng-contact">
        <ContactForm />
        <aside className="ng-office">
          <h2>{t({ en: "The office", fr: "L’agence", ar: "المكتب", da: "البيرو" })}</h2>
          <p dir="ltr">480 Canal Street<br />Northgate, IL 60614</p>
          <p><a href="tel:+13125550100" dir="ltr">(312) 555-0100</a><br /><a href="mailto:hello@northgate.example" dir="ltr">hello@northgate.example</a></p>
          <dl>
            <div><dt>{t({ en: "Monday to Friday", fr: "Du lundi au vendredi", ar: "من الاثنين إلى الجمعة", da: "من الاثنين للجمعة" })}</dt><dd dir="ltr">{t({ en: "9:00 – 19:00", fr: "9 h – 19 h", ar: "9:00 – 19:00" })}</dd></div>
            <div><dt>{t({ en: "Saturday", fr: "Samedi", ar: "السبت", da: "السبت" })}</dt><dd dir="ltr">{t({ en: "10:00 – 16:00", fr: "10 h – 16 h", ar: "10:00 – 16:00" })}</dd></div>
            <div><dt>{t({ en: "Sunday", fr: "Dimanche", ar: "الأحد", da: "الحد" })}</dt><dd>{t({ en: "Viewings only", fr: "Visites uniquement", ar: "الزيارات فقط", da: "غير الزيارات" })}</dd></div>
          </dl>
          <p className="ng-muted">{t({ en: "Two minutes from Canal Street station. Free parking behind the building.", fr: "À deux minutes de la gare de Canal Street. Parking gratuit derrière le bâtiment.", ar: "على بعد دقيقتين من محطة Canal Street. موقف سيارات مجاني خلف المبنى.", da: "جوج دقايق من المحطة ديال Canal Street. باركينغ فابور من اللور ديال العمارة." })}</p>
        </aside>
      </section>
    </>
  );
}
