import Link from "next/link";
import { getMenuItems, getOrders } from "@/lib/data";
import { LOCATIONS, BRAND } from "@/lib/config";

export const metadata = { title: "Admin dashboard" };

const STATUS_STYLE: Record<string, string> = {
  pending: "bg-cheese/20 text-[#8a5b00]",
  preparing: "bg-brand-soft text-brand-dark",
  ready: "bg-basil/15 text-basil",
  delivered: "bg-ink/10 text-ink",
  cancelled: "bg-black/5 text-muted",
};

export default async function Dashboard() {
  const [menu, orders] = await Promise.all([getMenuItems(), getOrders()]);

  const available = menu.filter((i) => i.available).length;
  const active = orders.filter(
    (o) => o.status !== "cancelled" && o.status !== "delivered"
  );
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);
  const recent = orders.slice(0, 6);
  const branchLabel = (id: string) =>
    LOCATIONS.find((l) => l.id === id)?.city ?? id;

  const stats = [
    { label: "Menu items", value: String(menu.length), sub: `${available} available`, href: "/admin/menu" },
    { label: "Active orders", value: String(active.length), sub: "pending + preparing", href: "/admin/orders" },
    { label: "Total orders", value: String(orders.length), sub: "all time", href: "/admin/orders" },
    { label: "Revenue", value: `${BRAND.currency}${revenue}`, sub: "excl. cancelled", href: "/admin/orders" },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted">
            Welcome back — here&apos;s how Pizza City is doing.
          </p>
        </div>
        <Link href="/admin/menu" className="btn btn-primary">
          + Add menu item
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="card p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-muted">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-bold">Recent orders</h2>
          <Link
            href="/admin/orders"
            className="text-sm font-semibold text-brand hover:underline"
          >
            View all →
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="px-5 py-8 text-sm text-muted">No orders yet.</p>
        ) : (
          <ul className="divide-y divide-line">
            {recent.map((o) => (
              <li
                key={o.id}
                className="flex items-center justify-between gap-4 px-5 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {o.customer_name}{" "}
                    <span className="font-normal text-muted">
                      · {branchLabel(o.branch)}
                    </span>
                  </p>
                  <p className="truncate text-sm text-muted">
                    {o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-display font-bold text-brand">
                    {BRAND.currency}
                    {o.total}
                  </span>
                  <span
                    className={`chip capitalize ${
                      STATUS_STYLE[o.status] ?? "bg-surface-2 text-muted"
                    }`}
                  >
                    {o.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
