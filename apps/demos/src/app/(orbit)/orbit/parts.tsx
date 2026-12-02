import type { ReactNode } from "react";
import Link from "@/kit/i18n/client";
import { pick, type Lang } from "@/kit/i18n/core";
import { docAnchor, type Block } from "./content";
import { BASE, KIND_LABEL, PLAN_REQ, initials, type Integration } from "./data";
import { CopyButton } from "./ui";

const KW: Record<string, string[]> = {
  sql: ["select", "from", "where", "and", "or", "group", "by", "order", "with", "as", "join", "using", "filter", "case", "when", "then", "else", "end", "count", "min", "sum", "distinct", "interval", "limit", "create", "role", "grant", "usage", "on", "to", "schema", "database", "warehouse", "tables", "in", "all", "future", "user", "password", "connect", "between", "over", "desc", "round", "extract", "epoch", "int", "date_trunc", "current_date"],
  js: ["const", "let", "import", "from", "export", "function", "return", "await", "async", "new", "true", "false", "null"],
  bash: ["curl"],
  yaml: [],
  json: ["true", "false", "null"],
  html: [],
};

/** Small, dependency-free highlighter for the docs' code samples. */
export function highlight(code: string, lang: string): ReactNode[] {
  const out: ReactNode[] = [];
  const comment = lang === "sql" ? "--[^\\n]*" : lang === "js" ? "\\/\\/[^\\n]*" : lang === "bash" || lang === "yaml" ? "(?:^|\\s)#[^\\n]*" : "(?!)";
  const re = new RegExp(`(${comment})|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*'|\`[^\`]*\`)|(<\\/?[a-zA-Z][^\\s>]*|\\/?>)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\s-{1,2}[a-zA-Z][\\w-]*)|([A-Za-z_][\\w-]*(?=\\s*:(?:\\s|$)))|([A-Za-z_][\\w.]*)`, "gm");
  let last = 0, m: RegExpExecArray | null, k = 0;
  const kws = new Set(KW[lang] ?? []);
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [t] = m;
    let cls = "";
    if (m[1]) cls = "ob-c";
    else if (m[2]) cls = lang === "json" && /^\s*:/.test(code.slice(re.lastIndex)) ? "ob-p" : "ob-s";
    else if (m[3]) cls = lang === "html" ? "ob-t" : "";
    else if (m[4]) cls = "ob-n";
    else if (m[5]) cls = lang === "bash" ? "ob-p" : "";
    else if (m[6]) cls = lang === "yaml" ? "ob-p" : "";
    else if (m[7]) cls = kws.has(t.toLowerCase()) ? "ob-k" : lang === "html" && /^(src|data-[\w-]+|defer|href)$/.test(t) ? "ob-p" : "";
    out.push(cls ? <span key={k++} className={cls}>{t}</span> : t);
    last = re.lastIndex;
    if (m[0] === "") re.lastIndex++;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function Code({ code, lang }: { code: string; lang: string }) {
  return (
    <figure className="ob-code" dir="ltr">
      <figcaption><span>{lang}</span><CopyButton text={code} /></figcaption>
      <pre><code>{highlight(code, lang)}</code></pre>
    </figure>
  );
}

/** Docs and blog prose in the page's language; code samples stay as they are. Heading anchors come from the English heading. */
export function Body({ blocks, lang }: { blocks: Block[]; lang: Lang }) {
  const t = <T,>(x: { en: T; fr: T; ar: T; da?: T }) => pick(lang, x);
  return (
    <>
      {blocks.map((b, i) => {
        switch (b[0]) {
          case "h2": return <h2 key={i} id={docAnchor(b[1].en)}><a href={`#${docAnchor(b[1].en)}`}>{t(b[1])}</a></h2>;
          case "ul": return <ul key={i}>{b[1].map((x) => <li key={x.en}>{t(x)}</li>)}</ul>;
          case "code": return <Code key={i} lang={b[1]} code={b[2]} />;
          case "note": return <aside key={i} className="ob-note"><p>{t(b[1])}</p></aside>;
          case "table": return <div key={i} className="ob-table-wrap"><table className="ob-table"><thead><tr>{b[1].map((h) => <th key={h.en} scope="col">{t(h)}</th>)}</tr></thead><tbody>{b[2].map((r) => <tr key={r[0].en}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{t(c)}</th> : <td key={j}>{t(c)}</td>))}</tr>)}</tbody></table></div>;
          default: return <p key={i}>{t(b[1])}</p>;
        }
      })}
    </>
  );
}

export function Mono({ name, size = 40 }: { name: string; size?: number }) {
  return <span className="ob-mono-av" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">{initials(name)}</span>;
}

/** Integration tile: a neutral monogram, never a third-party logo. */
export function IntegrationCard({ i, lang }: { i: Integration; lang: Lang }) {
  return (
    <article className="ob-int">
      <Link className="ob-hit" href={`${BASE}/integrations/${i.slug}`} aria-label={i.name} />
      <span className="ob-int-mark" aria-hidden="true" dir="ltr">{i.name.replace(/^Amazon /, "").slice(0, 2)}</span>
      <div><h3>{i.name}</h3><p className="ob-int-kind">{pick(lang, KIND_LABEL[i.kind])} · {pick(lang, PLAN_REQ[i.plan])}</p><p>{pick(lang, i.desc)}</p></div>
    </article>
  );
}

export function SectionHead({ eyebrow, title, intro, children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <div className="ob-sh">
      <div>
        {eyebrow && <p className="ob-eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {intro && <p className="ob-sh-intro">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

/** The closing moment of a page: one line, one glow, two ways forward. */
export function Closing({ eyebrow, title, glow, text, children }: { eyebrow: string; title: string; glow: string; text: string; children: ReactNode }) {
  return (
    <section className="ob-end" aria-labelledby="h-cta">
      <div className="ob-end-rings" aria-hidden="true"><i /><i /><i /></div>
      <p className="ob-eyebrow">{eyebrow}</p>
      <h2 id="h-cta">{title} <span>{glow}</span></h2>
      <p>{text}</p>
      <div className="ob-cta-row">{children}</div>
    </section>
  );
}
