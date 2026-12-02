"use client";
import { useI18n } from "@orom/saas-kit";
import Link from "next/link";
import { Mark } from "./icons";

const T = {
  title: { en: "This page does not exist.", fr: "Cette page n’existe pas.", ar: "هذه الصفحة غير موجودة.", da: "هاد الصفحة ما كايناش." },
  body: { en: "The link may be old, or the address has a typo.", fr: "Le lien est peut-être ancien, ou l’adresse contient une faute de frappe.", ar: "قد يكون الرابط قديمًا، أو في العنوان خطأ مطبعي.", da: "يمكن الرابط قديم، ولا كاين شي غلطة فالعنوان." },
  home: { en: "Go to the start page", fr: "Aller à l’accueil", ar: "اذهب إلى الصفحة الرئيسية", da: "سير للصفحة الرئيسية" },
};

/** The 404 in the page's language, with the app's own tokens. */
export function NotFoundBody() {
  const { tx } = useI18n();
  return (
    <main className="nf">
      <div className="nf-in">
        <Mark size={40} />
        <p className="nf-code" dir="ltr">404</p>
        <h1>{tx(T.title)}</h1>
        <p>{tx(T.body)}</p>
        <Link href="/" className="k-btn k-btn-primary k-btn-md">{tx(T.home)}</Link>
      </div>
    </main>
  );
}
