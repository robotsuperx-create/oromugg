import { Suspense } from "react";
import { pageMeta } from "@/kit/i18n/server";
import { AppointmentView } from "../../../AppointmentView";
import { I18N } from "../../../i18n";

export const generateMetadata = async ({ params }: { params: Promise<{ ref: string }> }) => {
  const { ref } = await params;
  return pageMeta(I18N, `/appointment/${ref}`, { title: { en: "Your appointment", fr: "Votre rendez-vous", ar: "موعدك", da: "الموعد ديالك" }, robots: { index: false } });
};

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <Suspense><AppointmentView refId={decodeURIComponent(ref)} /></Suspense>;
}
