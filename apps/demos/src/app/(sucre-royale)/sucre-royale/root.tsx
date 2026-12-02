// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
// Playfair Display at its blackest for the engraved, museum-scale headlines; Instrument Sans for the
// wall labels and everything you read or press.
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/playfair-display/900.css";
import "@fontsource/playfair-display/900-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
// Arabic and Darija: Aref Ruqaa for the headlines (a court hand, as ceremonious as the Didone), IBM Plex
// Sans Arabic for text. Arabic glyphs only, so English and French pages never download them.
import "@fontsource/aref-ruqaa/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Sucré Royale — Haute pâtisserie, Paris",
        fr: "Sucré Royale — Haute pâtisserie, Paris",
        ar: "Sucré Royale — حلويات راقية، باريس",
        da: "Sucré Royale — حلويات راقية، باريس",
      }),
      template: "%s — Sucré Royale",
    },
    description: t({
      en: "A pâtisserie on rue Cambon that shows its macarons, entremets and croissants like sculpture. Build a box of macarons, order a celebration cake, reserve a table.",
      fr: "Une pâtisserie rue Cambon qui expose ses macarons, entremets et croissants comme des sculptures. Composez un écrin de macarons, commandez un gâteau de fête, réservez une table.",
      ar: "محلّ حلويات في شارع كامبون يعرض الماكرون والأنتروميه والكرواسون كأنها منحوتات. ركّب علبة ماكرون، اطلب كعكة احتفال، واحجز طاولة.",
      da: "پاتيسري ف زنقة كامبون كتعرض الماكرون والأنتروميه والكرواسون بحال المنحوتات. ركّب علبة ماكرون، طلب گاطو ديال الحفلة، وحجز طبلة.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="sucre-royale" i18n={{ site: I18N, lang: i.lang }}>
          <div className="sr" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
