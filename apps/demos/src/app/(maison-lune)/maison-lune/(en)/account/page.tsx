import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Account } from "../../Orders";

const TITLE = { en: "Your orders", fr: "Vos commandes", ar: "طلباتك", da: "الطلبات ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/account", { title: TITLE, robots: { index: false } });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/account`, label: t(TITLE) }]} title={t(TITLE)} eyebrow={t({ en: "Account", fr: "Compte", ar: "الحساب", da: "الحساب" })} intro={t({ en: "Track your orders and see what's on its way.", fr: "Suivez vos commandes et voyez ce qui est en route.", ar: "تابع طلباتك واطّلع على ما هو في الطريق.", da: "تبع الطلبات ديالك وشوف شنو اللي جاي فالطريق." })} />
      <Account />
    </>
  );
}
