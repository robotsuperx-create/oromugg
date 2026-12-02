import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { Espace } from "../../../Espace";

export const generateMetadata = () => pageMeta(I18N, "/espace-client/documents", { title: { fr: "Espace client · Documents", en: "Client area · Files", ar: "فضاء العميل · المستندات", da: "الفضاء ديال الكليان · الملفات" }, robots: { index: false } });

export default function Page() {
  return <Espace tab="documents" />;
}
