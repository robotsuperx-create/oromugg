import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Admin } from "../../Orders";

const TITLE = { en: "Orders", fr: "Commandes", ar: "الطلبات", da: "الطلبات" };
export const generateMetadata = () => pageMeta(I18N, "/admin", { title: TITLE, robots: { index: false } });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/admin`, label: t(TITLE) }]} title={t(TITLE)} eyebrow={t({ en: "Shop owner view", fr: "Espace gérant", ar: "واجهة صاحب المتجر", da: "الواجهة ديال مول المحل" })} intro={t({ en: "Shop owner view: every order placed in the store, ready to pack and ship.", fr: "Espace gérant : toutes les commandes passées dans la boutique, prêtes à emballer et expédier.", ar: "واجهة صاحب المتجر: كل الطلبات المقدَّمة في المتجر، جاهزة للتغليف والإرسال.", da: "الواجهة ديال مول المحل: كاع الطلبات اللي تدارو فالمحل، واجدين للتغليف والإرسال." })} />
      <Admin />
    </>
  );
}
