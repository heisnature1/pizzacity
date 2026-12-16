import { NextResponse, type NextRequest } from "next/server";
import { createMenuItem, getMenuItems } from "@/lib/data";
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

export async function GET() {
  const items = await getMenuItems();
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) return unauthorized();

  const body = await req.json().catch(() => ({}));
  const name = String(body?.name ?? "").trim();
  const category = body?.category as Category;
  const price = Number(body?.price);

  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Invalid category." }, { status: 400 });
  }
  if (!Number.isFinite(price) || price < 0) {
    return NextResponse.json({ error: "Invalid price." }, { status: 400 });
  }

  const input: MenuItemInput = {
    name,
    category,
    price,
    description: String(body?.description ?? "").trim(),
    image: String(body?.image ?? ""),
    tags: Array.isArray(body?.tags)
      ? body.tags.map((t: unknown) => String(t)).filter(Boolean)
      : [],
    available: body?.available !== false,
    featured: Boolean(body?.featured),
  };

  const item = await createMenuItem(input);
  return NextResponse.json({ item }, { status: 201 });
}
