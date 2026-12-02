"use client";
import { useState } from "react";
import { AuthDialog, Faq, kitText, LanguageSwitcher, PricingCards, SiteFooter, useAuth, useI18n } from "@orom/saas-kit";
import { SITE, caseStudyUrl } from "@orom/ui";
import { useRouter } from "next/navigation";
import { AUTH_COPY, PLANS } from "@/lib/copy";
import { Logo } from "@/lib/icons";
import { TopStrip } from "@/lib/strip";
import { FAQ, L } from "./landing/copy";
import { HeroDemo } from "./landing/HeroDemo";
import { Channels, HandoffRules, HowItWorks } from "./landing/Sections";
import "./landing.css";

export default function Landing() {
  const { session, ready, starting, error, startDemo } = useAuth();
  const { tx } = useI18n();
  const router = useRouter();
  const [auth, setAuth] = useState<"signin" | "signup" | null>(null);

  async function open() {
    if (session || (await startDemo())) router.push("/overview");
  }
  const cta = tx(starting ? L.preparing : session ? L.continue : L.open);
  const primary = (
    <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" onClick={open} disabled={!ready || starting} aria-busy={starting || undefined}>
      {starting && <span className="k-spin" aria-hidden />}{cta}
    </button>
  );
  const nav = [
    { href: "#how", label: L.navHow },
    { href: "#handoff", label: L.navHandoff },
    { href: "#channels", label: L.navChannels },
    { href: "#pricing", label: L.navPricing },
    { href: "#faq", label: L.navFaq },
  ];

  return (
    <div className="lp">
      <TopStrip />
      <header className="lp-top">
        <div className="lp-top-in">
          <a href="#main" className="lp-brand" aria-label="Supportly">
            <Logo />
          </a>
          <nav className="lp-nav" aria-label={tx(L.sections)}>
            {nav.map((n) => <a key={n.href} href={n.href}>{tx(n.label)}</a>)}
          </nav>
          <div className="lp-top-actions">
            <LanguageSwitcher className="lp-lang" />
            {ready && (session
              ? <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => router.push("/overview")}>{tx(L.yourWorkspace)}</button>
              : <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => setAuth("signin")}>{tx(kitText.signIn)}</button>)}
          </div>
        </div>
      </header>

      <main id="main">
        <section className="lp-hero" aria-labelledby="hero-title">
          <div className="lp-wrap">
            <div className="lp-hero-head">
              <h1 id="hero-title">{tx(L.h1)}</h1>
              <div className="lp-hero-side">
                <p className="lp-lede">{tx(L.lede)}</p>
                <div className="lp-cta">
                  {primary}
                  {ready && !session && <button type="button" className="lp-btn lp-btn-quiet lp-btn-lg" onClick={() => setAuth("signup")}>{tx(L.createFree)}</button>}
                </div>
                <p className="lp-note">{tx(L.note)}</p>
                {error && <p className="lp-error" role="alert">{error}</p>}
              </div>
            </div>
            <HeroDemo />
            <p className="lp-caption">{tx(L.caption)}</p>
          </div>
        </section>

        <section className="lp-sec" id="how" aria-labelledby="how-title">
          <div className="lp-wrap">
            <header className="lp-sec-head">
              <h2 id="how-title">{tx(L.howTitle)}</h2>
              <p>{tx(L.howSub)}</p>
            </header>
            <HowItWorks />
          </div>
        </section>

        <section className="lp-sec lp-sec-tint" id="handoff" aria-labelledby="ho-title">
          <div className="lp-wrap">
            <header className="lp-sec-head">
              <h2 id="ho-title">{tx(L.hoTitle)}</h2>
              <p>{tx(L.hoSub)}</p>
            </header>
            <HandoffRules />
          </div>
        </section>

        <section className="lp-sec" id="channels" aria-labelledby="ch-title">
          <div className="lp-wrap">
            <header className="lp-sec-head">
              <h2 id="ch-title">{tx(L.chTitle)}</h2>
              <p>{tx(L.chSub)}</p>
            </header>
            <Channels />
          </div>
        </section>

        <section className="lp-sec lp-sec-tint" id="pricing" aria-labelledby="pricing-title">
          <div className="lp-wrap">
            <header className="lp-sec-head">
              <h2 id="pricing-title">{tx(L.prTitle)}</h2>
              <p>{tx(L.prSub)}</p>
            </header>
            <div className="lp-pricing">
              <PricingCards plans={PLANS} cta={session ? L.continue : L.prCta} onCta={() => (session ? router.push("/overview") : setAuth("signup"))} busy={!ready} note={tx(L.prNote)} />
            </div>
          </div>
        </section>

        <section className="lp-sec" id="faq" aria-labelledby="faq-title">
          <div className="lp-wrap lp-faq">
            <header className="lp-sec-head">
              <h2 id="faq-title">{tx(L.faqTitle)}</h2>
              <p>{tx(L.faqSub)}</p>
            </header>
            <Faq items={FAQ.map((i) => ({ q: i.q, a: <p>{tx(i.a)}</p> }))} />
          </div>
        </section>

        <section className="lp-band" aria-labelledby="band-title">
          <div className="lp-wrap lp-band-in">
            <div>
              <h2 id="band-title">{tx(L.bandTitle)}</h2>
              <p>{tx(L.bandSub)}</p>
            </div>
            {primary}
          </div>
        </section>
      </main>

      <SiteFooter
        brand={<Logo size={24} />}
        tagline={L.tagline}
        product={nav.slice(0, 4).map((n) => ({ href: n.href, label: n.label })).concat({ href: "#faq", label: L.navFaq })}
        owner={SITE.ownerName}
        contactHref={caseStudyUrl()}
      />
      <AuthDialog open={!!auth} mode={auth ?? "signup"} onMode={setAuth} onClose={() => setAuth(null)} onDone={() => router.push("/overview")} copy={AUTH_COPY} onDemo={open} />
    </div>
  );
}
