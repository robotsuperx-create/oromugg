import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { STUDIO } from "@/content/studio";
import { STUDIO_T } from "@/i18n/studio";
import { studioAssets } from "@/lib/studio-assets";
import { demoUrl } from "@/lib/site";
import { StudioGallery } from "./StudioGallery";
import { CreatorsSide } from "./CreatorsSide";
import { StudioTabs } from "./StudioTabs";

/** The studio: ad campaigns on one side, the creators' real videos on the other. */
export function Studio({ locale, t }: { locale: Locale; t: Dict }) {
  const st = STUDIO_T[locale];
  const assets = studioAssets();
  const siteHref = Object.fromEntries(STUDIO.map((b) => [b.slug, demoUrl(b.slug)]));
  return (
    <section id="studio" className="studio-scope rule scroll-mt-16" aria-labelledby="studio-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28">
        <h2 id="studio-title" className="display text-4xl sm:text-5xl text-snow">{st.title}</h2>
        <p className="mt-5 max-w-3xl text-mist leading-relaxed">{st.lead}</p>
        <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
          {st.counts.map(([n, label]) => (
            <li key={label} className="grid">
              <b className="display text-4xl text-lime-ink tabular-nums">{n}</b>
              <span className="text-sm text-dim">{label}</span>
            </li>
          ))}
        </ul>
      </div>
      <StudioTabs
        labels={t.studioTabs}
        campaigns={<StudioGallery brands={STUDIO} assets={assets} locale={locale} t={st} siteHref={siteHref} />}
        creators={<CreatorsSide t={t.creators} cta={t.contact.whatsapp} />}
      />
      <div className="pb-20 lg:pb-28" />
    </section>
  );
}
