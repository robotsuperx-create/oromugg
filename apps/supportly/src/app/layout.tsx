import type { Metadata, Viewport } from "next";
import { hostUrl } from "@orom/ui";
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@orom/saas-kit/kit.css";
import "./app.css";
import { arabicFonts } from "@orom/saas-kit/fonts";
import { htmlProps, LangScript } from "@orom/saas-kit";
import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(hostUrl("supportly")),
  title: "Supportly — AI support that shows its sources",
  description:
    "An AI support desk that answers only from your help articles, highlights the passage behind every sentence and hands the conversation to your team when it is not sure.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html {...htmlProps} className={arabicFonts}>
      <head>
        <LangScript />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
