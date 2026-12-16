"use client";

import { useState } from "react";
import type { Category, MenuItem } from "@/lib/types";
import { CATEGORIES, CATEGORY_IMAGE, BRAND } from "@/lib/config";

const EMPTY = {
  name: "",
  category: "pizza" as Category,
  price: 0,
  description: "",
  tags: "",
  image: "",
  available: true,
  featured: false,
};

export function MenuManager({ initial }: { initial: MenuItem[] }) {
  const [items, setItems] = useState<MenuItem[]>(initial);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openAdd() {
    setEditing(null);
    setForm({ ...EMPTY });
    setError(null);
    setOpen(true);
  }

  function openEdit(item: MenuItem) {
    setEditing(item);
    setForm({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      tags: item.tags.join(", "),
      image: item.image,
      available: item.available,
      featured: item.featured,
    });
    setError(null);
    setOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const tags = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const payload = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      description: form.description.trim(),
      tags,
      image: form.image.trim() || CATEGORY_IMAGE[form.category],
      available: form.available,
      featured: form.featured,
    };
    try {
      const res = editing
        ? await fetch(`/api/menu/${editing.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/menu", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Save failed");
      setItems((prev) =>
        editing
          ? prev.map((i) => (i.id === editing.id ? data.item : i))
          : [data.item, ...prev]
      );
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: MenuItem) {
    if (!confirm(`Delete "${item.name}"?`)) return;
    const res = await fetch(`/api/menu/${item.id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((i) => i.id !== item.id));
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
            Menu
          </h1>
          <p className="mt-1 text-sm text-muted">
            {items.length} items · {items.filter((i) => i.available).length}{" "}
            available
          </p>
        </div>
        <button onClick={openAdd} className="btn btn-primary">
          + Add item
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Item</th>
              <th className="hidden px-4 py-3 font-medium sm:table-cell">
                Category
              </th>
              <th className="px-4 py-3 text-right font-medium">Price</th>
              <th className="hidden px-4 py-3 font-medium md:table-cell">
                Status
              </th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-surface-2/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{item.name}</p>
                      <p className="truncate text-xs text-muted">
                        {item.tags.join(" · ") || "—"}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 capitalize text-muted sm:table-cell">
                  {item.category}
                </td>
                <td className="px-4 py-3 text-right font-display font-bold">
                  {BRAND.currency}
                  {item.price}
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  <span
                    className={`chip ${
                      item.available
                        ? "bg-basil/15 text-basil"
                        : "bg-black/5 text-muted"
                    }`}
                  >
                    {item.available ? "Available" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => openEdit(item)}
                    className="text-sm font-semibold text-brand hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => remove(item)}
                    className="ml-3 text-sm font-semibold text-muted hover:text-brand-dark"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted">
                  No menu items yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <form
            onSubmit={save}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-xl"
          >
            <h2 className="font-display text-xl font-extrabold">
              {editing ? "Edit item" : "Add menu item"}
            </h2>

            <label className="label mt-4">Name</label>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="label">Category</label>
                <select
                  className="input"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as Category })
                  }
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Price ({BRAND.currency})</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  className="input"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: Number(e.target.value) })
                  }
                  required
                />
              </div>
            </div>

            <label className="label mt-4">Description</label>
            <textarea
              className="input min-h-[70px] resize-none"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <label className="label mt-4">Tags (comma separated)</label>
            <input
              className="input"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="Spicy, Bestseller"
            />

            <label className="label mt-4">Image URL</label>
            <input
              className="input"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="Leave blank to use category image"
            />

            <div className="mt-4 flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={(e) =>
                    setForm({ ...form, available: e.target.checked })
                  }
                />
                Available
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Feature on home
              </label>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-brand-soft px-3 py-2 text-sm text-brand-dark">
                {error}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary"
              >
                {saving ? "Saving…" : "Save item"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
