import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { Espace } from "../../../Espace";

export const generateMetadata = () => pageMeta(I18N, "/espace-client/pieces", { title: { fr: "Espace client · Pièces", en: "Client area · Documents to upload", ar: "فضاء العميل · الوثائق", da: "الفضاء ديال الكليان · الوراق" }, robots: { index: false } });

export default function Page() {
  return <Espace tab="pieces" />;
}
