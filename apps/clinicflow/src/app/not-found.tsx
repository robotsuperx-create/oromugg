"use client";
import { useI18n } from "@orom/saas-kit";
import Link from "next/link";
import { Mark } from "@/lib/icons";

const W = {
  title: { en: "This page does not exist.", fr: "Cette page n’existe pas.", ar: "هذه الصفحة غير موجودة.", da: "هاد الصفحة ما كايناش." },
  body: { en: "The link may be old, or the address has a typo.", fr: "Le lien est peut-être ancien, ou l’adresse contient une faute de frappe.", ar: "ربما يكون الرابط قديمًا، أو في العنوان خطأ مطبعي.", da: "يمكن الرابط قديم، ولا العنوان فيه شي غلطة." },
  home: { en: "Go to the start page", fr: "Aller à l’accueil", ar: "الذهاب إلى الصفحة الرئيسية", da: "سير للصفحة الرئيسية" },
};

/** Uses the app's own design tokens, so the 404 matches the product around it. */
export default function NotFound() {
  const { tx } = useI18n();
  return (
    <main className="nf">
      <div className="nf-in">
        <span className="nf-arch" aria-hidden><Mark size={56} /></span>
        <p className="nf-code">404</p>
        <h1>{tx(W.title)}</h1>
        <p className="muted">{tx(W.body)}</p>
        <Link href="/" className="k-btn k-btn-primary k-btn-md">{tx(W.home)}</Link>
      </div>
    </main>
  );
}
