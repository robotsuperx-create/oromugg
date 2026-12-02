import type { MetadataRoute } from "next";
import { hostUrl } from "@orom/ui";

/** The landing and legal pages are public; the workspace screens are private to each visitor. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/today", "/schedule", "/patients", "/invoices", "/reports", "/settings", "/join"] }], host: hostUrl("clinicflow"), sitemap: `${hostUrl("clinicflow")}/sitemap.xml` };
}
