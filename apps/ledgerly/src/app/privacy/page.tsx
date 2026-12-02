import type { Metadata } from "next";
import { LegalPage } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Privacy — Ledgerly", description: "What happens to the information you enter in the account or Ledgerly live demo." };

export default function Privacy() {
  return (
    <LegalPage
      product="Ledgerly"
      brand={<Logo />}
      title={{ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }}
      updated="October 23, 2026"
      contactHref={caseStudyUrl()}
      intro={<p>Ledgerly is an example product designed and built by OROM UGG, a digital agency in Oujda, to show how invoicing and payment reminders for freelancers can work. It is not a commercial service. This page explains what happens to information in the live demo.</p>}
      sections={[
        { title: { en: "When you open a workspace without signing up", fr: "Quand vous ouvrez un espace sans inscription", ar: "عند فتح مساحة عمل دون تسجيل", da: "ملي كتحلّ مساحة بلا تسجيل" }, body: <>
          <p>We create a temporary account for you with a random sign-in address that receives no mail, and a private workspace filled with sample clients, projects and invoices. We never ask for your name, email address or payment details.</p>
          <p>To prevent abuse, the network address your request came from is stored with the time, so the demo can limit how many workspaces one network opens per hour.</p>
        </> },
        { title: { en: "What you type", fr: "Ce que vous saisissez", ar: "ما تكتبه", da: "شنو كتكتب" }, body: <>
          <p>Clients, deals, time entries and invoices you create are stored in your workspace. Database rules (row-level security) make sure only your session can read or change them.</p>
          <p><strong>Demo accounts and everything in them are deleted automatically after 24 hours.</strong></p>
        </> },
        { title: { en: "Emails are never sent", fr: "Aucun e-mail n’est envoyé", ar: "لا تُرسل أي رسائل بريد", da: "حتى إيميل ما كيتصيفط" }, body: <p>Reminder emails are written and logged inside your workspace so you can read them, but they are never delivered. Sending an invoice only marks it as sent.</p> },
        { title: { en: "Accounts you create yourself", fr: "Les comptes que vous créez", ar: "الحسابات التي تنشئها بنفسك", da: "الحسابات اللي كتصاوب بيدك" }, body: <>
          <p>If you create an account or keep a demo workspace, your name, email address and a hashed password are stored so you can sign in again, and the workspace is kept until you delete it from your profile settings. Teammates you invite get their own sign-in the same way.</p>
          <p>This example product sends no email: your address is not verified, no messages are sent to it, and a forgotten password cannot be reset. Invitation links are created for you to pass on yourself.</p>
        </> },
        { title: { en: "Where the data lives", fr: "Où sont les données", ar: "أين تُحفظ البيانات", da: "فين كتتحفظ المعطيات" }, body: <p>The database, sign-in and server functions run on Supabase. The app itself is served as a website; nothing is installed on your device.</p> },
        { title: { en: "Your browser", fr: "Votre navigateur", ar: "متصفحك", da: "المتصفح ديالك" }, body: <>
          <p>Your sign-in session, a running timer and a few preferences, such as tips you have dismissed and the report period you picked, are kept in your browser&apos;s local storage.</p>
          <p>Ledgerly does not use advertising or analytics cookies.</p>
        </> },
        { title: { en: "Please keep real data out", fr: "N’y mettez pas de vraies données", ar: "يُرجى عدم إدخال بيانات حقيقية", da: "عافاك ما تدخلش معطيات حقيقية" }, body: <p>The demo is for trying the product. Do not add real clients, real bank details or anything private.</p> },
      ]}
    />
  );
}
