import { existsSync } from "node:fs";
import path from "node:path";
import { STUDIO, studioFiles } from "@/content/studio";

export type BrandAssets = { ready: boolean; small: boolean };

/**
 * Read at build time (the home page is static): a brand's campaign is shown once every file of it
 * is in public/studio/<slug>/, and the smaller stills are offered in srcset once they exist too.
 */
export function studioAssets(): Record<string, BrandAssets> {
  const root = path.join(process.cwd(), "public", "studio");
  return Object.fromEntries(
    STUDIO.map((b) => {
      const has = (f: string) => existsSync(path.join(root, b.slug, f));
      const ready = studioFiles(b.slug).every(has);
      const small = ready && b.stills.every((s) => has(`${s.id}-sm.webp`));
      return [b.slug, { ready, small }];
    }),
  );
}
