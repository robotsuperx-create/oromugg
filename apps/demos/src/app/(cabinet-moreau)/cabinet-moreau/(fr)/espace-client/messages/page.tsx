import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { Espace } from "../../../Espace";

export const generateMetadata = () => pageMeta(I18N, "/espace-client/messages", { title: { fr: "Espace client · Messages", en: "Client area · Messages", ar: "فضاء العميل · الرسائل", da: "الفضاء ديال الكليان · الميساجات" }, robots: { index: false } });

export default function Page() {
  return <Espace tab="messages" />;
}
