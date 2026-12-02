// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/libre-caslon-text/400.css";
import "@fontsource/libre-caslon-text/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
// Arabic and Darija: Noto Naskh Arabic, a sober book naskh, beside Caslon for headings; IBM Plex Sans Arabic
// beside Source Sans for text. Arabic glyphs only, so English and French pages never download them.
import "@fontsource/noto-naskh-arabic/arabic-400.css";
import "@fontsource/noto-naskh-arabic/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Harlow & Price — Employment, property and family law in Boston",
        fr: "Harlow & Price — Droit du travail, immobilier et de la famille à Boston",
        ar: "Harlow & Price — قانون العمل والعقارات والأسرة في بوسطن",
        da: "Harlow & Price — قانون الشغل والعقار والأسرة ف بوسطن",
      }),
      template: "%s — Harlow & Price",
    },
    description: t({
      en: "A small Boston law firm with published flat fees. Tell us what happened and the right lawyer replies within one working day.",
      fr: "Un petit cabinet d’avocats de Boston aux honoraires forfaitaires publiés. Racontez-nous ce qui s’est passé : le bon avocat vous répond sous un jour ouvré.",
      ar: "مكتب محاماة صغير في بوسطن بأتعاب ثابتة منشورة. أخبرنا بما حدث، وسيردّ عليك المحامي المناسب خلال يوم عمل واحد.",
      da: "مكتب محاماة صغير ف بوسطن، الأتعاب ديالو ثابتة ومنشورة. عاود لينا شنو وقع، والمحامي المناسب غادي يجاوبك ف ظرف نهار ديال الخدمة.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="harlow" i18n={{ site: I18N, lang: i.lang }}>
          <div className="hp" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
