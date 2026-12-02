import { Suspense } from "react";
import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { MatterView } from "../../../MatterView";

export async function generateMetadata({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return pageMeta(I18N, `/matter/${ref}`, { title: { en: "Your request", fr: "Votre demande", ar: "طلبك", da: "الطلب ديالك" }, robots: { index: false } });
}

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <div data-no-motion><Suspense><MatterView refId={decodeURIComponent(ref)} /></Suspense></div>;
}
