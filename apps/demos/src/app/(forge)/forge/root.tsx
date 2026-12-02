// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/archivo-black/400.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import "@fontsource/jetbrains-mono/500.css";
// Arabic and Darija: Noto Kufi Arabic at its heaviest for the poster type, Cairo for text and labels.
import "@fontsource/noto-kufi-arabic/arabic-900.css";
import "@fontsource/noto-kufi-arabic/arabic-700.css";
import "@fontsource/cairo/arabic-500.css";
import "@fontsource/cairo/arabic-700.css";
import "./site.css";
import "./inner.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({ en: "Forge Fitness: coached strength and conditioning in East Austin", fr: "Forge Fitness : musculation et conditionnement coachés à East Austin", ar: "Forge Fitness: تدريب القوة واللياقة بإشراف مدرّبين في شرق أوستن", da: "Forge Fitness: تدريب القوة واللياقة مع كوتش ف شرق أوستن" }),
      template: "%s · Forge Fitness",
    },
    description: t({
      en: "Coached small-group strength, conditioning and mobility classes in East Austin. See the week, book a free first class, start a membership online.",
      fr: "Cours coachés en petits groupes de force, de conditionnement et de mobilité à East Austin. Consultez la semaine, réservez un premier cours gratuit, adhérez en ligne.",
      ar: "حصص قوة ولياقة ومرونة في مجموعات صغيرة بإشراف مدرّبين في شرق أوستن. اطّلع على جدول الأسبوع، واحجز حصتك الأولى مجانًا، وابدأ اشتراكك أونلاين.",
      da: "حصص ديال القوة، اللياقة والمرونة ف مجموعات صغار مع كوتش ف شرق أوستن. شوف السيمانة، حجز أول حصة بلاش، وبدا الاشتراك أونلاين.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="forge" i18n={{ site: I18N, lang: i.lang }}>
          <div className="fg" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
