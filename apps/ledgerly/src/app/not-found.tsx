"use client";
import { useI18n } from "@orom/saas-kit";
import Link from "next/link";
import { Mark } from "@/lib/icons";

const T = {
  title: { en: "This page does not exist.", fr: "Cette page n’existe pas.", ar: "هذه الصفحة غير موجودة.", da: "هاد الصفحة ما كايناش." },
  body: { en: "The link may be old, or the address has a typo.", fr: "Le lien est peut-être ancien, ou l’adresse contient une faute de frappe.", ar: "ربما الرابط قديم، أو في العنوان خطأ مطبعي.", da: "يمكن الرابط قديم، ولا العنوان فيه غلطة." },
  home: { en: "Go to the start page", fr: "Aller à l’accueil", ar: "الذهاب إلى الصفحة الرئيسية", da: "رجع للصفحة الرئيسية" },
};

/** Uses the app's own design tokens, so the 404 matches the product around it. */
export default function NotFound() {
  const { tx } = useI18n();
  return (
    <main className="nf">
      <div className="nf-in">
        <Mark size={40} />
        <p className="nf-code" dir="ltr">404</p>
        <h1>{tx(T.title)}</h1>
        <p className="muted">{tx(T.body)}</p>
        <Link href="/" className="k-btn k-btn-primary k-btn-md">{tx(T.home)}</Link>
      </div>
    </main>
  );
}
