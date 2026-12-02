"use client";
import { kitText, useI18n } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { IconArrow } from "./icons";

const LABEL = {
  en: "Example product by OROM UGG. Open it and try it: every visitor gets a private workspace.",
  fr: "Produit d’exemple conçu par OROM UGG. Ouvrez-le et essayez-le : chaque visiteur a son propre espace privé.",
  ar: "منتج نموذجي من تصميم OROM UGG. افتحه وجرّبه: لكل زائر مساحة عمل خاصة به.",
  da: "منتوج ديال المثال من تصميم OROM UGG. حلّو وجرّبو: كل زائر كيدّي مساحة خاصة بيه.",
};

/** The studio's top strip ("Example product by OROM UGG · Build something like this"), in the page's language. */
export function TopStrip() {
  const { tx } = useI18n();
  return (
    <div className="sp-strip" role="note">
      <span>{tx(LABEL)}</span>
      <a href={caseStudyUrl()}>{tx(kitText.buildLikeThis)}<IconArrow size={13} /></a>
    </div>
  );
}
