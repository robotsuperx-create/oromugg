import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, W } from "../../data";
import { I18N } from "../../i18n";
import { MyProjects } from "../../MyProjects";

export const generateMetadata = () => pageMeta(I18N, "/my-projects", { title: W.mine, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/my-projects`, label: t(W.mine) }]} title={t(W.mine)} intro={t({ en: "Your saved estimates side by side, and the site visits you've booked.", fr: "Vos estimations enregistrées côte à côte, et les visites que vous avez réservées.", ar: "تقديراتك المحفوظة جنبًا إلى جنب، والزيارات الميدانية التي حجزتها.", da: "التقديرات اللي حفظتي جنب لجنب، والزيارات اللي حجزتي." })} />
      <MyProjects />
    </>
  );
}
