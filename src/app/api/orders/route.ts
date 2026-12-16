import { NextResponse, type NextRequest } from "next/server";
import { createOrder, getOrders } from "@/lib/data";
import { isAdmin, unauthorized } from "@/lib/auth";
import type { OrderItem, OrderStatus } from "@/lib/types";

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return unauthorized();
  const status = req.nextUrl.searchParams.get("status") as OrderStatus | null;
  const orders = await getOrders(status ?? undefined);
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));

  const items: OrderItem[] = Array.isArray(body?.items)
    ? body.items
        .map((i: any) => ({
          id: String(i?.id ?? ""),
          name: String(i?.name ?? ""),
          price: Number(i?.price),
          qty: Number(i?.qty),
        }))
        .filter((i: OrderItem) => i.name && i.qty > 0 && Number.isFinite(i.price))
    : [];

  const customer_name = String(body?.customer_name ?? "").trim();
  const phone = String(body?.phone ?? "").trim();
  const branch = String(body?.branch ?? "").trim();
  const total = Number(body?.total);

  if (items.length === 0)
    return NextResponse.json(
      { error: "Your order has no items." },
      { status: 400 }
    );
  if (!customer_name || !phone || !branch)
    return NextResponse.json(
      { error: "Name, phone and branch are required." },
      { status: 400 }
    );
  if (!Number.isFinite(total) || total < 0)
    return NextResponse.json({ error: "Invalid total." }, { status: 400 });

  const order = await createOrder({
    customer_name,
    phone,
    branch,
    items,
    total,
    notes: String(body?.notes ?? "").trim(),
  });

  return NextResponse.json({ order }, { status: 201 });
}
