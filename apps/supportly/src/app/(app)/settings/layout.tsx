"use client";
import { SettingsShell, useI18n } from "@orom/saas-kit";
import type { ReactNode } from "react";
import { C } from "@/lib/copy";

const ITEMS = [
  { href: "/settings", label: C.assistant },
  { href: "/settings/team", label: C.team },
  { href: "/settings/plan", label: C.planUsage },
  { href: "/settings/profile", label: C.yourProfile },
];
const SUB = { en: "How the assistant answers, who is on your team, and your plan.", fr: "La façon de répondre de l’assistant, votre équipe et votre offre.", ar: "طريقة إجابة المساعد، وأعضاء فريقك، وخطتك.", da: "كيفاش كيجاوب المساعد، شكون فالفريق ديالك، والباقة ديالك." };

export default function SettingsLayout({ children }: { children: ReactNode }) {
  const { tx } = useI18n();
  return <SettingsShell items={ITEMS} sub={tx(SUB)}>{children}</SettingsShell>;
}
