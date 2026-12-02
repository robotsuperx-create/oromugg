import type { ReactNode } from "react";
import Link from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { BASE } from "./data";

/** Inner-page header: breadcrumb, the title in the display italic, and one plain line under it. */
export function Mast({ i, title, lead, here, children }: { i: I18n; title: ReactNode; lead?: ReactNode; here: string; children?: ReactNode }) {
  return (
    <header className="ns-mast">
      <div className="ns-wrap">
        <nav aria-label={i.t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
          <ol className="ns-crumbs">
            <li><Link href={BASE}>Novastep</Link></li>
            <li aria-current="page">{here}</li>
          </ol>
        </nav>
        <h1 className="ns-mast-title">{title}</h1>
        {lead && <p className="ns-mast-lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
