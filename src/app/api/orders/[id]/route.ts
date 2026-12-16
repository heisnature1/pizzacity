import { NextResponse, type NextRequest } from "next/server";
import { updateOrderStatus } from "@/lib/data";
import { isAdmin, unauthorized } from "@/lib/auth";
import type { OrderStatus } from "@/lib/types";

const STATUSES: OrderStatus[] = [
  "pending",
  "preparing",
  "ready",
  "delivered",
  "cancelled",
];

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(req)) return unauthorized();
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const status = body?.status as OrderStatus;

  if (!STATUSES.includes(status))
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });

  const order = await updateOrderStatus(id, status);
  if (!order)
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ order });
}
