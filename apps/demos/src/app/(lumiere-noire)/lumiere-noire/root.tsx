// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
// Archivo from a hairline 100 for the monuments to 500 for labels: one family, the weight is the light.
import "@fontsource/archivo/100.css";
import "@fontsource/archivo/200.css";
import "@fontsource/archivo/300.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
// Arabic and Darija: Noto Kufi Arabic, the same geometric logic, thin for headlines and regular for text.
// Arabic glyphs only, so English and French pages never download them.
import "@fontsource/noto-kufi-arabic/arabic-200.css";
import "@fontsource/noto-kufi-arabic/arabic-300.css";
import "@fontsource/noto-kufi-arabic/arabic-400.css";
import "@fontsource/noto-kufi-arabic/arabic-500.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Lumière Noire — Light is the first ingredient",
        fr: "Lumière Noire — La lumière est le premier ingrédient",
        ar: "Lumière Noire — الضوء هو المكوّن الأول",
        da: "Lumière Noire — الضو هو أول مكوّن",
      }),
      template: "%s — Lumière Noire",
    },
    description: t({
      en: "A Paris skincare and beauty house: a cleanser, a cream, a night serum and a lipstick, in vessels drawn like architecture. Skin diagnostic and free skin readings.",
      fr: "Une maison de soin et de beauté parisienne : un nettoyant, une crème, un sérum de nuit et un rouge, dans des flacons dessinés comme une architecture. Diagnostic et lectures de peau gratuites.",
      ar: "دار باريسية للعناية والجمال: منظّف، وكريم، وسيروم ليلي، وأحمر شفاه، في عبوات مرسومة كالعمارة. تشخيص للبشرة وقراءات مجانية.",
      da: "دار باريسية ديال العناية والزين: منظّف، كريمة، سيروم ديال الليل وروج، ف قراعي مرسومين بحال العمارة. تشخيص البشرة وقراية فابور.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="lumiere-noire" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ln" id="top">
            <Header />
            <main id="main" data-no-motion="">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
