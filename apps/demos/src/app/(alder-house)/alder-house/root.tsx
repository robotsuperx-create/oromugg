// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
// Arabic and Darija: El Messiri, a warm hand-cut display face, beside Garamond for headings; Tajawal beside
// Lato for text. Arabic glyphs only, so English and French pages never download them.
import "@fontsource/el-messiri/arabic-400.css";
import "@fontsource/el-messiri/arabic-500.css";
import "@fontsource/tajawal/arabic-400.css";
import "@fontsource/tajawal/arabic-700.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "The Alder House — A twelve-room inn in the Hudson Valley",
        fr: "The Alder House — Une auberge de douze chambres dans la vallée de l’Hudson",
        ar: "The Alder House — نُزُل من اثنتي عشرة غرفة في وادي هدسون",
        da: "The Alder House — دار ضيافة فيها طناش ديال البيوت ف وادي هدسون",
      }),
      template: "%s — The Alder House",
    },
    description: t({
      en: "A small inn on twelve acres of woodland in Accord, New York. Garden rooms, fireside suites and supper by the fire. Book direct for the best rate.",
      fr: "Une petite auberge sur cinq hectares de bois à Accord, dans l’État de New York. Chambres jardin, suites avec cheminée et souper au coin du feu. Réservez en direct pour le meilleur tarif.",
      ar: "نُزُل صغير على خمسة هكتارات من الغابات في أكورد، نيويورك. غرف حديقة، وأجنحة بمدافئ، وعشاء بجانب النار. احجز مباشرة لأفضل سعر.",
      da: "دار ضيافة صغيرة ف خمسة هكتارات ديال الغابة ف أكورد، نيويورك. بيوت الجردة، أجنحة بالمدفأة، والعشا حدا العافية. حجز نيشان عندنا باش تاخد أحسن ثمن.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="alder-house" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ah" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
