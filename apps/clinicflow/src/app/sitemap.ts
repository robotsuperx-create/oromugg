import type { MetadataRoute } from "next";
import { hostUrl } from "@orom/ui";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = hostUrl("clinicflow");
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
