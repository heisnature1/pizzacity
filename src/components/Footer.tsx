import Link from "next/link";
import { LOCATIONS, SOCIALS, BRAND } from "@/lib/config";
import { PizzaMark } from "./Logo";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-surface-2">
      <div className="container-px grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft">
              <PizzaMark size={22} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              Pizza<span className="text-brand">City</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted">{BRAND.tagline} 💛</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{BRAND.description}</p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/menu" className="text-muted hover:text-ink">
                Menu
              </Link>
            </li>
            <li>
              <Link href="/locations" className="text-muted hover:text-ink">
                Locations &amp; hours
              </Link>
            </li>
            <li>
              <Link href="/order" className="text-muted hover:text-ink">
                Order online
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-muted hover:text-ink">
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Locations
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {LOCATIONS.map((l) => (
              <li key={l.id}>
                <p className="font-semibold text-ink">{l.city}</p>
                <a
                  href={`tel:${l.phone}`}
                  className="text-muted hover:text-brand"
                >
                  {l.phoneDisplay}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Follow us
          </h4>
          <div className="mt-4 flex gap-2">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost px-3 py-2"
            >
              Instagram
            </a>
            <a
              href={SOCIALS.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost px-3 py-2"
            >
              Facebook
            </a>
            <a
              href={SOCIALS.tiktok}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost px-3 py-2"
            >
              TikTok
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            Open 24 hours at our Winneba branch.
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted sm:flex-row">
          <p>
            © <CurrentYear /> {BRAND.name} Ghana. All rights reserved.
          </p>
          <p>Bringing people together, one bite at a time 💛</p>
        </div>
      </div>
    </footer>
  );
}
