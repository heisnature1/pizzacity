import Link from "next/link";
import { LOCATIONS, BRAND } from "@/lib/config";

export const metadata = { title: "Locations & hours" };

function mapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Pizza City ${address}`
  )}`;
}

export default function LocationsPage() {
  return (
    <div className="container-px pt-10">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
          Locations &amp; hours
        </h1>
        <p className="mt-2 text-muted">
          Three branches across Ghana, all serving the full Pizza City menu.
          Call or WhatsApp your nearest branch to order ahead.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {LOCATIONS.map((l) => (
          <div key={l.id} className="card flex flex-col p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">{l.city}</h2>
              <span className="chip bg-brand-soft text-brand-dark">
                {l.hours}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">{l.address}</p>

            <div className="mt-5 space-y-2 text-sm">
              <a
                href={`tel:${l.phone}`}
                className="flex items-center gap-2 font-semibold text-ink hover:text-brand"
              >
                <span>📞</span> {l.phoneDisplay}
              </a>
              <a
                href={l.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-semibold text-ink hover:text-brand"
              >
                <span>💬</span> WhatsApp order
              </a>
              <a
                href={mapsUrl(l.address)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-semibold text-ink hover:text-brand"
              >
                <span>🧭</span> Get directions
              </a>
            </div>

            <div className="mt-6 flex gap-2">
              <Link href="/order" className="btn btn-primary flex-1">
                Order here
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="my-16 rounded-3xl border border-line bg-surface-2 p-8 text-center">
        <h2 className="font-display text-2xl font-extrabold">
          Catering &amp; events
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-muted">
          Feeding a crowd? Get in touch and we&apos;ll build a spread for your
          party, campus event or office lunch.
        </p>
        <a
          href={LOCATIONS[0].whatsapp}
          target="_blank"
          rel="noreferrer"
          className="btn btn-dark mt-5"
        >
          Message us on WhatsApp
        </a>
      </div>

      <p className="pb-4 text-center text-sm text-muted">
        Questions? Email{" "}
        <a href={`mailto:${BRAND.email}`} className="font-semibold text-brand">
          {BRAND.email}
        </a>
      </p>
    </div>
  );
}
