import type { Tx } from "@/kit/i18n/core";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, GROUPS, GROUP_LINES, TREATMENTS, fromText } from "../../data";
import { I18N } from "../../i18n";
import { PriceSchedule } from "../../PriceSchedule";

export const generateMetadata = () => pageMeta(I18N, "/treatments", {
  title: { en: "Treatments & prices", fr: "Soins & tarifs", ar: "العلاجات والأسعار", da: "العلاجات والأثمنة" },
  description: {
    en: "Checkups, children's dentistry, fillings, root canals, crowns, implants, whitening and clear aligners, with prices.",
    fr: "Bilans, soins pour enfants, obturations, traitements de canal, couronnes, implants, blanchiment et aligneurs transparents, avec les prix.",
    ar: "فحوص وطب أسنان الأطفال وحشوات وعلاج العصب وتيجان وزرعات وتبييض ومقوّمات شفافة، مع الأسعار.",
    da: "فحص، سنان الدراري، الحشوات، علاج العصب، الكورونات، الزرعات، التبييض والتقويم الشفاف، مع الأثمنة.",
  },
});
const KIND: Record<string, Tx> = {
  Urgent: { en: "Urgent care", fr: "Urgences", ar: "الرعاية العاجلة", da: "المستعجل" },
  Prevent: { en: "Prevention", fr: "Prévention", ar: "الوقاية", da: "الوقاية" },
  Repair: { en: "Repairs", fr: "Réparations", ar: "الإصلاحات", da: "التصليح" },
  Smile: { en: "Cosmetic", fr: "Esthétique", ar: "التجميل", da: "التجميل" },
};

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const title = t({ en: "Treatments and prices", fr: "Soins et tarifs", ar: "العلاجات والأسعار", da: "العلاجات والأثمنة" });
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/treatments`, label: t({ en: "Treatments", fr: "Soins", ar: "العلاجات", da: "العلاجات" }) }]} eyebrow={t({ en: "Real prices, written down", fr: "De vrais prix, par écrit", ar: "أسعار حقيقية، مكتوبة", da: "أثمنة حقيقية، مكتوبة" })} title={title}
        intro={t({
          en: "Everything we do, what it involves, how long you are in the chair and what it costs with and without a plan. You always get a written estimate before any treatment starts.",
          fr: "Tout ce que nous faisons, ce que cela implique, le temps passé au fauteuil et le prix avec et sans assurance. Vous recevez toujours un devis écrit avant le début de tout soin.",
          ar: "كل ما نقدّمه، وما يتضمنه، وكم تبقى على الكرسي، وكم يكلّف بتأمين ومن دونه. تحصل دائمًا على تقدير مكتوب قبل بدء أي علاج.",
          da: "كلشي اللي كنديرو، شنو فيه، شحال كتبقى ف الكرسي وبشحال بالتأمين وبلا بيه. ديما كتاخد تقدير مكتوب قبل ما يبدا أي علاج.",
        })} />
      <section className="bs-section bs-prices" aria-label={t({ en: "Fee schedule", fr: "Grille tarifaire", ar: "جدول الأسعار", da: "لائحة الأثمنة" })}>
        <PriceSchedule />
      </section>
      <section className="bs-section bs-kinds" aria-labelledby="kinds-h">
        <h2 className="bs-h2" id="kinds-h">{t({ en: "Four kinds of care", fr: "Quatre types de soins", ar: "أربعة أنواع من الرعاية", da: "ربعة ديال الأنواع ديال العلاج" })}</h2>
        <div className="bs-kinds-grid">
          {GROUPS.map((g) => (
            <article key={g}>
              <h3>{t(KIND[g])}</h3>
              <p>{t(GROUP_LINES[g])}</p>
              <ul>{TREATMENTS.filter((x) => x.group === g).map((x) => <li key={x.id}><Link href={`${BASE}/treatments/${x.slug}`}>{t(x.name)}</Link><span>{fromText(i, x)}</span></li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bs-section bs-final-cta">
        <h2>{t({ en: "Not sure which one you need?", fr: "Vous ne savez pas lequel choisir ?", ar: "لست متأكدًا مما تحتاج إليه؟", da: "ما عارفش شمن واحد خاصك؟" })}</h2>
        <div className="bs-cta"><Link className="bs-btn" href={`${BASE}/#smile`}>{t({ en: "Tap the tooth that bothers you", fr: "Touchez la dent qui vous gêne", ar: "اضغط على السنّ التي تزعجك", da: "كليكي على السنة اللي مقلقاك" })}</Link><Link className="bs-btn bs-btn-ghost" href={`${BASE}/book?treatment=checkup`}>{t({ en: "Book a checkup", fr: "Réserver un bilan", ar: "احجز فحصًا", da: "حجز فحص" })}</Link></div>
      </section>
    </>
  );
}
