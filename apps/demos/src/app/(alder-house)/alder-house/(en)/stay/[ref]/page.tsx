import { Suspense } from "react";
import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { StayView } from "../../../StayView";

export async function generateMetadata({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return pageMeta(I18N, `/stay/${ref}`, { title: { en: "Your booking", fr: "Votre réservation", ar: "حجزك", da: "الحجز ديالك" }, robots: { index: false } });
}

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <Suspense><StayView ref_={decodeURIComponent(ref)} /></Suspense>;
}
