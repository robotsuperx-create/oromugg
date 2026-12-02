// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { Cursor } from "@/kit/cine";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: Noto Naskh Arabic for the quiet serif headlines, IBM Plex Sans Arabic for text and the
// small capitals. Arabic glyphs only, so English and French pages never download them.
import "@fontsource/noto-naskh-arabic/arabic-400.css";
import "@fontsource/noto-naskh-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@/kit/cine/cine.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Halden — Twelve cabins at 2,140 metres",
        fr: "Halden — Douze cabanes à 2 140 mètres",
        ar: "Halden — اثنا عشر كوخًا على ارتفاع 2,140 مترًا",
        da: "Halden — طناشن كوخ فوق 2,140 متر",
      }),
      template: "%s — Halden",
    },
    description: t({
      en: "A mountain retreat on a high lake in Norway: twelve timber cabins, a sauna on the water, one long table at night and no cars beyond the valley gate. Open all year.",
      fr: "Une retraite de montagne au bord d’un lac d’altitude en Norvège : douze cabanes en bois, un sauna sur l’eau, une grande table le soir et aucune voiture au-delà de la porte de la vallée. Ouvert toute l’année.",
      ar: "ملاذ جبلي على بحيرة عالية في النرويج: اثنا عشر كوخًا خشبيًا، وساونا على الماء، ومائدة طويلة واحدة في المساء، ولا سيارات بعد بوابة الوادي. مفتوح طوال السنة.",
      da: "بلاصة ف الجبل حدا بحيرة عالية ف النرويج: طناشن كوخ ديال الخشب، صونا فوق الما، طبلة طويلة وحدة فالليل، وحتى طوموبيل ما كتطلع من بعد باب الوادي. محلول العام كامل.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="halden" i18n={{ site: I18N, lang: i.lang }}>
          <div className="hd" id="top">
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
