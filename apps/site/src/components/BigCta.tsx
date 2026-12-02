import { whatsappLink } from "@/lib/site";

/** The closing promise, set as large as the hero, right before the contact form. */
export function BigCta({ line, cta }: { line: string; cta: string }) {
  return (
    <section className="bigcta">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
        <p className="display bigcta-line">{line}</p>
        <a href={whatsappLink("Salam, OROM UGG — ")} className="btn bigcta-btn mt-10">{cta}</a>
      </div>
    </section>
  );
}
