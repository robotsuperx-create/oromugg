import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../../i18n";
import { Tracker } from "../../../../OrderView";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return pageMeta(I18N, `/order/track/${(await params).id}`, { title: { en: "Your order", fr: "Votre commande", ar: "طلبك", da: "الطلبية ديالك" }, robots: { index: false } });
}

export default async function Track({ params }: { params: Promise<{ id: string }> }) {
  return <Tracker id={(await params).id} />;
}
