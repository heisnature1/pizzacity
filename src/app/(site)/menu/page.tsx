import Link from "next/link";
import { getMenuItems } from "@/lib/data";
import { CATEGORIES } from "@/lib/config";
import type { Category } from "@/lib/types";
import { MenuCard } from "@/components/MenuCard";

export const metadata = { title: "Menu" };
export const instant = false;

const VALID: Category[] = CATEGORIES.map((c) => c.id);

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const active: Category | "all" =
    cat && VALID.includes(cat as Category) ? (cat as Category) : "all";

  const items = await getMenuItems({ availableOnly: false });
  const visible = active === "all" ? items : items.filter((i) => i.category === active);

  const tabs = [{ id: "all", label: "All" }, ...CATEGORIES];

  return (
    <div className="container-px pt-10">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
          Our menu
        </h1>
        <p className="mt-2 text-muted">
          Pizza, shawarma, burgers, wings, noodles &amp; milkshakes — made fresh
          across Winneba, Cape Coast &amp; Accra.
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const isActive = t.id === active;
          return (
            <Link
              key={t.id}
              href={t.id === "all" ? "/menu" : `/menu?cat=${t.id}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-ink text-white"
                  : "border border-line bg-surface text-ink/80 hover:bg-surface-2"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-muted">No items in this category yet.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}

      <div className="my-16 flex justify-center">
        <Link href="/order" className="btn btn-primary px-6 py-3 text-base">
          Order these now
        </Link>
      </div>
    </div>
  );
}
