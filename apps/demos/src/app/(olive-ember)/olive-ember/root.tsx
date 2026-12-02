// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG, KIT } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/caveat/600.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
// Arabic and Darija: Amiri for the serif, Aref Ruqaa for the chalk hand, Tajawal for text. Arabic glyphs only,
// so English and French pages never download them.
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/aref-ruqaa/arabic-400.css";
import "@fontsource/aref-ruqaa/arabic-700.css";
import "@fontsource/tajawal/arabic-400.css";
import "@fontsource/tajawal/arabic-500.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: {
      default: t({
        en: "Olive & Ember — Mediterranean food over fire, Brooklyn",
        fr: "Olive & Ember — Cuisine méditerranéenne au feu de bois, Brooklyn",
        ar: "Olive & Ember — مطبخ متوسطي على نار الحطب، بروكلين",
        da: "Olive & Ember — ماكلة متوسطية على العافية ديال الحطب، بروكلين",
      }),
      template: "%s — Olive & Ember",
    },
    description: t({
      en: "Wood-fired Mediterranean small plates and whole dishes in Williamsburg. Book a table, order for pickup or delivery.",
      fr: "Petites assiettes et plats entiers méditerranéens cuits au feu de bois, à Williamsburg. Réservez une table, commandez à emporter ou en livraison.",
      ar: "أطباق متوسطية صغيرة وأطباق كاملة تُطهى في فرن الحطب في ويليامزبرغ. احجز طاولة، أو اطلب للاستلام أو التوصيل.",
      da: "طباسل صغار وماكلة متوسطية كاملة طايبة ف فران الحطب ف ويليامزبرغ. حجز طابلة، ولا طلب تجي تاخدها ولا نوصلوها ليك.",
    }),
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="olive-ember" i18n={{ site: I18N, lang: i.lang }}>
          <div className="oe" id="top">
            <a className="oe-skip" href="#main">{i.t(KIT.skip)}</a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
