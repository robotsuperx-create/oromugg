import type { Metadata } from "next";
import { LegalPage } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Privacy — ClinicFlow", description: "What happens to the information you enter in a ClinicFlow account or a ready-made clinic." };

export default function Privacy() {
  return (
    <LegalPage
      product="ClinicFlow"
      brand={<Logo />}
      title={{ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }}
      updated="October 23, 2026"
      contactHref={caseStudyUrl()}
      intro={<p>ClinicFlow is an example product designed and built by OROM UGG, a digital agency in Oujda, to show how practice software for small clinics can work. It is not a commercial service and it is not a medical record system. This page explains what happens to the information you enter.</p>}
      sections={[
        { title: { en: "Never enter real patient information", fr: "Ne saisissez jamais de vraies données de patients", ar: "لا تُدخل أبدًا معلومات مرضى حقيقيين", da: "عمرك ما تدخّل معلومات ديال مرضى حقيقيين" }, body: <p><strong>ClinicFlow is not built or certified for real health data.</strong> Every patient, appointment and note in the ready-made clinic is invented. Please do not type details about real people, especially anything about their health.</p> },
        { title: { en: "When you open a ready-made clinic", fr: "Quand vous ouvrez un cabinet prêt à l’emploi", ar: "عندما تفتح عيادة جاهزة", da: "ملي كتحل عيادة واجدة" }, body: <>
          <p>We create a temporary account for you with a random sign-in address that receives no mail, and a private clinic filled with sample data. We never ask for your name, email address or payment details.</p>
          <p>To prevent abuse, the network address your request came from is stored with the time, so the service can limit how many clinics one network opens per hour.</p>
        </> },
        { title: { en: "What you type", fr: "Ce que vous saisissez", ar: "ما تكتبه", da: "داكشي اللي كتكتب" }, body: <>
          <p>Patients, appointments, notes and invoices you create are stored in your clinic. Database rules (row-level security) make sure only your session can read or change them, and that clinical notes are only returned to the practitioner and owner roles.</p>
          <p><strong>Ready-made clinics and everything in them are deleted automatically after 24 hours.</strong></p>
        </> },
        { title: { en: "Accounts you create yourself", fr: "Les comptes que vous créez", ar: "الحسابات التي تنشئها بنفسك", da: "الحسابات اللي كتصايب بيدك" }, body: <>
          <p>If you create an account or keep a ready-made clinic, your name, email address and a hashed password are stored so you can sign in again, and the clinic is kept until you delete it from your profile settings. Teammates you invite get their own sign-in the same way.</p>
          <p>This example product sends no email: your address is not verified, no messages are sent to it, and a forgotten password cannot be reset. Invitation links are created for you to pass on yourself.</p>
        </> },
        { title: { en: "Where the data lives", fr: "Où sont stockées les données", ar: "أين تُحفظ البيانات", da: "فين كتتحفظ المعلومات" }, body: <p>The database, sign-in and server functions run on Supabase. The app itself is served as a website; nothing is installed on your device.</p> },
        { title: { en: "Your browser", fr: "Votre navigateur", ar: "متصفحك", da: "البراوزر ديالك" }, body: <>
          <p>Your sign-in session and a few preferences, such as tips you have dismissed and the report period you picked, are kept in your browser&apos;s local storage.</p>
          <p>ClinicFlow does not use advertising or analytics cookies.</p>
        </> },
      ]}
    />
  );
}
