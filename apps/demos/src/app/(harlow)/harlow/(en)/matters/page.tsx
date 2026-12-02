import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Matters } from "../../Matters";

export const generateMetadata = () => pageMeta(I18N, "/matters", { title: L.requests, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/matters`, label: t(L.requests) }]} title={t(L.requests)}
        intro={t({ en: "Everything you've sent us from this browser, with where each one stands.", fr: "Tout ce que vous nous avez envoyé depuis ce navigateur, et où en est chaque demande.", ar: "كل ما أرسلته إلينا من هذا المتصفح، مع حالة كل طلب.", da: "كلشي اللي صيفطتي لينا من هاد المتصفح، وفين وصل كل طلب." })} />
      <Matters />
    </>
  );
}
