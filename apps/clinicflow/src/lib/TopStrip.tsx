"use client";
import { useI18n, type Lang } from "@orom/saas-kit";
import { hostUrl, siteLang } from "@orom/ui";

/** The agency site's contact section in the visitor's language. */
export const contactUrl = (lang: Lang) => `${hostUrl("site")}/${siteLang(lang)}#contact`;

/** The strip above every ClinicFlow landing: whose example product this is, and a way to reach him. */
export function TopStrip() {
  const { tx, lang } = useI18n();
  return (
    <div role="note" className="cf-strip">
      <span>
        {tx({
          en: "Example product by OROM UGG. Every visitor gets a private clinic to try.",
          fr: "Produit d’exemple conçu par OROM UGG. Chaque visiteur reçoit son propre cabinet à essayer.",
          ar: "منتج نموذجي من تصميم OROM UGG. يحصل كل زائر على عيادة خاصة به ليجرّبها.",
          da: "منتج نموذجي من خدمة OROM UGG. كل زائر كياخد عيادة ديالو بوحدو باش يجرّب.",
        })}
      </span>
      <a href={contactUrl(lang)}>
        {tx({ en: "Build something like this", fr: "Créer un produit comme celui-ci", ar: "اصنع منتجًا مثل هذا", da: "صايب شي حاجة بحال هادي" })}
        <span aria-hidden className="cf-strip-arrow">→</span>
      </a>
    </div>
  );
}
