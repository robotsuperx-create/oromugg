import type { Metadata } from "next";
import { LegalPage } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Terms of use — Ledgerly", description: "The rules for using the Ledgerly live demo." };

export default function Terms() {
  return (
    <LegalPage
      product="Ledgerly"
      brand={<Logo />}
      title={{ en: "Terms of use", fr: "Conditions d’utilisation", ar: "شروط الاستخدام", da: "شروط الاستعمال" }}
      updated="October 23, 2026"
      contactHref={caseStudyUrl()}
      intro={<p>These terms cover the Ledgerly live demo, an example product built by OROM UGG. By opening a demo workspace or creating an account you agree to them.</p>}
      sections={[
        { title: { en: "Trying it without an account", fr: "L’essai sans compte", ar: "التجربة دون حساب", da: "التجربة بلا حساب" }, body: <p>The demo is free and needs no account. It is offered as it is, for evaluating the product, and may be unavailable, reset or changed at any time.</p> },
        { title: { en: "Accounts", fr: "Comptes", ar: "الحسابات", da: "الحسابات" }, body: <p>You can also create an account with an email address and password, or keep a demo workspace. Accounts are free, are meant for evaluating the product, and may be removed if they are abused or when this example product is retired. You are responsible for the password you choose, which cannot be reset by email.</p> },
        { title: { en: "Not for real bookkeeping", fr: "Pas pour une vraie comptabilité", ar: "ليس لمسك دفاتر حقيقية", da: "ماشي للحسابات الحقيقية" }, body: <p>Invoices made in the demo are examples. Do not send them to real clients or rely on them for tax or accounting purposes.</p> },
        { title: { en: "Fair use", fr: "Usage loyal", ar: "الاستخدام العادل", da: "الاستعمال المعقول" }, body: <>
          <p>Please do not:</p>
          <ul>
            <li>try to read or change another visitor&apos;s workspace, or get around the database rules;</li>
            <li>open workspaces automatically or in bulk, or put heavy load on the service;</li>
            <li>add unlawful, hateful or infringing content.</li>
          </ul>
        </> },
        { title: { en: "Every name and number is fictional", fr: "Noms et chiffres fictifs", ar: "كل الأسماء والأرقام خيالية", da: "كاع السميات والأرقام ماشي حقيقيين" }, body: <p>Northlight Studio, its clients, deals, projects and invoices are invented. Any resemblance to real people or companies is a coincidence.</p> },
        { title: { en: "No guarantees", fr: "Aucune garantie", ar: "بلا ضمانات", da: "بلا ضمانات" }, body: <p>The demo is provided for evaluation only, without any warranty that figures are complete, accurate or always available.</p> },
      ]}
    />
  );
}
