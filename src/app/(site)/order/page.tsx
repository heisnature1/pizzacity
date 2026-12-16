import { getMenuItems } from "@/lib/data";
import { LOCATIONS } from "@/lib/config";
import { OrderForm } from "@/components/OrderForm";

export const metadata = { title: "Order online" };

export default async function OrderPage() {
  const items = await getMenuItems({ availableOnly: true });
  const branches = LOCATIONS.map((l) => ({ id: l.id, city: l.city }));

  return (
    <div className="container-px pb-20 pt-10">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
          Order online
        </h1>
        <p className="mt-2 text-muted">
          Build your order, pick a branch, and we&apos;ll have it hot and ready
          for pickup or delivery.
        </p>
      </div>
      <OrderForm items={items} branches={branches} />
    </div>
  );
}
