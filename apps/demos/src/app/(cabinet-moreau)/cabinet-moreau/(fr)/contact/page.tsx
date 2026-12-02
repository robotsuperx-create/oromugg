import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, EMAIL, HOURS, PHONE, PHONE_HREF } from "../../data";
import { I18N } from "../../i18n";
import { ContactForm } from "../../Widgets";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { fr: "Contact et accès", en: "Contact and directions", ar: "الاتصال والوصول", da: "التواصل وكيفاش توصل" },
  description: { fr: "Écrivez au Cabinet Moreau, appelez-nous ou passez au 14 rue Vauban, Lyon 6e. Réponse sous 24 heures ouvrées.", en: "Write to Cabinet Moreau, call us or drop by at 14 rue Vauban, Lyon 6th. Reply within one working day.", ar: "راسل Cabinet Moreau، أو اتصل بنا، أو زرنا في 14 شارع فوبان، ليون 6. نرد خلال 24 ساعة عمل.", da: "كتب ل Cabinet Moreau، عيط لينا ولا دوز عندنا ف 14 زنقة فوبان، ليون 6. كنجاوبو ف 24 ساعة ديال الخدمة." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/contact`, label: t({ fr: "Contact", en: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) }]} eyebrow={t({ fr: "Réponse sous 24 heures ouvrées", en: "Reply within one working day", ar: "رد خلال 24 ساعة عمل", da: "جواب ف 24 ساعة ديال الخدمة" })} title={t({ fr: "Nous écrire", en: "Write to us", ar: "راسلنا", da: "كتب لينا" })} intro={t({ fr: "Une question sur nos offres, un projet de création, un changement d’expert-comptable : dites-nous tout, nous revenons vers vous rapidement.", en: "A question about our packages, a business you want to start, a change of accountant: tell us everything and we’ll get back to you quickly.", ar: "سؤال حول عروضنا، أو مشروع تأسيس، أو تغيير خبير محاسب: أخبرنا بكل شيء، وسنعود إليك بسرعة.", da: "سؤال على العروض ديالنا، مشروع تأسيس، ولا بغيتي تبدل المحاسب: قول لينا كلشي، وغادي نرجعو ليك دغيا." })} />
      <section className="cm-section cm-contact">
        <div className="cm-contact-form"><ContactForm /></div>
        <aside className="cm-contact-side">
          <img src="/img/cabinet-moreau/lyon.webp" alt={t({ fr: "Les quais de Saône et Fourvière au coucher du soleil", en: "The banks of the Saône and Fourvière at sunset", ar: "ضفاف نهر الساون وفورفيير عند الغروب", da: "الضفاف ديال واد الساون وفورفيير مع الغروب" })} width={1200} height={897} loading="lazy" decoding="async" />
          <dl className="cm-facts">
            <div><dt>{t({ fr: "Adresse", en: "Address", ar: "العنوان", da: "العنوان" })}</dt><dd><bdi>{ADDRESS}</bdi><br />{t({ fr: <>2<sup>e</sup> étage, interphone « Moreau »</>, en: <>2nd floor, buzzer “Moreau”</>, ar: <>الطابق الثاني، الجرس «Moreau»</>, da: <>الطبقة التانية، الصونيط «Moreau»</> })}</dd></div>
            <div><dt>{t({ fr: "Téléphone", en: "Phone", ar: "الهاتف", da: "التيليفون" })}</dt><dd><a href={`tel:${PHONE_HREF}`} dir="ltr">{PHONE}</a></dd></div>
            <div><dt>{t({ fr: "E-mail", en: "Email", ar: "البريد الإلكتروني", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
            <div><dt>{t({ fr: "Horaires", en: "Hours", ar: "أوقات العمل", da: "الأوقات" })}</dt><dd>{t(HOURS)}</dd></div>
            <div><dt>{t({ fr: "Accès", en: "Getting here", ar: "الوصول", da: "كيفاش توصل" })}</dt><dd>{t({ fr: "Métro A : stations Foch et Masséna. Stationnement payant dans la rue.", en: "Metro line A: Foch and Masséna stations. Paid street parking.", ar: "الميترو A: محطتا Foch وMasséna. وقوف السيارات بالأداء في الشارع.", da: "الميترو A: محطة Foch وMasséna. الباركينغ بالفلوس فالزنقة." })}</dd></div>
          </dl>
          <p><a className="cm-more" href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer">{t({ fr: "Voir l’itinéraire →", en: "Get directions →", ar: "عرض المسار ←", da: "شوف الطريق ←" })}</a></p>
          <p className="cm-muted">{t({ fr: <>Déjà client ? Écrivez à votre interlocutrice depuis votre <Link href={`${BASE}/espace-client/messages`}>espace client</Link>.</>, en: <>Already a client? Write to your contact from your <Link href={`${BASE}/espace-client/messages`}>client area</Link>.</>, ar: <>عميل بالفعل؟ راسل المسؤولة عن ملفك من <Link href={`${BASE}/espace-client/messages`}>فضاء العميل</Link>.</>, da: <>ديجا كليان؟ كتب للي متبعة الملف ديالك من <Link href={`${BASE}/espace-client/messages`}>الفضاء ديالك</Link>.</> })}</p>
        </aside>
      </section>
    </>
  );
}
