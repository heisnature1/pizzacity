import Link from "next/link";
import type { MenuItem } from "@/lib/types";
import { BRAND } from "@/lib/config";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="card group overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {item.featured && (
          <span className="absolute left-3 top-3 chip bg-brand text-white">
            Popular
          </span>
        )}
        {!item.available && (
          <div className="absolute inset-0 grid place-items-center bg-black/55 text-sm font-semibold text-white">
            Sold out
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-bold leading-tight">
            {item.name}
          </h3>
          <span className="whitespace-nowrap font-display text-base font-extrabold text-brand">
            {BRAND.currency}
            {item.price}
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-muted">
          {item.description}
        </p>
        {item.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
