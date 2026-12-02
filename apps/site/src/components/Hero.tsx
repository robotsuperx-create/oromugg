import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { STUDIO } from "@/content/studio";
import { whatsappLink } from "@/lib/site";

type Poster = { src: string; brand: string; category: string };

/** One frame of the drifting strip: a real campaign poster from the studio, no invented numbers. */
function Frame({ src, brand, category, tall }: Poster & { tall?: boolean }) {
  return (
    <figure className={`frame w-full ${tall ? "" : "scale-[0.96]"}`}>
      <img src={src} alt="" width={450} height={800} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent" />
      <span className="frame-perfs" style={{ insetInlineStart: 6 }} aria-hidden="true" />
      <span className="frame-perfs" style={{ insetInlineEnd: 6 }} aria-hidden="true" />
      <figcaption className="absolute inset-x-5 bottom-5 text-white">
        <span className="block text-[15px] font-semibold leading-tight" translate="no">{brand}</span>
        <span className="block text-[12.5px] opacity-80">{category}</span>
      </figcaption>
    </figure>
  );
}

export function Hero({ t, locale }: { t: Dict["hero"]; locale: Locale }) {
  // posters of the studio's campaign films and reels: real work, light to load
  const posters: Poster[] = STUDIO.flatMap((b) =>
    ["film", "r15", "r30"].map((id) => ({ src: `/studio/${b.slug}/${id}.jpg`, brand: b.name, category: b.category[locale] })),
  );
  const colA = posters.filter((_, i) => i % 2 === 0);
  const colB = posters.filter((_, i) => i % 2 === 1);

  return (
    <section className="relative overflow-hidden">
      {/* soft lime glow behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 start-[-10%] h-[520px] w-[520px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center pt-16 pb-10 lg:pt-24 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="eyebrow rise">{t.kicker}</p>
          <h1 className="display mt-5 text-[clamp(2.5rem,6.2vw,5.5rem)] text-snow rise rise-2">
            {t.title.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="display mt-4 text-[clamp(1.5rem,3.2vw,2.75rem)] text-lime-ink rise rise-2">{t.tagline}</p>
          <p className="mt-7 max-w-[36rem] text-[1.0625rem] leading-relaxed text-mist rise rise-3">
            {t.text}
          </p>
          <div className="mt-9 flex flex-wrap gap-3 rise rise-3">
            <a href={whatsappLink("Salam, OROM UGG — ")} className="btn btn-primary">
              {t.primary}
            </a>
            <a href="#portfolio" className="btn btn-outline">
              {t.secondary}
            </a>
          </div>
        </div>

        <div
          className="lg:col-span-5 relative h-[420px] sm:h-[520px] lg:h-[640px] rise rise-2"
          style={{
            maskImage: "linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 grid grid-cols-2 gap-4 px-2">
            <div className="overflow-hidden">
              <div className="strip-drift flex flex-col gap-4">
                {[...colA, ...colA].map((r, i) => (
                  <Frame key={i} {...r} tall />
                ))}
              </div>
            </div>
            <div className="overflow-hidden pt-16">
              <div className="strip-drift-slow flex flex-col gap-4">
                {[...colB, ...colB].map((r, i) => (
                  <Frame key={i} {...r} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
