import type { ReactNode } from "react";
import type { I18n } from "@/kit/i18n/core";
import Link from "@/kit/i18n/client";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";

type Crumb = { href: string; label: string };
type Photo = { src: string; alt: string; width: number; height: number; position?: string; caption?: string };

/** The opening of every inner page: trail, a line in the chalk hand, the title, and a photo or a few facts beside it. */
export async function Masthead({ crumbs, hand, title, intro, photo, children }: { crumbs: Crumb[]; hand?: string; title: ReactNode; intro?: ReactNode; photo?: Photo; children?: ReactNode }) {
  const { t } = await getI18n(I18N);
  return (
    <header className={`oe-mast${photo || children ? " oe-mast-split" : ""}`}>
      <div className="oe-mast-text">
        <ol className="kit-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
          {crumbs.map((c, i) => <li key={c.href}>{i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
        </ol>
        {hand && <p className="oe-script">{hand}</p>}
        <h1>{title}</h1>
        <svg className="oe-mast-swash" viewBox="0 0 220 14" aria-hidden="true"><path d="M3 9 C40 2 70 12 108 6 S178 3 217 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        {intro && <p className="oe-mast-intro">{intro}</p>}
        {photo && children && <div className="oe-mast-under">{children}</div>}
      </div>
      {!photo && children && <div className="oe-mast-aside">{children}</div>}
      {photo && (
        <figure className="oe-mast-fig">
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} style={{ objectPosition: photo.position }} fetchPriority="high" />
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>
      )}
    </header>
  );
}

/** A short row of facts under a masthead. */
export function Facts({ items }: { items: [string, string][] }) {
  return <dl className="oe-facts">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

/** Wine room and whole-restaurant facts, shared with the private dining page. */
export function RoomFacts({ t }: { t: I18n["t"] }) {
  const rows: [string, string][] = [
    [t({ en: "Wine room", fr: "Salle des vins", ar: "قاعة النبيذ", da: "قاعة النبيذ" }), t({ en: "10 to 14 seated", fr: "10 à 14 assis", ar: "من 10 إلى 14 جالسًا", da: "من 10 حتى 14 جالسين" })],
    [t({ en: "Whole restaurant", fr: "Tout le restaurant", ar: "المطعم كله", da: "الريسطو كامل" }), t({ en: "40 seated, 60 standing", fr: "40 assis, 60 debout", ar: "40 جالسًا، 60 واقفًا", da: "40 جالسين، 60 واقفين" })],
    [t({ en: "Set menus", fr: "Menus", ar: "القوائم الثابتة", da: "المنيوات الثابتة" }), t({ en: "From $85 a guest", fr: "Dès 85 $ par personne", ar: "ابتداءً من ⁦$85⁩ للشخص", da: "من ⁦$85⁩ للواحد" })],
    [t({ en: "Wine pairing", fr: "Accord mets-vins", ar: "مزاوجة النبيذ", da: "النبيذ مع الماكلة" }), t({ en: "From $55 a guest", fr: "Dès 55 $ par personne", ar: "ابتداءً من ⁦$55⁩ للشخص", da: "من ⁦$55⁩ للواحد" })],
  ];
  return <>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</>;
}
