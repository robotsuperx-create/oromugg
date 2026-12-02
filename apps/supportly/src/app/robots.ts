import type { MetadataRoute } from "next";
import { hostUrl } from "@orom/ui";

/** The landing and legal pages are public; the workspace screens are private to each visitor. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/overview", "/inbox", "/knowledge", "/playground", "/settings", "/join"] }], host: hostUrl("supportly"), sitemap: `${hostUrl("supportly")}/sitemap.xml` };
}
