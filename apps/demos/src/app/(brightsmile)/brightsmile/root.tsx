// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Reveals } from "./Reveals";
import { Assistant, Footer, Header } from "./ui";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/600.css";
// Arabic and Darija: El Messiri, soft and rounded like Fraunces, for headings; IBM Plex Sans Arabic for text.
import "@fontsource/el-messiri/arabic-500.css";
import "@fontsource/el-messiri/arabic-600.css";
import "@fontsource/el-messiri/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "./site.css";
import "./home.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({ en: "Brightsmile Dental — Family dentist in Portland", fr: "Brightsmile Dental — Dentiste familial à Portland", ar: "Brightsmile Dental — طبيب أسنان للعائلة في بورتلاند", da: "Brightsmile Dental — طبيب السنان ديال العائلة ف بورتلاند" }),
      template: "%s — Brightsmile Dental",
    },
    description: t({
      en: "Gentle family dentistry in Portland. Checkups, emergencies, whitening and clear aligners. Open Saturdays, most PPO plans, book online in under a minute.",
      fr: "Une dentisterie familiale tout en douceur à Portland. Bilans, urgences, blanchiment et aligneurs transparents. Ouvert le samedi, la plupart des assurances PPO, rendez-vous en ligne en moins d’une minute.",
      ar: "طب أسنان عائلي لطيف في بورتلاند. فحوص وطوارئ وتبييض ومقوّمات شفافة. مفتوح أيام السبت، ونقبل معظم خطط PPO، واحجز أونلاين في أقل من دقيقة.",
      da: "طب السنان ديال العائلة بالشوية ف بورتلاند. فحص، مستعجلات، تبييض وتقويم شفاف. حالّين نهار السبت، أغلب التأمينات PPO، وخود موعد أونلاين ف أقل من دقيقة.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="brightsmile" i18n={{ site: I18N, lang: i.lang }}>
          {/* data-no-motion: this site runs its own quiet reveals instead of the shared motion layer */}
          <div className="bs" id="top" data-no-motion="">
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <Assistant />
            <Reveals />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
