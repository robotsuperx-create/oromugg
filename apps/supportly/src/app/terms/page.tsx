import type { Metadata } from "next";
import { LegalPage } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Terms of use — Supportly", description: "The rules for using the Supportly live demo." };

export default function Terms() {
  return (
    <LegalPage
      product="Supportly"
      brand={<Logo />}
      title={{ en: "Terms of use", fr: "Conditions d’utilisation", ar: "شروط الاستخدام", da: "شروط الاستعمال" }}
      updated="2026-10-23"
      contactHref={caseStudyUrl()}
      intro={<p>These terms cover the Supportly live demo, an example product built by OROM UGG. By opening a demo workspace or creating an account you agree to them.</p>}
      sections={[
        { title: { en: "Trying it without an account", fr: "L’essai sans compte", ar: "التجربة دون حساب", da: "التجربة بلا حساب" }, body: <p>The demo is free and needs no account. It is offered as it is, for evaluating the product, and may be unavailable, reset or changed at any time.</p> },
        { title: { en: "Accounts", fr: "Comptes", ar: "الحسابات", da: "الحسابات" }, body: <p>You can also create an account with an email address and password, or keep a demo workspace. Accounts are free, are meant for evaluating the product, and may be removed if they are abused or when this example product is retired. You are responsible for the password you choose, which cannot be reset by email.</p> },
        { title: { en: "Fair use", fr: "Usage loyal", ar: "الاستخدام العادل", da: "الاستعمال المعقول" }, body: <>
          <p>Please do not:</p>
          <ul>
            <li>try to read or change another visitor&apos;s workspace, or get around the database rules;</li>
            <li>open workspaces automatically or in bulk, or put heavy load on the service;</li>
            <li>add unlawful, hateful or infringing content, or use the assistant to produce spam.</li>
          </ul>
        </> },
        { title: { en: "Your content", fr: "Votre contenu", ar: "محتواك", da: "المحتوى ديالك" }, body: <p>Anything you write stays yours. It is stored only to run your workspace: a demo workspace is deleted after 24 hours, an account you created is kept until you delete it.</p> },
        { title: { en: "The ready-made store is fictional", fr: "La boutique fournie est fictive", ar: "المتجر الجاهز خيالي", da: "الحانوت الواجد ماشي حقيقي" }, body: <p>Lumen Bikes, its customers, their conversations and the help articles in the demo are invented. Any resemblance to real people or companies is a coincidence.</p> },
        { title: { en: "No guarantees", fr: "Aucune garantie", ar: "لا ضمانات", da: "بلا ضمانات" }, body: <p>The demo is not meant for real customers. Answers written by the assistant can be wrong, so check anything important against your own policies.</p> },
      ]}
    />
  );
}
