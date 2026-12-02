// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { Cursor } from "@/kit/cine";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: Noto Kufi Arabic for the heavy industrial headlines, IBM Plex Sans Arabic for text and
// the stencilled labels. Arabic glyphs only, so English and French pages never download them.
import "@fontsource/noto-kufi-arabic/arabic-600.css";
import "@fontsource/noto-kufi-arabic/arabic-800.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "@/kit/cine/cine.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Meridian Freight — We move the things that move the world",
        fr: "Meridian Freight — Nous transportons ce qui fait tourner le monde",
        ar: "Meridian Freight — ننقل ما يحرّك العالم",
        da: "Meridian Freight — كنهزّو الحوايج اللي كتحرّك الدنيا",
      }),
      template: "%s — Meridian Freight",
    },
    description: t({
      en: "Road, rail, ocean and air freight across 31 countries from eight hubs. A firm quote in two working hours and a live tracking link for every load.",
      fr: "Fret routier, ferroviaire, maritime et aérien dans 31 pays depuis huit plateformes. Un prix ferme en deux heures ouvrées et un lien de suivi en direct pour chaque chargement.",
      ar: "شحن بري وسككي وبحري وجوي في 31 دولة انطلاقًا من ثمانية مراكز. عرض سعر نهائي خلال ساعتي عمل، ورابط تتبّع مباشر لكل شحنة.",
      da: "الشحن فالطريق، فالتران، فالبحر وفالطيارة ف 31 بلاد من تمنية ديال المراكز. ثمن نهائي ف جوج سوايع ديال الخدمة، ولينك باش تتبّع كل شحنة مباشرة.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="meridian" i18n={{ site: I18N, lang: i.lang }}>
          <div className="md" id="top">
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
