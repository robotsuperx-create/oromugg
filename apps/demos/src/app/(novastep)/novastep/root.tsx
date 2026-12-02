// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/barlow-condensed/900-italic.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
// Arabic and Darija: Cairo at its heaviest for the headlines (it carries the sport weight the
// condensed italic has in Latin), IBM Plex Sans Arabic for text. Arabic glyphs only.
import "@fontsource/cairo/arabic-700.css";
import "@fontsource/cairo/arabic-900.css";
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
        en: "Novastep — Leave the ground",
        fr: "Novastep — Quittez le sol",
        ar: "Novastep — اترك الأرض",
        da: "Novastep — خلّي الأرض موراك",
      }),
      template: "%s — Novastep",
    },
    description: t({
      en: "Three shoes made in one hall in Rotterdam: the Halo road runner, the Origin 77 court classic and the Pulse basketball shoe. Build your pair in the studio and find your size in a minute.",
      fr: "Trois chaussures fabriquées dans un seul hall à Rotterdam : la Halo pour la route, l’Origin 77 classique de court et la Pulse pour le basket. Créez votre paire au studio et trouvez votre taille en une minute.",
      ar: "ثلاثة أحذية تُصنع في قاعة واحدة في روتردام: Halo للجري على الطريق، وOrigin 77 الكلاسيكي للملاعب، وPulse لكرة السلة. صمّم زوجك في الاستوديو واعثر على مقاسك في دقيقة.",
      da: "تلاتة د السبرديلات مصنوعين ف هال واحد ف روتردام: Halo للجري فالطريق، Origin 77 الكلاسيك ديال التيران، وPulse للباسكيط. صاوب الجوج ديالك فالستوديو ولقا القياس ديالك ف دقيقة.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="novastep" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ns" id="top" data-no-motion>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
