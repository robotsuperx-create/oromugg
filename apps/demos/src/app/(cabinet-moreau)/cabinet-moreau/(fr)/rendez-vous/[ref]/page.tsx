import { Suspense } from "react";
import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { RdvView } from "../../../RdvView";

export async function generateMetadata({ params }: { params: Promise<{ ref: string }> }) {
  return pageMeta(I18N, `/rendez-vous/${(await params).ref}`, { title: { fr: "Votre rendez-vous", en: "Your meeting", ar: "موعدك", da: "الموعد ديالك" }, robots: { index: false } });
}

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <Suspense><RdvView refId={decodeURIComponent(ref)} /></Suspense>;
}
