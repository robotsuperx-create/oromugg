import type { Metadata } from "next";
import { LegalPage } from "@orom/saas-kit";
import { caseStudyUrl } from "@orom/ui";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Privacy — Supportly", description: "What happens to the information you enter in the account or Supportly live demo." };

export default function Privacy() {
  return (
    <LegalPage
      product="Supportly"
      brand={<Logo />}
      title={{ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }}
      updated="2026-10-23"
      contactHref={caseStudyUrl()}
      intro={<p>Supportly is an example product designed and built by OROM UGG, a digital agency in Oujda, to show how an AI support desk can work. It is not a commercial service. This page explains, in plain words, what happens to information in the live demo.</p>}
      sections={[
        { title: { en: "When you open a workspace without an account", fr: "Quand vous ouvrez un espace sans compte", ar: "عند فتح مساحة عمل دون حساب", da: "ملي كتحل مساحة بلا حساب" }, body: <>
          <p>We create a temporary account for you with a random sign-in address that receives no mail, and a private workspace filled with sample data for a fictional e-bike shop. We never ask for your name, email address or payment details.</p>
          <p>To prevent abuse, the network address your request came from is stored with the time, so the demo can limit how many workspaces one network opens per hour.</p>
        </> },
        { title: { en: "What you type", fr: "Ce que vous saisissez", ar: "ما تكتبه", da: "داكشي اللي كتكتب" }, body: <>
          <p>Articles you add, questions you test and replies you write are stored in your workspace. Database rules (row-level security) make sure only your session can read or change it.</p>
          <p><strong>Demo accounts and everything in them are deleted automatically after 24 hours.</strong></p>
        </> },
        { title: { en: "How answers are produced", fr: "Comment les réponses sont produites", ar: "كيف تُنتَج الإجابات", da: "كيفاش كيتصاوبو الأجوبة" }, body: <>
          <p>Your articles are split into short passages and turned into numeric representations on our server, so questions can be matched by meaning rather than keywords.</p>
          <p>When AI replies are switched on, the question, the recent messages in that conversation and the best-matching passages are sent to Anthropic&apos;s Claude API, which writes the reply. Without it, the assistant quotes your articles directly.</p>
        </> },
        { title: { en: "Accounts you create yourself", fr: "Les comptes que vous créez", ar: "الحسابات التي تنشئها بنفسك", da: "الحسابات اللي كتصايب بيدّك" }, body: <>
          <p>If you create an account or keep a demo workspace, your name, email address and a hashed password are stored so you can sign in again, and the workspace is kept until you delete it from your profile settings. Teammates you invite get their own sign-in the same way.</p>
          <p>This example product sends no email: your address is not verified, no messages are sent to it, and a forgotten password cannot be reset. Invitation links are created for you to pass on yourself.</p>
        </> },
        { title: { en: "Where the data lives", fr: "Où sont stockées les données", ar: "أين تُخزَّن البيانات", da: "فين كتبقى المعطيات" }, body: <p>The database, sign-in and server functions run on Supabase. The app itself is served as a website; nothing is installed on your device.</p> },
        { title: { en: "Your browser", fr: "Votre navigateur", ar: "متصفحك", da: "المتصفح ديالك" }, body: <>
          <p>Your sign-in session and a few preferences, such as tips you have dismissed, your saved replies and the date range you picked, are kept in your browser&apos;s local storage so they survive a reload.</p>
          <p>Supportly does not use advertising or analytics cookies.</p>
        </> },
        { title: { en: "Please keep real data out", fr: "Ne saisissez pas de vraies données", ar: "يُرجى عدم إدخال بيانات حقيقية", da: "عافاك ما تدخلش معطيات حقيقية" }, body: <p>The demo is for trying the product. Do not paste real customer conversations, email addresses or anything private into it.</p> },
      ]}
    />
  );
}
