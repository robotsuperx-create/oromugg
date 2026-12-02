import type { Metadata } from "next";
import { LegalPage } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Terms of use — ClinicFlow", description: "The rules for using ClinicFlow, an example product." };

export default function Terms() {
  return (
    <LegalPage
      product="ClinicFlow"
      brand={<Logo />}
      title={{ en: "Terms of use", fr: "Conditions d’utilisation", ar: "شروط الاستخدام", da: "شروط الاستعمال" }}
      updated="October 23, 2026"
      contactHref={caseStudyUrl()}
      intro={<p>These terms cover ClinicFlow, an example product built by OROM UGG. By opening a ready-made clinic or creating an account you agree to them.</p>}
      sections={[
        { title: { en: "The ready-made clinic", fr: "Le cabinet prêt à l’emploi", ar: "العيادة الجاهزة", da: "العيادة الواجدة" }, body: <p>The ready-made clinic is free and needs no account. It is offered as it is, for evaluating the product, and may be unavailable, reset or changed at any time.</p> },
        { title: { en: "Accounts", fr: "Comptes", ar: "الحسابات", da: "الحسابات" }, body: <p>You can also create an account with an email address and password, or keep a ready-made clinic. Accounts are free, are meant for evaluating the product, and may be removed if they are abused or when this example product is retired. You are responsible for the password you choose, which cannot be reset by email.</p> },
        { title: { en: "Not for clinical use", fr: "Pas d’usage clinique", ar: "ليس للاستخدام السريري", da: "ماشي للاستعمال الطبي" }, body: <p>ClinicFlow must not be used to run a real practice, to store information about real patients, or to make any clinical decision.</p> },
        { title: { en: "Fair use", fr: "Usage loyal", ar: "الاستخدام المسؤول", da: "الاستعمال المعقول" }, body: <>
          <p>Please do not:</p>
          <ul>
            <li>try to read or change another visitor&apos;s clinic, or get around the role rules;</li>
            <li>open clinics automatically or in bulk, or put heavy load on the service;</li>
            <li>add unlawful, hateful or infringing content.</li>
          </ul>
        </> },
        { title: { en: "The clinic’s people are fictional", fr: "Les personnes du cabinet sont fictives", ar: "أشخاص العيادة خياليون", da: "الناس ديال العيادة ماشي حقيقيين" }, body: <p>Harbor Physio, its team, its patients and every appointment, note and invoice in the ready-made clinic are invented. Any resemblance to real people is a coincidence.</p> },
        { title: { en: "No guarantees", fr: "Aucune garantie", ar: "لا ضمانات", da: "حتى ضمانة" }, body: <p>ClinicFlow is provided for evaluation only, without any warranty that it is complete, accurate or always available.</p> },
      ]}
    />
  );
}
