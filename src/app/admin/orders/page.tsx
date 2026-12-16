import { getOrders } from "@/lib/data";
import { LOCATIONS } from "@/lib/config";
import { OrdersManager } from "@/components/admin/OrdersManager";

export const metadata = { title: "Orders · Admin" };

export default async function AdminOrdersPage() {
  const orders = await getOrders();
  const branches: Record<string, string> = {};
  for (const l of LOCATIONS) branches[l.id] = l.city;

  return <OrdersManager initial={orders} branches={branches} />;
}
