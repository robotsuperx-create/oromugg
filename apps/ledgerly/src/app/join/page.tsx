import type { Metadata } from "next";
import { JoinPage } from "@orom/saas-kit";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Join your team — Ledgerly", description: "Accept an invitation to a Ledgerly workspace.", robots: { index: false } };

export default function Join() {
  return <JoinPage product="Ledgerly" brand={<Logo />} home="/dashboard" />;
}
