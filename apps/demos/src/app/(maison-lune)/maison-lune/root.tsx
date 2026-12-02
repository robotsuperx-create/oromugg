// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import { Reveals } from "./Reveals";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
// Arabic and Darija: El Messiri for the fashion-house display lines, Tajawal for text. Arabic glyphs only,
// so English and French pages never download them.
import "@fontsource/el-messiri/arabic-400.css";
import "@fontsource/el-messiri/arabic-500.css";
import "@fontsource/tajawal/arabic-400.css";
import "@fontsource/tajawal/arabic-700.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({ en: "Maison Lune | Linen and wool, made in small runs", fr: "Maison Lune | Lin et laine, fabriqués en petites séries", ar: "Maison Lune | كتان وصوف، يُصنعان بدفعات صغيرة", da: "Maison Lune | كتان وصوف، كيتصاوبو بدفعات صغار" }),
      template: "%s | Maison Lune",
    },
    description: t({ en: "Seasonless clothing in linen and merino, made in small runs in Portugal. Shop the collection.", fr: "Des vêtements sans saison en lin et en mérinos, fabriqués en petites séries au Portugal. Découvrez la collection.", ar: "ملابس لكل المواسم من الكتان والميرينو، تُصنع بدفعات صغيرة في البرتغال. تسوّق المجموعة.", da: "حوايج لكل الفصول ديال الكتان والميرينو، كيتصاوبو بدفعات صغار فالبرتغال. شوف المجموعة." }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="maison-lune" i18n={{ site: I18N, lang: i.lang }}>
          {/* data-no-motion: this site runs its own quiet reveals instead of the shared motion layer */}
          <div className="ml" id="top" data-no-motion="">
            <Reveals />
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
