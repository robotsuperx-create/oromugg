import { PageHero } from "@/kit/chrome";
import { Terms } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { ADDRESS, BASE, EMAIL } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms & disclaimer", fr: "Conditions et avertissement", ar: "الشروط وإخلاء المسؤولية", da: "الشروط وإخلاء المسؤولية" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms lang={lang} site={{ name: "Harlow & Price", base: BASE, email: EMAIL, address: ADDRESS }} />
      <section className="kit-legal">
        <h2>{t({ en: "Legal disclaimer", fr: "Avertissement juridique", ar: "إخلاء المسؤولية القانونية", da: "إخلاء المسؤولية القانونية" })}</h2>
        <p>{t({
          en: "This website is attorney advertising. The information on it is general information, not legal advice, and reading it or sending us a message doesn't create an attorney–client relationship. That relationship begins only when we have checked for conflicts and we both sign an engagement letter.",
          fr: "Ce site constitue une publicité d’avocats. Les informations qu’il contient sont générales et ne constituent pas un conseil juridique ; les lire ou nous envoyer un message ne crée pas de relation avocat-client. Cette relation ne commence qu’une fois les conflits d’intérêts vérifiés et la lettre de mission signée par les deux parties.",
          ar: "هذا الموقع إعلان صادر عن محامين. والمعلومات الواردة فيه معلومات عامة وليست استشارة قانونية، وقراءتها أو مراسلتنا لا تُنشئ علاقة بين محامٍ وموكّل. فهذه العلاقة لا تبدأ إلا بعد أن نتحقق من عدم تعارض المصالح ونوقّع كلانا خطاب تكليف.",
          da: "هاد الموقع إشهار ديال المحامين. المعلومات اللي فيه معلومات عامة، ماشي استشارة قانونية، وإلا قريتيها ولا صيفطتي لينا ميساج ما كتولّيش بيناتنا علاقة ديال محامي وكليان. هاد العلاقة كتبدا غير من بعد ما نتحققو من التعارض ف المصالح ونسينيو بجوج رسالة التكليف.",
        })}</p>
        <p>{t({
          en: "Descriptions of typical matters don't predict the outcome of yours. Every case depends on its own facts.",
          fr: "La description de dossiers types ne préjuge pas de l’issue du vôtre. Chaque affaire dépend de ses propres faits.",
          ar: "وصف القضايا النموذجية لا يتنبأ بنتيجة قضيتك. فكل قضية تتوقف على وقائعها الخاصة.",
          da: "الوصف ديال الملفات العادية ما كيقولش شنو غادي تكون النتيجة ديال الملف ديالك. كل قضية كتتعلق بالوقائع ديالها.",
        })}</p>
      </section>
    </>
  );
}
