"use client";

import { useMemo, useState } from "react";
import type { Order, OrderStatus } from "@/lib/types";
import { BRAND } from "@/lib/config";

const STATUS_ORDER: OrderStatus[] = [
  "pending",
  "preparing",
  "ready",
  "delivered",
  "cancelled",
];

const STATUS_STYLE: Record<OrderStatus, string> = {
  pending: "bg-cheese/20 text-[#8a5b00]",
  preparing: "bg-brand-soft text-brand-dark",
  ready: "bg-basil/15 text-basil",
  delivered: "bg-ink/10 text-ink",
  cancelled: "bg-black/5 text-muted",
};

export function OrdersManager({
  initial,
  branches,
}: {
  initial: Order[];
  branches: Record<string, string>;
}) {
  const [orders, setOrders] = useState<Order[]>(initial);
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [busy, setBusy] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.length };
    for (const s of STATUS_ORDER) c[s] = orders.filter((o) => o.status === s).length;
    return c;
  }, [orders]);

  const visible = useMemo(
    () => (filter === "all" ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter]
  );

  async function updateStatus(id: string, status: OrderStatus) {
    setBusy(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (res.ok && data.order)
        setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
    } finally {
      setBusy(null);
    }
  }

  const fmtTime = (iso: string) =>
    new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const tabs: (OrderStatus | "all")[] = ["all", ...STATUS_ORDER];

  return (
    <div className="mx-auto max-w-5xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
          Orders
        </h1>
        <p className="mt-1 text-sm text-muted">
          {orders.length} total · {counts.pending ?? 0} pending ·{" "}
          {counts.preparing ?? 0} preparing
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold capitalize transition ${
              filter === t
                ? "bg-ink text-white"
                : "border border-line bg-surface text-ink/80 hover:bg-surface-2"
            }`}
          >
            {t} ({counts[t] ?? 0})
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {visible.length === 0 && (
          <p className="card p-10 text-center text-muted">No orders here.</p>
        )}
        {visible.map((o) => (
          <div key={o.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display font-bold">
                  #{o.id.slice(-6).toUpperCase()}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">{o.customer_name}</span> ·{" "}
                  <a href={`tel:${o.phone}`} className="text-brand hover:underline">
                    {o.phone}
                  </a>
                </p>
                <p className="text-xs text-muted">
                  {branches[o.branch] ?? o.branch} · {fmtTime(o.created_at)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-extrabold text-brand">
                  {BRAND.currency}
                  {o.total}
                </p>
                <span
                  className={`chip capitalize ${
                    STATUS_STYLE[o.status]
                  }`}
                >
                  {o.status}
                </span>
              </div>
            </div>

            <ul className="mt-4 space-y-1 border-t border-line pt-3 text-sm">
              {o.items.map((i) => (
                <li key={i.id} className="flex justify-between">
                  <span className="text-muted">
                    {i.qty}× {i.name}
                  </span>
                  <span className="font-medium">
                    {BRAND.currency}
                    {i.price * i.qty}
                  </span>
                </li>
              ))}
            </ul>

            {o.notes && (
              <p className="mt-3 rounded-lg bg-surface-2 px-3 py-2 text-sm text-muted">
                Note: {o.notes}
              </p>
            )}

            <div className="mt-4 flex items-center gap-2">
              <label className="text-sm text-muted">Status:</label>
              <select
                className="input max-w-[180px] py-1.5"
                value={o.status}
                disabled={busy === o.id}
                onChange={(e) =>
                  updateStatus(o.id, e.target.value as OrderStatus)
                }
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s} className="capitalize">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
