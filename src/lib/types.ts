export type Category =
  | "pizza"
  | "shawarma"
  | "burger"
  | "wings"
  | "noodles"
  | "milkshake"
  | "sides";

export interface MenuItem {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
  available: boolean;
  featured: boolean;
  created_at?: string;
}

export type MenuItemInput = Omit<MenuItem, "id" | "created_at">;

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export type OrderStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  branch: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  notes?: string;
  created_at: string;
}
