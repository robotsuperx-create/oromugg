"use client";
import { SettingsShell, useI18n } from "@orom/saas-kit";
import type { ReactNode } from "react";

const ITEMS = [
  { href: "/settings", label: { en: "Clinic", fr: "Cabinet", ar: "العيادة", da: "العيادة" } },
  { href: "/settings/team", label: { en: "Team and roles", fr: "Équipe et rôles", ar: "الفريق والأدوار", da: "الفرقة والأدوار" } },
  { href: "/settings/plan", label: { en: "Plan and usage", fr: "Formule et utilisation", ar: "الباقة والاستخدام", da: "الباقة والاستعمال" } },
  { href: "/settings/profile", label: { en: "Your profile", fr: "Votre profil", ar: "ملفك الشخصي", da: "البروفايل ديالك" } },
];
const SUB = { en: "Your clinic, the people who work in it, and your plan.", fr: "Votre cabinet, l’équipe qui y travaille et votre formule.", ar: "عيادتك والعاملون فيها وباقتك.", da: "العيادة ديالك، الناس اللي خدامين فيها، والباقة ديالك." };

export default function SettingsLayout({ children }: { children: ReactNode }) {
  const { tx } = useI18n();
  return <SettingsShell items={ITEMS} sub={tx(SUB)}>{children}</SettingsShell>;
}
