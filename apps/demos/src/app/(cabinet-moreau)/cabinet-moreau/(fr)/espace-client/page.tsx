import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../i18n";
import { Espace } from "../../Espace";

export const generateMetadata = () => pageMeta(I18N, "/espace-client", {
  title: { fr: "Espace client", en: "Client area", ar: "فضاء العميل", da: "الفضاء ديال الكليان" },
  description: { fr: "Déposez vos pièces, suivez vos échéances, validez vos déclarations et échangez avec votre comptable.", en: "Upload your documents, follow your deadlines, approve your returns and talk to your accountant.", ar: "أودع وثائقك، وتابع آجالك، وصادق على تصريحاتك، وتواصل مع محاسبك.", da: "حط الوراق ديالك، تبع الآجال، صادق على التصريحات وتواصل مع المحاسب ديالك." },
  robots: { index: false },
});

export default function Page() {
  return <Espace tab="accueil" />;
}
