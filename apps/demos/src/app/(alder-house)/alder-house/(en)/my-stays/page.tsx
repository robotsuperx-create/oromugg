import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { MyStays } from "../../MyStays";

export const generateMetadata = () => pageMeta(I18N, "/my-stays", {
  title: L.myStays,
  description: { en: "Find, change or cancel a booking at The Alder House.", fr: "Retrouvez, modifiez ou annulez une réservation à The Alder House.", ar: "ابحث عن حجز في The Alder House أو عدّله أو ألغِه.", da: "لقا، بدّل ولا لغي الحجز ديالك ف The Alder House." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/my-stays`, label: t(L.myStays) }]} title={t(L.myStays)} intro={t({ en: "Your bookings, with everything you need to change or cancel them.", fr: "Vos réservations, avec tout ce qu’il faut pour les modifier ou les annuler.", ar: "حجوزاتك، مع كل ما تحتاجه لتعديلها أو إلغائها.", da: "الحجوزات ديالك، مع كلشي اللي خاصك باش تبدلهم ولا تلغيهم." })} />
      <MyStays />
    </>
  );
}
