// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/800.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: Cairo, a square grotesque like Archivo, for text and headings; Noto Kufi Arabic for the drawing-office labels.
import "@fontsource/cairo/arabic-500.css";
import "@fontsource/cairo/arabic-800.css";
import "@fontsource/noto-kufi-arabic/arabic-400.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({ en: "Keystone Renovations — Kitchens, baths and basements in Denver", fr: "Keystone Renovations — Cuisines, salles de bains et sous-sols à Denver", ar: "Keystone Renovations — مطابخ وحمّامات وأقبية في دنفر", da: "Keystone Renovations — كوزينات، حمّامات وكاڤات ف دنڤر" }),
      template: "%s — Keystone Renovations",
    },
    description: t({
      en: "Licensed renovation contractor in Denver. Get an instant estimate for your kitchen, bathroom, basement or deck, then book a free site visit.",
      fr: "Entreprise de rénovation agréée à Denver. Obtenez une estimation immédiate pour votre cuisine, salle de bains, sous-sol ou terrasse, puis réservez une visite gratuite sur place.",
      ar: "مقاول ترميم مرخّص في دنفر. احصل على تقدير فوري لمطبخك أو حمّامك أو قبوك أو شرفتك الخشبية، ثم احجز زيارة ميدانية مجانية.",
      da: "مقاول ديال الترميم مرخّص ف دنڤر. خود تقدير دغيا لكوزينتك، الحمّام، الكاڤ ولا التيراس ديال الخشب، ومن بعد حجز زيارة بلاش للدار.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="keystone" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ks" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
