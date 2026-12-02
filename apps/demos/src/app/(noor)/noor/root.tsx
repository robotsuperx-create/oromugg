// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { Cursor } from "@/kit/cine";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: El Messiri for the fine, high-fashion headlines, Tajawal for text and the small capitals.
// Arabic glyphs only, so English and French pages never download them.
import "@fontsource/el-messiri/arabic-400.css";
import "@fontsource/el-messiri/arabic-500.css";
import "@fontsource/el-messiri/arabic-600.css";
import "@fontsource/tajawal/arabic-400.css";
import "@fontsource/tajawal/arabic-500.css";
import "@/kit/cine/cine.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Noor Parfums — A scent is a place you can return to",
        fr: "Noor Parfums — Un parfum est un lieu où l’on peut revenir",
        ar: "Noor Parfums — العطر مكان يمكنك أن تعود إليه",
        da: "Noor Parfums — العطر بلاصة تقدر ترجع ليها",
      }),
      template: "%s — Noor Parfums",
    },
    description: t({
      en: "A perfume house in Grasse and Paris since 1931. Four perfumers, one scent each a year, refillable bottles and consultations by appointment.",
      fr: "Une maison de parfum à Grasse et à Paris depuis 1931. Quatre parfumeurs, un parfum chacun par an, des flacons rechargeables et des consultations sur rendez-vous.",
      ar: "دار عطور في غراس وباريس منذ 1931. أربعة عطّارين، عطر واحد لكلّ منهم في السنة، وقوارير قابلة لإعادة التعبئة، واستشارات بموعد.",
      da: "دار ديال العطور ف غراس وباريس من 1931. ربعة ديال العطّارين، كل واحد عطر واحد ف العام، قرعات كيتعاودو يتعمرو، واستشارات بالموعد.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="noor" i18n={{ site: I18N, lang: i.lang }}>
          <div className="nr" id="top">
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
