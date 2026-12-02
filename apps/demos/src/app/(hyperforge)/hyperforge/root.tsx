// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
// Anybody's width axis carries the display type, from condensed read-outs to the ultra-wide wordmark.
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
// Arabic and Darija: Noto Kufi Arabic, geometric and engineered like the Latin face. Arabic glyphs only.
import "@fontsource/noto-kufi-arabic/arabic-400.css";
import "@fontsource/noto-kufi-arabic/arabic-600.css";
import "@fontsource/noto-kufi-arabic/arabic-800.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Hyperforge — Gaming gear, forged not assembled",
        fr: "Hyperforge — Matériel de jeu, forgé et non assemblé",
        ar: "Hyperforge — عتاد ألعاب مطروق لا مُجمَّع",
        da: "Hyperforge — عتاد ديال اللعب، مطروق ماشي مركّب",
      }),
      template: "%s — Hyperforge",
    },
    description: t({
      en: "Hand-built gaming PCs with live compatibility checks, mechanical keyboards milled from solid aluminium, mice, headsets, monitor arms and desk light.",
      fr: "PC de jeu montés à la main avec vérification de compatibilité en direct, claviers mécaniques fraisés dans l’aluminium massif, souris, casques, bras d’écran et éclairage de bureau.",
      ar: "حواسيب ألعاب مجمّعة يدويًا مع فحص فوري للتوافق، ولوحات مفاتيح ميكانيكية مخروطة من الألمنيوم الصلب، وفئران وسماعات وأذرع شاشات وإضاءة للمكتب.",
      da: "بيسيات ديال اللعب مركّبين باليد مع تشييك مباشر واش القطع كيتوافقو، كلافيات ميكانيكية مخروطة من الألومينيوم، فيران، كاسكات، دراعات ديال الشاشة وضو ديال البيرو.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body className="hf-body">
        <DemoShell slug="hyperforge" i18n={{ site: I18N, lang: i.lang }}>
          {/* data-no-motion: this site runs its own motion (the hero and the builder), not the kit's reveals */}
          <div className="hf" id="top" data-no-motion>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
