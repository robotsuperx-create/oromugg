import Link from "@/kit/i18n/client";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";

/** Breadcrumb trail for the inner pages (server only). Labels arrive already translated. */
export async function Crumbs({ trail }: { trail: { href: string; label: string }[] }) {
  const { t } = await getI18n(I18N);
  return (
    <nav className="ox-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
      <ol>
        {trail.map((c, i) => (
          <li key={c.href}>{i < trail.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
