import { Suspense } from "react";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { AccountView } from "../../AccountView";
import { BASE, W } from "../../data";
import { I18N } from "../../i18n";
import { PageTop } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/account", { title: W.myForge, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/account`, label: t(W.myForge) }]} eyebrow={t({ en: "Classes, lifts, membership", fr: "Cours, charges, abonnement", ar: "الحصص، والرفعات، والاشتراك", da: "الحصص، الرفعات، الاشتراك" })} title={t({ en: "MY FORGE", fr: "MON FORGE", ar: "حسابي في FORGE", da: "FORGE ديالي" })} kind="account" />
      <Suspense fallback={<div className="fg-section"><div className="fg-skeleton" /></div>}><AccountView /></Suspense>
    </>
  );
}
