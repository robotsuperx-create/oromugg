import { hostUrl } from "@orom/ui";
import { CHANGELOG } from "../../../data";

/** The feed is published in English, like its <language> tag says. */
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const base = `${hostUrl("demos")}/orbit`;
  const items = CHANGELOG.map((c) => `    <item>\n      <title>${esc(c.title.en)}</title>\n      <link>${base}/changelog#${c.slug}</link>\n      <guid isPermaLink="false">orbit-${c.slug}</guid>\n      <pubDate>${new Date(`${c.date}T09:00:00Z`).toUTCString()}</pubDate>\n      <category>${c.tag}</category>\n      <description>${esc(c.body.en)}</description>\n    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Orbit changelog</title>\n    <link>${base}/changelog</link>\n    <description>New features, improvements and fixes in Orbit.</description>\n    <language>en</language>\n${items}\n  </channel>\n</rss>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
