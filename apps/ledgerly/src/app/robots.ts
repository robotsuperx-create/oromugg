import type { MetadataRoute } from "next";
import { hostUrl } from "@orom/ui";

/** The landing and legal pages are public; the workspace screens are private to each visitor. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/pipeline", "/clients", "/projects", "/invoices", "/reports", "/settings", "/join"] }], host: hostUrl("ledgerly"), sitemap: `${hostUrl("ledgerly")}/sitemap.xml` };
}
