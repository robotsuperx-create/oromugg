"use client";
import { AuthDialog, Button, Faq, LanguageSwitcher, PricingCards, SiteFooter, useAuth, useI18n } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { C } from "@/components/landing/copy";
import { MoneyFlow } from "@/components/landing/flow";
import { InvoiceDrawing, PipelineDrawing, RemindersDrawing, RolesMatrix, Section, TimeDrawing } from "@/components/landing/parts";
import { AUTH_COPY, PLANS } from "@/lib/data";
import { IconArrow, Logo } from "@/lib/icons";
import "./landing.css";

const NAV = [
  { href: "#pipeline", label: C.nav.pipeline },
  { href: "#time", label: C.nav.time },
  { href: "#invoices", label: C.nav.invoices },
  { href: "#reminders", label: C.nav.reminders },
  { href: "#roles", label: C.nav.roles },
  { href: "#pricing", label: C.nav.pricing },
];

export default function Landing() {
  const { session, ready, starting, error, startDemo } = useAuth();
  const { tx, rich } = useI18n();
  const router = useRouter();
  const [auth, setAuth] = useState<"signin" | "signup" | null>(null);
  async function open() {
    if (session || (await startDemo())) router.push("/dashboard");
  }
  const cta = tx(starting ? C.ctaBusy : session ? C.ctaContinue : C.cta);

  return (
    <div className="lg">
      <p className="lg-strip" role="note">
        <span>{tx(C.strip)}</span>
        <a href={caseStudyUrl()}>{tx(C.stripLink)}<IconArrow /></a>
      </p>
      <header className="lg-top">
        <div className="lg-top-in">
          <a href="#top" className="lg-brand" aria-label="Ledgerly"><Logo /></a>
          <nav className="lg-nav" aria-label={tx(C.sections)}>
            {NAV.map((n) => <a key={n.href} href={n.href}>{tx(n.label)}</a>)}
          </nav>
          <div className="lg-top-end">
            <LanguageSwitcher className="lg-lang" />
            {ready && (session
              ? <button type="button" className="lg-signin" onClick={() => router.push("/dashboard")}>{tx(C.yourWorkspace)}</button>
              : <button type="button" className="lg-signin" onClick={() => setAuth("signin")}>{tx(C.signIn)}</button>)}
            <Button variant="primary" className="lg-top-cta" onClick={open} busy={starting} disabled={!ready}>{cta}</Button>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="lg-hero">
          <h1 className="lg-h1">
            {C.h1.map((h, i) => <span key={i}>{tx(h)}</span>)}
          </h1>
          <MoneyFlow />
          <div className="lg-grid lg-intro">
            <p className="lg-lede">{tx(C.lede)}</p>
            <div className="lg-cta">
              <Button variant="primary" onClick={open} busy={starting} disabled={!ready}>{cta}<IconArrow /></Button>
              <p>{tx(C.ctaNote)}</p>
              {ready && !session && <p className="lg-own">{rich(C.own, { link: <button type="button" className="k-link" onClick={() => setAuth("signup")}>{tx(C.ownLink)}</button> })}</p>}
              {error && <p className="lg-error" role="alert">{error}</p>}
            </div>
          </div>
        </div>

        <Section id="pipeline" n={1} label={C.s1.label} title={C.s1.title} body={<p>{tx(C.s1.body)}</p>}>
          <PipelineDrawing />
        </Section>
        <Section id="time" n={2} label={C.s2.label} title={C.s2.title} body={<p>{tx(C.s2.body)}</p>}>
          <TimeDrawing />
        </Section>
        <Section id="invoices" n={3} label={C.s3.label} title={C.s3.title} body={<p>{tx(C.s3.body)}</p>}>
          <InvoiceDrawing />
        </Section>
        <Section id="reminders" n={4} label={C.s4.label} title={C.s4.title} body={<p>{tx(C.s4.body)}</p>}>
          <RemindersDrawing />
        </Section>
        <Section id="roles" n={5} label={C.s5.label} title={C.s5.title} body={<p>{tx(C.s5.body)}</p>}>
          <RolesMatrix />
        </Section>
        <Section id="pricing" n={6} label={C.s6.label} title={C.s6.title} body={<p>{tx(C.s6.body)}</p>}>
          <PricingCards plans={PLANS} cta={session ? C.ctaContinue : C.s6.ctaNew} onCta={() => (session ? router.push("/dashboard") : setAuth("signup"))} busy={!ready} note={tx(C.s6.note)} />
        </Section>
        <Section id="faq" n={7} label={C.s7.label} title={C.s7.title} body={null}>
          <Faq items={C.faq.map((x) => ({ q: x.q, a: <p>{tx(x.a)}</p> }))} />
        </Section>
      </main>

      <SiteFooter
        brand={<Logo />}
        tagline={C.foot.tagline}
        product={[{ href: "#pricing", label: C.nav.pricing }, { href: "#faq", label: C.nav.faq }]}
        owner={{ en: "OROM UGG", fr: "OROM UGG", ar: "OROM UGG", da: "OROM UGG" }}
        contactHref={caseStudyUrl()}
      />
      <AuthDialog open={!!auth} mode={auth ?? "signup"} onMode={setAuth} onClose={() => setAuth(null)} onDone={() => router.push("/dashboard")} copy={AUTH_COPY} onDemo={open} />
    </div>
  );
}
