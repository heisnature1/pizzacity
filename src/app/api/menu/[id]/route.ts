import { NextResponse, type NextRequest } from "next/server";
import { deleteMenuItem, updateMenuItem } from "@/lib/data";
import { isAdmin, unauthorized } from "@/lib/auth";
import type { Category, MenuItemInput } from "@/lib/types";

const CATEGORIES: Category[] = [
  "pizza",
  "shawarma",
  "burger",
  "wings",
  "noodles",
  "milkshake",
  "sides",
];

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(req)) return unauthorized();
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const patch: Partial<MenuItemInput> = {};
  if (typeof body?.name === "string") patch.name = body.name.trim();
  if (typeof body?.description === "string")
    patch.description = body.description.trim();
  if (typeof body?.image === "string") patch.image = body.image.trim();
  if (typeof body?.category === "string" && CATEGORIES.includes(body.category))
    patch.category = body.category;
  if (typeof body?.price === "number" && Number.isFinite(body.price))
    patch.price = body.price;
  if (Array.isArray(body?.tags))
    patch.tags = body.tags.map((t: unknown) => String(t)).filter(Boolean);
  if (typeof body?.available === "boolean") patch.available = body.available;
  if (typeof body?.featured === "boolean") patch.featured = body.featured;

  const item = await updateMenuItem(id, patch);
  if (!item)
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ item });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(req)) return unauthorized();
  const { id } = await params;
  const ok = await deleteMenuItem(id);
  if (!ok)
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
