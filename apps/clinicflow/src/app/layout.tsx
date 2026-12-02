import type { Metadata, Viewport } from "next";
import { hostUrl } from "@orom/ui";
import "@orom/saas-kit/kit.css";
import "./app.css";
import { arabicFonts } from "@orom/saas-kit/fonts";
import { htmlProps, LangScript } from "@orom/saas-kit";
import { newsreader, sourceSans } from "./fonts";
import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(hostUrl("clinicflow")),
  title: "ClinicFlow — scheduling and billing for small clinics",
  description:
    "A calm front desk for small clinics: a drag-and-drop day schedule for every practitioner, patient files with private clinical notes, one-click invoices and reports.",
};

export const viewport: Viewport = { themeColor: "#f6f1ea" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html {...htmlProps} className={`${arabicFonts} ${newsreader.variable} ${sourceSans.variable}`}>
      <head>
        <LangScript />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
