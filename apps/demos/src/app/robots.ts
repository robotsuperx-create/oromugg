import type { MetadataRoute } from "next";
import { hostUrl } from "@orom/ui";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${hostUrl("demos")}/sitemap.xml` };
}
