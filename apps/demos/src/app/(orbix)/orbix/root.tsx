// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/unbounded/500.css";
import "@fontsource/unbounded/700.css";
import "@fontsource/unbounded/800.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
// Arabic and Darija: Noto Kufi Arabic is as geometric and wide as Unbounded for the headlines,
// IBM Plex Sans Arabic carries the text. Arabic glyphs only, so other pages never download them.
import "@fontsource/noto-kufi-arabic/arabic-500.css";
import "@fontsource/noto-kufi-arabic/arabic-700.css";
import "@fontsource/noto-kufi-arabic/arabic-800.css";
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
        en: "Orbix — Everything orbits your phone",
        fr: "Orbix — Tout gravite autour de votre téléphone",
        ar: "Orbix — كل شيء يدور حول هاتفك",
        da: "Orbix — كلشي كيدور على تيليفونك",
      }),
      template: "%s — Orbix",
    },
    description: t({
      en: "Magnetic cases, chargers, power banks, earbuds, mounts, lenses and cables, cut for your phone. Find what fits your model, build a bundle, free shipping over €60.",
      fr: "Coques magnétiques, chargeurs, batteries, écouteurs, supports, objectifs et câbles, taillés pour votre téléphone. Trouvez ce qui va à votre modèle, composez un lot, livraison offerte dès 60 €.",
      ar: "أغطية مغناطيسية وشواحن وبطاريات وسماعات وحوامل وعدسات وكوابل مفصّلة لهاتفك. اعرف ما يناسب طرازك، وكوّن حزمتك، والشحن مجاني فوق 60 يورو.",
      da: "كوكات مغناطيسية، شارجورات، باور بانك، سماعات، حوامل، عدسات وكابلات مفصّلين على تيليفونك. عرف شنو كيجي مع الموديل ديالك، دير الباك ديالك، والتوصيل فابور فوق 60 أورو.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="orbix" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ox" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
