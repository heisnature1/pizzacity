import { SEED_MENU, SEED_ORDERS } from "./seed";
import { getAdminSupabase, SUPABASE_READY } from "./supabase/admin";
import type {
  Category,
  MenuItem,
  Order,
  OrderItem,
  OrderStatus,
} from "./types";

/* ----------------------------- in-memory store ---------------------------- */
// Used as a fallback when Supabase is not configured, and to keep the preview
// fully functional out of the box. Persisted on globalThis to survive HMR.

type Store = { menu: MenuItem[]; orders: Order[] };
const g = globalThis as unknown as { __pizzacityStore?: Store };

function store(): Store {
  if (!g.__pizzacityStore) {
    g.__pizzacityStore = {
      menu: structuredClone(SEED_MENU),
      orders: structuredClone(SEED_ORDERS),
    };
  }
  return g.__pizzacityStore;
}

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

/* ------------------------------- row mapping ------------------------------- */
function rowToMenuItem(r: Record<string, any>): MenuItem {
  return {
    id: r.id,
    category: r.category,
    name: r.name,
    description: r.description ?? "",
    price: Number(r.price),
    image: r.image ?? "",
    tags: r.tags ?? [],
    available: r.available ?? true,
    featured: r.featured ?? false,
    created_at: r.created_at,
  };
}

function rowToOrder(r: Record<string, any>): Order {
  return {
    id: r.id,
    customer_name: r.customer_name,
    phone: r.phone,
    branch: r.branch,
    items: r.items ?? [],
    total: Number(r.total),
    status: r.status,
    notes: r.notes ?? "",
    created_at: r.created_at,
  };
}

/* --------------------------------- menu ----------------------------------- */
export interface MenuFilter {
  category?: Category;
  availableOnly?: boolean;
}

export async function getMenuItems(filter: MenuFilter = {}): Promise<MenuItem[]> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    let q = sb.from("menu_items").select("*");
    if (filter.category) q = q.eq("category", filter.category);
    if (filter.availableOnly) q = q.eq("available", true);
    const { data, error } = await q.order("created_at", { ascending: false });
    if (error) throw error;
    return (data as any[]).map(rowToMenuItem);
  }
  let items = store().menu;
  if (filter.category) items = items.filter((i) => i.category === filter.category);
  if (filter.availableOnly) items = items.filter((i) => i.available);
  return items;
}

export async function getMenuItem(id: string): Promise<MenuItem | null> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const { data, error } = await sb.from("menu_items").select("*").eq("id", id).single();
    if (error) return null;
    return rowToMenuItem(data as any);
  }
  return store().menu.find((i) => i.id === id) ?? null;
}

export type MenuItemInput = Omit<MenuItem, "id" | "created_at">;

export async function createMenuItem(input: MenuItemInput): Promise<MenuItem> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const row = { ...input, id: newId(), created_at: new Date().toISOString() };
    const { data, error } = await sb.from("menu_items").insert(row).select().single();
    if (error) throw error;
    return rowToMenuItem(data as any);
  }
  const item: MenuItem = { ...input, id: newId(), created_at: new Date().toISOString() };
  store().menu.unshift(item);
  return item;
}

export async function updateMenuItem(
  id: string,
  patch: Partial<MenuItemInput>
): Promise<MenuItem | null> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const { data, error } = await sb
      .from("menu_items")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return rowToMenuItem(data as any);
  }
  const item = store().menu.find((i) => i.id === id);
  if (!item) return null;
  Object.assign(item, patch);
  return item;
}

export async function deleteMenuItem(id: string): Promise<boolean> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const { error } = await sb.from("menu_items").delete().eq("id", id);
    if (error) throw error;
    return true;
  }
  const s = store();
  const before = s.menu.length;
  s.menu = s.menu.filter((i) => i.id !== id);
  return s.menu.length < before;
}

/* --------------------------------- orders --------------------------------- */
export async function getOrders(status?: OrderStatus): Promise<Order[]> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    let q = sb.from("orders").select("*");
    if (status) q = q.eq("status", status);
    const { data, error } = await q.order("created_at", { ascending: false });
    if (error) throw error;
    return (data as any[]).map(rowToOrder);
  }
  let orders = store().orders;
  if (status) orders = orders.filter((o) => o.status === status);
  return orders;
}

export async function getOrder(id: string): Promise<Order | null> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const { data, error } = await sb.from("orders").select("*").eq("id", id).single();
    if (error) return null;
    return rowToOrder(data as any);
  }
  return store().orders.find((o) => o.id === id) ?? null;
}

export type OrderInput = Omit<Order, "id" | "created_at" | "status"> & {
  status?: OrderStatus;
};

export async function createOrder(input: OrderInput): Promise<Order> {
  const order: Order = {
    id: newId(),
    customer_name: input.customer_name,
    phone: input.phone,
    branch: input.branch,
    items: input.items,
    total: input.total,
    status: input.status ?? "pending",
    notes: input.notes,
    created_at: new Date().toISOString(),
  };
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const { data, error } = await sb.from("orders").insert(order).select().single();
    if (error) throw error;
    return rowToOrder(data as any);
  }
  store().orders.unshift(order);
  return order;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Order | null> {
  if (SUPABASE_READY) {
    const sb = getAdminSupabase();
    const { data, error } = await sb
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return rowToOrder(data as any);
  }
  const order = store().orders.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  return order;
}

export function computeTotal(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
