import { pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../../i18n";
import { OrderConfirmation } from "../../../Orders";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return pageMeta(I18N, `/order/${(await params).id}`, { title: { en: "Order confirmed", fr: "Commande confirmée", ar: "تم تأكيد الطلب", da: "الطلبية تأكدات" }, robots: { index: false } });
}

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  return <OrderConfirmation id={(await params).id} />;
}
