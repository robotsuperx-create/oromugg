import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { Band } from "@/components/Band";
import { BigCta } from "@/components/BigCta";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Studio } from "@/components/Studio";
import { Packages } from "@/components/Packages";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Header locale={locale} t={t.nav} />
      <main className="flex-1">
        <Hero t={t.hero} locale={locale} />
        <Band words={t.band} />
        <Proof items={t.proof} />
        <Services t={t.services} />
        <Portfolio t={t.portfolio} locale={locale} />
        <Studio locale={locale} t={t} />
        <Packages t={t.packages} />
        <Process t={t.process} />
        <BigCta line={t.hero.tagline} cta={t.nav.cta} />
        <Contact t={t.contact} locale={locale} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
