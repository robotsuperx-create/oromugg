// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
// One family across its width axis: 125 % for display, 100 % for text, 62–75 % for figures.
import "@fontsource-variable/archivo/wdth.css";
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
        en: "Vantor Motors — Three cars, drawn in light",
        fr: "Vantor Motors — Trois voitures, dessinées par la lumière",
        ar: "Vantor Motors — ثلاث سيارات مرسومة بالضوء",
        da: "Vantor Motors — تلاتة ديال الطوموبيلات مرسومين بالضو",
      }),
      template: "%s — Vantor Motors",
    },
    description: t({
      en: "Vantor Motors builds three cars: the Kestrel GT, the Strata hypercar and the all-electric Nocturne. Configure yours and book a test drive after dark in Geneva, Munich or Milan.",
      fr: "Vantor Motors construit trois voitures : la Kestrel GT, l’hypercar Strata et la Nocturne 100 % électrique. Configurez la vôtre et réservez un essai de nuit à Genève, Munich ou Milan.",
      ar: "تصنع Vantor Motors ثلاث سيارات: كيستريل GT، وستراتا الخارقة، ونوكتورن الكهربائية بالكامل. هيّئ سيارتك واحجز تجربة قيادة بعد حلول الظلام في جنيف أو ميونخ أو ميلانو.",
      da: "Vantor Motors كتصاوب تلاتة ديال الطوموبيلات: Kestrel GT، الهايپركار Strata، وNocturne الكهربائية. ركّب ديالك وحجز تجربة ف الليل ف جنيف، ميونيخ ولا ميلانو.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body className="vm-body">
        <DemoShell slug="vantor" i18n={{ site: I18N, lang: i.lang }}>
          {/* data-no-motion: the site runs its own, fewer motions instead of the kit's page-wide reveals */}
          <div className="vm" id="top" data-no-motion>
            <a className="vm-skip" href="#main">{i.t({ en: "Skip to the page", fr: "Aller au contenu", ar: "انتقل إلى المحتوى", da: "دوز للمحتوى" })}</a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
