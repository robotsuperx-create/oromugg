import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { Espace } from "../../../Espace";

export const generateMetadata = () => pageMeta(I18N, "/espace-client/echeances", { title: { fr: "Espace client · Échéances", en: "Client area · Deadlines", ar: "فضاء العميل · الآجال", da: "الفضاء ديال الكليان · الآجال" }, robots: { index: false } });

export default function Page() {
  return <Espace tab="echeances" />;
}
