import { Suspense } from "react";
import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { VisitView } from "../../../VisitView";

export const generateMetadata = async ({ params }: { params: Promise<{ ref: string }> }) => {
  const { ref } = await params;
  return pageMeta(I18N, `/visit/${ref}`, { title: { en: "Your site visit", fr: "Votre visite technique", ar: "زيارتك الميدانية", da: "الزيارة ديالك" }, robots: { index: false } });
};

export default async function Page({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <Suspense><VisitView refId={decodeURIComponent(ref)} /></Suspense>;
}
