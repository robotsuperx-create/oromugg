// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { Cursor } from "@/kit/cine";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/archivo-black/400.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: Cairo Black for the dense, exact headlines, IBM Plex Sans Arabic for text and the read-outs.
// Arabic glyphs only, so English and French pages never download them.
import "@fontsource/cairo/arabic-800.css";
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
        en: "Vantage Orbital — See the whole planet, every ninety minutes",
        fr: "Vantage Orbital — Voir toute la planète, toutes les quatre-vingt-dix minutes",
        ar: "Vantage Orbital — شاهد الكوكب كلّه، كل تسعين دقيقة",
        da: "Vantage Orbital — شوف الأرض كاملة، كل تسعين دقيقة",
      }),
      template: "%s — Vantage Orbital",
    },
    description: t({
      en: "Earth-observation imagery from a constellation of 48 satellites: 30 cm resolution, any point on Earth every 90 minutes, change alerts and analysis-ready delivery.",
      fr: "Imagerie d’observation de la Terre par une constellation de 48 satellites : résolution de 30 cm, n’importe quel point du globe toutes les 90 minutes, alertes de changement et livraison prête à l’analyse.",
      ar: "صور رصد الأرض من كوكبة من 48 قمرًا صناعيًا: دقّة 30 سم، وأي نقطة على الأرض كل 90 دقيقة، وتنبيهات بالتغييرات، وتسليم جاهز للتحليل.",
      da: "تصاور ديال مراقبة الأرض من 48 ساتل: دقة 30 سم، أي بلاصة ف الأرض كل 90 دقيقة، تنبيهات ملي يتبدّل شي حاجة، وتسليم واجد للتحليل.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="vantage" i18n={{ site: I18N, lang: i.lang }}>
          <div className="vt" id="top">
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
