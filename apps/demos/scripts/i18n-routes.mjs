#!/usr/bin/env node
// Splits one demo site into a default-language route tree and a `[lang]` tree.
//
//   node apps/demos/scripts/i18n-routes.mjs <site> [default=en]
//
// Before:  src/app/(<site>)/<site>/{page.tsx, menu/page.tsx, ..., data.ts, ui.tsx, ...}
// After:   src/app/(<site>)/<site>/(<default>)/{page.tsx, menu/page.tsx, ...}   the original route files
//          src/app/(<site>)/<site>/[lang]/{page.tsx, menu/page.tsx, ...}        one-line re-exports
//          src/app/(<site>)/<site>/{data.ts, ui.tsx, ...}                         unchanged
//
// Route folders move into the group with everything inside them; relative imports are rewritten
// in every file of src/ so nothing breaks. Components, data and CSS stay at the site root, shared by
// both trees. The icon and Open Graph image files sit next to each root layout (moved into the group,
// copied into [lang]) so that metadataBase applies to them and og:image stays an absolute URL. The site's layout.tsx must already have been turned into
// `root.tsx` (default export + generateMetadata) and an `i18n.ts` exporting `I18N`; both layouts are
// generated here. Re-run it after adding a page: it only regenerates the `[lang]` re-exports.
import fs from "node:fs";
import path from "node:path";

const [site, def = "en"] = process.argv.slice(2);
if (!site) { console.error("usage: i18n-routes.mjs <site> [default]"); process.exit(1); }
const SRC = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../src");
const dir = path.join(SRC, "app", `(${site})`, site);
const group = path.join(dir, `(${def})`);
const langDir = path.join(dir, "[lang]");
if (!fs.existsSync(dir)) throw new Error(`no site at ${dir}`);
for (const f of ["root.tsx", "i18n.ts"]) if (!fs.existsSync(path.join(dir, f))) throw new Error(`${site}/${f} is missing (see the README recipe)`);

const ROUTE_FILES = /^(page|route|loading|error|not-found)\.(tsx|ts)$/;
const META_FILES = /^(icon|apple-icon|opengraph-image|twitter-image)(\.alt)?\.(svg|png|jpe?g|ico|txt)$/;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const isRouteDir = (d) => walk(d).some((f) => ROUTE_FILES.test(path.basename(f)));

// 1. Move route files and route folders into the group (once).
if (!fs.existsSync(group)) {
  const moves = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.name.startsWith("(") || e.name === "[lang]") continue;
    if (e.isDirectory() ? isRouteDir(p) : ROUTE_FILES.test(e.name)) moves.push(p);
  }
  if (fs.existsSync(path.join(dir, "layout.tsx"))) throw new Error(`${site}/layout.tsx still exists: move it to root.tsx first`);
  const map = new Map(); // old absolute file path -> new absolute file path
  for (const p of moves) {
    const files = fs.statSync(p).isDirectory() ? walk(p) : [p];
    for (const f of files) map.set(f, path.join(group, path.relative(dir, f)));
  }
  const exts = ["", ".ts", ".tsx", ".js", ".mjs", "/index.ts", "/index.tsx"];
  const resolveFile = (from, spec) => {
    const base = path.resolve(path.dirname(from), spec);
    for (const x of exts) if (fs.existsSync(base + x) && fs.statSync(base + x).isFile()) return { file: base + x, ext: x };
    return null;
  };
  // Rewrite relative imports in every source file whose own location or whose targets move.
  const IMPORT = /(from\s+|import\s*\(\s*|import\s+)(["'])(\.{1,2}\/[^"']*)\2/g;
  const all = walk(SRC).filter((f) => /\.(tsx?|mjs|css)$/.test(f));
  const rewrites = new Map();
  for (const f of all) {
    const src = fs.readFileSync(f, "utf8");
    const at = map.get(f) ?? f;
    let changed = false;
    const out = src.replace(IMPORT, (m, kw, q, spec) => {
      const r = resolveFile(f, spec);
      if (!r) return m;
      const target = map.get(r.file) ?? r.file;
      const targetSpec = r.ext ? target.slice(0, target.length - r.ext.length) : target;
      let rel = path.relative(path.dirname(at), targetSpec).split(path.sep).join("/");
      if (!rel.startsWith(".")) rel = `./${rel}`;
      if (rel === spec) return m;
      changed = true;
      return `${kw}${q}${rel}${q}`;
    });
    if (changed || map.has(f)) rewrites.set(f, out);
  }
  fs.mkdirSync(group, { recursive: true });
  for (const [from, to] of map) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
  }
  for (const [f, out] of rewrites) fs.writeFileSync(map.get(f) ?? f, out);
  for (const p of moves) if (fs.existsSync(p) && fs.statSync(p).isDirectory()) fs.rmSync(p, { recursive: true });
  console.log(`moved ${map.size} files into (${def})/`);
}

// 2. Icon and Open Graph files beside both root layouts.
for (const e of fs.readdirSync(dir)) {
  if (!META_FILES.test(e)) continue;
  fs.mkdirSync(group, { recursive: true });
  fs.renameSync(path.join(dir, e), path.join(group, e));
}
if (fs.existsSync(group)) for (const e of fs.readdirSync(group)) {
  if (!META_FILES.test(e)) continue;
  fs.mkdirSync(langDir, { recursive: true });
  fs.copyFileSync(path.join(group, e), path.join(langDir, e));
}

// 3. Layouts for both trees.
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
write(path.join(group, "layout.tsx"), `// The ${def === "en" ? "English" : def} routes, at the site's original URLs. Generated by scripts/i18n-routes.mjs.\nexport { default, generateMetadata } from "../root";\n`);
write(path.join(langDir, "layout.tsx"), `// The other languages, under /${site}/<lang>/. Generated by scripts/i18n-routes.mjs.\nimport { langParams } from "@/kit/i18n/server";\nimport { I18N } from "../i18n";\n\nexport { default, generateMetadata } from "../root";\n// No dynamicParams = false here: it would also 404 dynamic children such as order/track/[id].\n// Unknown languages are turned away by getLang() (kit/i18n/server.ts) instead.\nexport function generateStaticParams() {\n  return langParams(I18N);\n}\n`);

// 4. One re-export per page of the default tree.
if (fs.existsSync(langDir)) for (const f of walk(langDir)) if (/^(page|loading|error|not-found)\.tsx?$/.test(path.basename(f))) fs.rmSync(f);
let n = 0;
for (const f of walk(group)) {
  const name = path.basename(f);
  if (!/^(page|loading|error|not-found)\.tsx?$/.test(name)) continue;
  const src = fs.readFileSync(f, "utf8");
  const names = new Set();
  for (const m of src.matchAll(/export\s+(?:async\s+)?(?:function|const|let)\s+(generateMetadata|generateStaticParams|metadata|generateViewport|viewport)\b/g)) names.add(m[1]);
  const consts = [...src.matchAll(/^export const (dynamicParams|dynamic|revalidate) = [^;]+;$/gm)].map((m) => m[0]);
  if (/export\s+default/.test(src)) names.add("default");
  const rel = path.relative(group, f);
  const to = path.join(langDir, rel);
  let spec = path.relative(path.dirname(to), f).split(path.sep).join("/").replace(/\.tsx?$/, "");
  if (!spec.startsWith(".")) spec = `./${spec}`;
  write(to, `export { ${[...names].join(", ")} } from "${spec}";\n${consts.join("\n")}${consts.length ? "\n" : ""}`);
  n++;
}
console.log(`wrote ${n} re-exports under [lang]/`);
