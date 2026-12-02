// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
// Arabic and Darija: Noto Kufi Arabic, square and heavy like Archivo, for headings and labels; IBM Plex Sans
// Arabic, plain and open like Manrope, for text. Arabic glyphs only, so English and French pages never load them.
import "@fontsource/noto-kufi-arabic/arabic-500.css";
import "@fontsource/noto-kufi-arabic/arabic-700.css";
import "@fontsource/noto-kufi-arabic/arabic-800.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({ en: "Northgate Realty — Homes in Canal Quarter, Elm Park, Riverside & Station Hill", fr: "Northgate Realty — Biens à Canal Quarter, Elm Park, Riverside et Station Hill", ar: "Northgate Realty — منازل في Canal Quarter وElm Park وRiverside وStation Hill", da: "Northgate Realty — ديور ف Canal Quarter وElm Park وRiverside وStation Hill" }),
      template: "%s — Northgate Realty",
    },
    description: t({ en: "Search homes for sale and rent across four Northgate neighbourhoods, ranked by what matters to you. Transparent fees, free valuations.", fr: "Cherchez des biens à vendre et à louer dans quatre quartiers de Northgate, classés selon ce qui compte pour vous. Honoraires transparents, estimation gratuite.", ar: "ابحث عن منازل للبيع وللإيجار في أربعة أحياء من Northgate، مرتّبة حسب ما يهمّك. عمولة واضحة وتقييم مجاني.", da: "قلّب على ديور للبيع وللكرا ف ربعة د الحومات ف Northgate، مرتبين على حساب اللي مهم عندك. عمولة واضحة وتقييم فابور." }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="northgate" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ng" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
