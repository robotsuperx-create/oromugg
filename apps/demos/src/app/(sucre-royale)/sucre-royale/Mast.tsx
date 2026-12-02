import type { ReactNode } from "react";
import Link from "@/kit/i18n/client";
import { Art } from "./Art";
import { BASE, type ArtId } from "./data";

/** The head of an inner page: where you are, the room's name, one paragraph, and an optional picture. */
export function Mast({ crumbs, title, lead, art, artAlt = "", pos, children, navLabel }: {
  crumbs: { href: string; label: string }[]; title: ReactNode; lead?: ReactNode; art?: ArtId; artAlt?: string; pos?: string; children?: ReactNode; navLabel: string;
}) {
  return (
    <section className="sr-mast" data-art={art ? "" : undefined} aria-labelledby="mast-title">
      {art && <div className="sr-mast-media"><Art id={art} alt={artAlt} eager pos={pos} sizes="100vw" /></div>}
      <div className="sr-wrap sr-mast-in">
        <nav aria-label={navLabel}>
          <ol className="sr-crumbs">
            {crumbs.map((c, i) => (
              <li key={c.href}>{i < crumbs.length - 1 ? <Link href={c.href === "/" ? BASE : c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1 id="mast-title">{title}</h1>
        {lead && <p className="sr-mast-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export const CRUMB = { en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" };
