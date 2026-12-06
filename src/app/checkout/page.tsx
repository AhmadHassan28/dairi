import CheckoutForm from "@/components/checkout/CheckoutForm";
import { getAvailableDeliverySlots } from "@/lib/queries/catalog";

export default async function CheckoutPage() {
  const slots = await getAvailableDeliverySlots();
  return <main><CheckoutForm slots={slots} /></main>;
}
