import type { Metadata } from "next";
import { JoinPage } from "@orom/saas-kit";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Join your team — Supportly", description: "Accept an invitation to a Supportly workspace.", robots: { index: false } };

export default function Join() {
  return <JoinPage product="Supportly" brand={<Logo />} home="/overview" />;
}
