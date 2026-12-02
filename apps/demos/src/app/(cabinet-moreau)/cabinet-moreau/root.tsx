// The site's root layout, shared by the French routes in (fr)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/600.css";
// Arabic and Darija: Noto Naskh Arabic for the engraved serif headings, IBM Plex Sans Arabic for text.
// Arabic glyphs only, so French and English pages never download them.
import "@fontsource/noto-naskh-arabic/arabic-400.css";
import "@fontsource/noto-naskh-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({ fr: "Cabinet Moreau — Expert-comptable à Lyon", en: "Cabinet Moreau — Chartered accountants in Lyon", ar: "Cabinet Moreau — خبراء محاسبة في ليون", da: "Cabinet Moreau — خبراء فالمحاسبة فليون" }),
      template: "%s — Cabinet Moreau",
    },
    description: t({
      fr: "Expertise comptable pour indépendants et TPE à Lyon : tenue, bilan, TVA et paie à prix fixe. Simulateur d’honoraires, rendez-vous en ligne et espace client.",
      en: "Accounting for freelancers and small businesses in Lyon: bookkeeping, annual accounts, VAT and payroll at a fixed price. Fee calculator, online booking and client area.",
      ar: "خبرة محاسبية للمستقلين والمقاولات الصغيرة في ليون: مسك الحسابات، والحصيلة، وضريبة القيمة المضافة، والأجور بثمن ثابت. محاكي الأتعاب، وحجز المواعيد عبر الإنترنت، وفضاء العميل.",
      da: "محاسبة للمستقلين والشركات الصغيرة فليون: مسك الحسابات، الحصيلة، الـTVA والخلاص بثمن ثابت. حاسبة الأتعاب، حجز الموعد أونلاين، والفضاء ديال الكليان.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="cabinet-moreau" i18n={{ site: I18N, lang: i.lang }}>
          <div className="cm" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
