import { getMenuItems } from "@/lib/data";
import { MenuManager } from "@/components/admin/MenuManager";

export const metadata = { title: "Menu · Admin" };

export default async function AdminMenuPage() {
  const items = await getMenuItems();
  return <MenuManager initial={items} />;
}
