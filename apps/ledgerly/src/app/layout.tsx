import type { Metadata, Viewport } from "next";
import { hostUrl } from "@orom/ui";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "@orom/saas-kit/kit.css";
import "./app.css";
import { arabicFonts } from "@orom/saas-kit/fonts";
import { htmlProps, LangScript } from "@orom/saas-kit";
import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(hostUrl("ledgerly")),
  title: "Ledgerly — clients, time and invoices for freelancers",
  description:
    "Deal pipeline, time tracking, invoices from tracked hours and polite automatic payment reminders for freelancers and small studios.",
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
