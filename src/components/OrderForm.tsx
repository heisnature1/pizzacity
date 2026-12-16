"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MenuItem, OrderItem } from "@/lib/types";
import { CATEGORIES, BRAND } from "@/lib/config";
import { Spinner } from "@/components/ui/Spinner";

type Branch = { id: string; city: string };

export function OrderForm({
  items,
  branches,
}: {
  items: MenuItem[];
  branches: Branch[];
}) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [branch, setBranch] = useState(branches[0]?.id ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const groups = useMemo(() => {
    return CATEGORIES.map((c) => ({
      ...c,
      items: items.filter((i) => i.category === c.id),
    })).filter((g) => g.items.length > 0);
  }, [items]);

  const selected: OrderItem[] = useMemo(() => {
    return items
      .filter((i) => (qty[i.id] ?? 0) > 0)
      .map((i) => ({ id: i.id, name: i.name, price: i.price, qty: qty[i.id] }));
  }, [items, qty]);

  const total = useMemo(
    () => selected.reduce((s, i) => s + i.price * i.qty, 0),
    [selected]
  );

  const setQ = (id: string, v: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, v) }));

  async function submit() {
    setError(null);
    if (selected.length === 0) {
      setError("Add at least one item to your order.");
      return;
    }
    if (!name.trim() || !phone.trim()) {
      setError("Please add your name and phone number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name.trim(),
          phone: phone.trim(),
          branch,
          items: selected,
          total,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong.");
      setDone(data?.order?.id || "confirmed");
      setQty({});
      setName("");
      setPhone("");
      setNotes("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to place order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-line bg-surface p-10 text-center shadow-sm">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-basil/10 text-3xl">
          ✅
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold">
          Order received!
        </h2>
        <p className="mt-2 text-muted">
          Your order <span className="font-semibold text-ink">#{done.slice(-6).toUpperCase()}</span>{" "}
          is in. We&apos;ll call you shortly to confirm.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/menu" className="btn btn-ghost">
            Back to menu
          </Link>
          <button onClick={() => setDone(null)} className="btn btn-primary">
            Place another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
      {/* Items */}
      <div className="space-y-8">
        {groups.map((g) => (
          <section key={g.id}>
            <h2 className="font-display text-lg font-bold">{g.label}</h2>
            <div className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
              {g.items.map((item) => {
                const q = qty[item.id] ?? 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4"
                  >
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{item.name}</p>
                      <p className="truncate text-sm text-muted">
                        {item.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-brand">
                        {BRAND.currency}
                        {item.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQ(item.id, q - 1)}
                        className="grid h-8 w-8 place-items-center rounded-full border border-line text-lg disabled:opacity-40"
                        disabled={q === 0}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-semibold tabular-nums">
                        {q}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQ(item.id, q + 1)}
                        className="grid h-8 w-8 place-items-center rounded-full bg-brand text-lg text-white"
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
          <h3 className="font-display text-base font-bold">Your order</h3>

          <label className="label mt-4">Pickup / delivery branch</label>
          <select
            className="input"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.city}
              </option>
            ))}
          </select>

          <label className="label mt-4">Your name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kwame"
          />

          <label className="label mt-4">Phone / WhatsApp</label>
          <input
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+233 ..."
          />

          <label className="label mt-4">Notes (optional)</label>
          <textarea
            className="input min-h-[64px] resize-none"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Extra chili, no onions..."
          />

          <div className="mt-4 max-h-44 space-y-2 overflow-y-auto pr-1">
            {selected.length === 0 ? (
              <p className="text-sm text-muted">No items yet.</p>
            ) : (
              selected.map((i) => (
                <div
                  key={i.id}
                  className="flex justify-between text-sm"
                >
                  <span className="text-muted">
                    {i.qty}× {i.name}
                  </span>
                  <span className="font-medium">
                    {BRAND.currency}
                    {i.price * i.qty}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <span className="font-display font-bold">Total</span>
            <span className="font-display text-xl font-extrabold text-brand">
              {BRAND.currency}
              {total}
            </span>
          </div>

          {error && (
            <p className="mt-3 rounded-lg bg-brand-soft px-3 py-2 text-sm text-brand-dark">
              {error}
            </p>
          )}

          <button
            onClick={submit}
            disabled={submitting}
            className="btn btn-primary mt-4 w-full justify-center py-3 text-base"
          >
            {submitting ? (
              <>
                <Spinner size={20} className="text-white" />
                Placing order…
              </>
            ) : (
              `Place order · ${BRAND.currency}${total}`
            )}
          </button>
          <p className="mt-2 text-center text-xs text-muted">
            We&apos;ll call to confirm payment &amp; timing.
          </p>
        </div>
      </aside>
    </div>
  );
}
