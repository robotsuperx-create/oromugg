"use client";
import { SettingsShell, useI18n } from "@orom/saas-kit";
import type { ReactNode } from "react";

const ITEMS = [
  { href: "/settings", label: { en: "Reminders and billing", fr: "Relances et facturation", ar: "التذكيرات والفوترة", da: "التفكيرات والفوترة" } },
  { href: "/settings/team", label: { en: "Team", fr: "Équipe", ar: "الفريق", da: "الفرقة" } },
  { href: "/settings/plan", label: { en: "Plan and usage", fr: "Offre et utilisation", ar: "الخطة والاستخدام", da: "الباقة والاستعمال" } },
  { href: "/settings/profile", label: { en: "Your profile", fr: "Votre profil", ar: "ملفك الشخصي", da: "البروفايل ديالك" } },
];
const SUB = {
  en: "How Ledgerly chases late payments, your billing defaults and your plan.",
  fr: "Comment Ledgerly relance les retards de paiement, vos réglages de facturation et votre offre.",
  ar: "كيف يتابع Ledgerly المدفوعات المتأخرة، وإعدادات الفوترة، وخطتك.",
  da: "كيفاش Ledgerly كيتبّع الخلاص المتعطّل، الإعدادات ديال الفوترة، والباقة ديالك.",
};

export default function SettingsLayout({ children }: { children: ReactNode }) {
  const { tx } = useI18n();
  return <SettingsShell items={ITEMS} sub={tx(SUB)}>{children}</SettingsShell>;
}
