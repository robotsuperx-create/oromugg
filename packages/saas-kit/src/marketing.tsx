"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { pick, type Tx } from "./i18n-core";
import { useI18n } from "./i18n";
import { M } from "./messages";
import { usePlanPrice, type Plan } from "./settings";

/** Plan cards for a landing page. Each app styles the k-mk-* classes in its own voice. */
export function PricingCards({ plans, cta, onCta, busy, note, currency = "USD" }: {
  plans: Plan[]; cta: Tx; onCta: () => void; busy?: boolean; note?: ReactNode; currency?: string;
}) {
  const { tx } = useI18n();
  const price = usePlanPrice(currency);
  return (
    <>
      <div className="k-mk-plans">
        {plans.map((p) => (
          <article key={p.id} className="k-mk-plan" data-popular={p.popular || undefined}>
            {p.popular && <span className="k-mk-badge">{tx(M.mostPopular)}</span>}
            <h3>{tx(p.name)}</h3>
            <p className="k-mk-price"><b>{price(p.price)}</b>{p.price > 0 && <span>{tx(M.perMonth)}</span>}</p>
            <p className="k-mk-blurb">{tx(p.blurb)}</p>
            <ul>{p.features.map((f, i) => <li key={i}>{tx(f)}</li>)}</ul>
            <button type="button" className="k-mk-plan-cta" onClick={onCta} disabled={busy}>{tx(cta)}</button>
          </article>
        ))}
      </div>
      {note && <p className="k-mk-note">{note}</p>}
    </>
  );
}

/** Accessible accordion built on <details>, so it works without JavaScript too. */
export function Faq({ items }: { items: { q: Tx; a: ReactNode }[] }) {
  const { tx } = useI18n();
  return (
    <div className="k-mk-faq">
      {items.map((i) => (
        <details key={pick(i.q, "en")} className="k-mk-faq-item">
          <summary><span>{tx(i.q)}</span><i aria-hidden /></summary>
          <div className="k-mk-faq-a">{i.a}</div>
        </details>
      ))}
    </div>
  );
}

export function SiteFooter({ brand, tagline, product, owner, contactHref }: {
  brand: ReactNode; tagline: Tx; product: { href: string; label: Tx }[]; owner: Tx; contactHref: string;
}) {
  const { tx } = useI18n();
  const who = tx(owner);
  return (
    <footer className="k-mk-foot">
      <div className="k-mk-foot-grid">
        <div className="k-mk-foot-brand">
          {brand}
          <p>{tx(tagline)}</p>
        </div>
        <nav aria-label={tx(M.product)}>
          <p>{tx(M.product)}</p>
          <ul>{product.map((l) => <li key={l.href}><a href={l.href}>{tx(l.label)}</a></li>)}</ul>
        </nav>
        <nav aria-label={tx(M.legal)}>
          <p>{tx(M.legal)}</p>
          <ul><li><Link href="/privacy">{tx(M.privacy)}</Link></li><li><Link href="/terms">{tx(M.termsOfUse)}</Link></li></ul>
        </nav>
        <nav aria-label={tx(M.about)}>
          <p>{tx(M.madeBy)}</p>
          <ul><li><a href={contactHref}>{tx(M.freelanceDev, { owner: who })}</a></li><li><a href={contactHref}>{tx(M.buildLikeThis)}</a></li></ul>
        </nav>
      </div>
      <p className="k-mk-foot-line">{tx(M.footLine, { owner: who })}</p>
    </footer>
  );
}
