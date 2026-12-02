import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, W } from "../../data";
import { Garage } from "../../Garage";
import { I18N } from "../../i18n";

const TITLE = { en: "Your garage", fr: "Votre garage", ar: "مرآبك", da: "الگاراج ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/garage", { title: TITLE, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <div className="vm-plain">
      <PageHero
        crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/garage`, label: t(TITLE) }]}
        title={t(TITLE)}
        intro={t({ en: "Your saved builds and booked drives, kept in this browser.", fr: "Vos configurations et vos essais réservés, conservés dans ce navigateur.", ar: "تهيئاتك المحفوظة وتجاربك المحجوزة، محفوظة في هذا المتصفح.", da: "التركيبات والتجارب اللي حجزتي، مسجّلين ف هاد المتصفح." })}
      />
      <Garage />
    </div>
  );
}
