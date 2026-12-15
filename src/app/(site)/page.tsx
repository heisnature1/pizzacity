import Link from "next/link";
import { getMenuItems } from "@/lib/data";
import { CATEGORIES, LOCATIONS, PROMO, BRAND } from "@/lib/config";
import { MenuCard } from "@/components/MenuCard";

const FEATURES = [
  {
    title: "Wood-fired & fresh",
    body: "Hand-stretched dough, daily toppings and sauces made in-house.",
    icon: "🔥",
  },
  {
    title: "Three cities, one taste",
    body: "Serving Winneba, Cape Coast and Accra — same quality everywhere.",
    icon: "📍",
  },
  {
    title: "Fast, friendly service",
    body: "Order ahead for pickup or delivery and we'll have it ready fast.",
    icon: "⚡",
  },
  {
    title: "Open 24/7 in Winneba",
    body: "Late-night cravings? Our Winneba kitchen never sleeps.",
    icon: "🌙",
  },
];

export default async function HomePage() {
  const featured = (await getMenuItems({ availableOnly: true })).filter(
    (i) => i.featured
  );
  const showFeatured = featured.length ? featured : await getMenuItems();

  return (
    <div>
      {/* Hero */}
      <section className="container-px pt-8 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="chip bg-brand-soft text-brand-dark">
              🍕 Now serving Winneba · Cape Coast · Accra
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Ghana&apos;s favourite
              <span className="text-brand"> pizza</span> &amp; more.
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted">
              Wood-fired pizza, shawarma, burgers, wings and thick milkshakes —
              bringing people together, one bite at a time. 💛
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/order" className="btn btn-primary px-6 py-3 text-base">
                Order now
              </Link>
              <Link href="/menu" className="btn btn-ghost px-6 py-3 text-base">
                View menu
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              <div>
                <p className="font-display text-2xl font-extrabold">3</p>
                <p className="text-muted">Branches</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold">24/7</p>
                <p className="text-muted">Winneba kitchen</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold">6+</p>
                <p className="text-muted">Menus</p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="overflow-hidden rounded-3xl border border-line shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero.jpg"
                alt="A freshly baked Pizza City pizza"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-line bg-surface p-4 shadow-lg sm:block">
              <p className="text-xs font-medium text-muted">Order in</p>
              <p className="font-display text-xl font-extrabold">3 taps ⚡</p>
            </div>
            <div className="absolute -right-3 top-6 hidden rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg sm:block">
              <p className="font-display text-lg font-extrabold text-brand">
                5-Year Promo
              </p>
              <p className="text-xs text-muted">Love in the Box 💛</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-px mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              What are you craving?
            </h2>
            <p className="mt-1 text-muted">Pick a category and dig in.</p>
          </div>
          <Link
            href="/menu"
            className="hidden text-sm font-semibold text-brand hover:underline sm:block"
          >
            See full menu →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/menu?cat=${c.id}`}
              className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-square overflow-hidden bg-surface-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3 text-center">
                <p className="font-display text-sm font-bold">{c.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-px mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Fan favourites
            </h2>
            <p className="mt-1 text-muted">The dishes our regulars can&apos;t stop ordering.</p>
          </div>
          <Link
            href="/order"
            className="hidden btn btn-primary sm:inline-flex"
          >
            Order these
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {showFeatured.slice(0, 8).map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="container-px mt-20">
        <div className="rounded-3xl border border-line bg-surface-2 p-8 sm:p-10">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            Why Pizza City?
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl bg-surface p-5">
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-3 font-display text-base font-bold">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo */}
      <section className="container-px mt-20">
        <div className="overflow-hidden rounded-3xl bg-brand px-8 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <span className="chip bg-white/20 text-white">
                {PROMO.subtitle}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                {PROMO.title}
              </h2>
              <p className="mt-3 max-w-xl text-white/90">{PROMO.body}</p>
            </div>
            <Link
              href="/order"
              className="btn bg-white px-6 py-3 text-base font-bold text-brand"
            >
              Grab the deal
            </Link>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="container-px mt-20">
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
          Find us
        </h2>
        <p className="mt-1 text-muted">Three spots across Ghana, always close by.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {LOCATIONS.map((l) => (
            <div key={l.id} className="card p-5">
              <h3 className="font-display text-lg font-bold">{l.city}</h3>
              <p className="mt-1 text-sm text-muted">{l.address}</p>
              <a
                href={`tel:${l.phone}`}
                className="mt-3 inline-block font-semibold text-brand hover:underline"
              >
                {l.phoneDisplay}
              </a>
              <p className="mt-1 text-sm text-muted">{l.hours}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/locations" className="btn btn-ghost">
            Hours &amp; directions
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px my-20">
        <div className="rounded-3xl border border-line bg-surface p-10 text-center shadow-sm">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            Hungry yet?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-muted">
            Order ahead for pickup or delivery and we&apos;ll have it hot and ready.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/order" className="btn btn-primary px-6 py-3 text-base">
              Start your order
            </Link>
            <a
              href={LOCATIONS[0].whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost px-6 py-3 text-base"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
