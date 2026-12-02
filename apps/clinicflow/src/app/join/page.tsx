import type { Metadata } from "next";
import { JoinPage } from "@orom/saas-kit";
import { Logo } from "@/lib/icons";

export const metadata: Metadata = { title: "Join your clinic — ClinicFlow", description: "Accept an invitation to a clinic on ClinicFlow.", robots: { index: false } };

export default function Join() {
  return <JoinPage product="ClinicFlow" brand={<Logo />} home="/today" />;
}
