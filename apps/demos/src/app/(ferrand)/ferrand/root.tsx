// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { Cursor } from "@/kit/cine";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: Amiri, a book naskh with the stroke contrast of a Didone, for the display; IBM Plex Sans
// Arabic for text and the small engraved labels. Arabic glyphs only, so English and French pages never load them.
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@/kit/cine/cine.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Ferrand & Co. — Time, made by hand in the Vallée de Joux since 1884",
        fr: "Ferrand & Co. — Le temps, fait main à la Vallée de Joux depuis 1884",
        ar: "Ferrand & Co. — وقتٌ يُصنع باليد في وادي جو منذ 1884",
        da: "Ferrand & Co. — الوقت مصنوع باليد ف وادي جو من 1884",
      }),
      template: "%s — Ferrand & Co.",
    },
    description: t({
      en: "Haute horlogerie from Le Sentier: four hundred watches a year with a 312-part in-house movement, 72 hours of reserve and one watchmaker per piece. Private viewings by appointment.",
      fr: "Haute horlogerie du Sentier : quatre cents montres par an, un mouvement maison de 312 composants, 72 heures de réserve et un horloger par pièce. Présentations privées sur rendez-vous.",
      ar: "ساعات فاخرة من لو سانتييه: أربعمئة ساعة في السنة بحركة من صنع الدار تضم 312 قطعة، واحتياطي طاقة لمدة 72 ساعة، وصانع ساعات واحد لكل قطعة. عروض خاصة بموعد مسبق.",
      da: "ساعات راقية من لو سانتييه: ربعمية ساعة ف العام، بحركة مصنوعة عندنا فيها 312 قطعة، 72 ساعة ديال الاحتياط، وصانع واحد لكل ساعة. عروض خاصة غير بالموعد.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="ferrand" i18n={{ site: I18N, lang: i.lang }}>
          <div className="fr" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
          <Cursor />
        </DemoShell>
      </body>
    </html>
  );
}
