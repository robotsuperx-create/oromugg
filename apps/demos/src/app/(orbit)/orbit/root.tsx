// The site's root layout, shared by the English routes in (en)/ and the other languages in [lang]/.
import type { Metadata } from "next";
import { hostUrl } from "@orom/ui";
import { DemoShell } from "@/kit/DemoShell";
import { HTML_LANG } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { Footer, Header } from "./ui";
import "@fontsource/schibsted-grotesk/400.css";
import "@fontsource/schibsted-grotesk/600.css";
import "@fontsource/schibsted-grotesk/800.css";
import "@fontsource/jetbrains-mono/400.css";
// Arabic and Darija: IBM Plex Sans Arabic, a plain technical sans like Schibsted Grotesk, for every line
// (the monospaced labels fall back to it too). Arabic glyphs only, so English and French pages never load it.
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./site.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n(I18N);
  return {
    metadataBase: new URL(hostUrl("demos")),
    title: { default: t({ en: "Orbit — Product analytics you can ask in plain English", fr: "Orbit — L’analyse produit qu’on interroge en langage courant", ar: "Orbit — تحليلات منتج تسألها بلغة عادية", da: "Orbit — تحليلات المنتوج اللي كتسوّلها بالهضرة العادية" }), template: "%s — Orbit" },
    description: t({ en: "Orbit answers product questions in plain English: activation, retention and funnels from your event data, with the SQL behind every chart. Join the waitlist.", fr: "Orbit répond aux questions produit en langage courant : activation, rétention et entonnoirs à partir de vos événements, avec le SQL derrière chaque graphique. Rejoignez la liste d’attente.", ar: "يجيب Orbit عن أسئلة المنتج بلغة عادية: التفعيل والاحتفاظ ومسارات التحويل من بيانات أحداثك، مع SQL وراء كل رسم بياني. انضم إلى قائمة الانتظار.", da: "Orbit كيجاوب على الأسئلة ديال المنتوج بالهضرة العادية: التفعيل، الاحتفاظ والمسارات من الأحداث ديالك، مع SQL اللي ورا كل مبيان. دخل للائحة الانتظار." }),
    alternates: { types: { "application/rss+xml": "/orbit/changelog/rss.xml" } },
  };
}

export default async function Root({ children }: { children: React.ReactNode }) {
  const i = await getI18n(I18N);
  return (
    <html lang={HTML_LANG[i.lang]} dir={i.dir}>
      <body>
        <DemoShell slug="orbit" i18n={{ site: I18N, lang: i.lang }}>
          <div className="ob" id="top">
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </DemoShell>
      </body>
    </html>
  );
}
