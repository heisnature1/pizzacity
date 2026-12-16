"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "📊", exact: true },
  { href: "/admin/menu", label: "Menu", icon: "🍕" },
  { href: "/admin/orders", label: "Orders", icon: "🧾" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const isActive = (h: string, exact?: boolean) =>
    exact ? pathname === h : pathname.startsWith(h);

  return (
    <div className="min-h-screen lg:flex">
      {/* Sidebar (desktop) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-surface lg:flex">
        <div className="border-b border-line p-5">
          <Logo />
          <span className="chip mt-3 bg-brand-soft text-brand-dark">
            Admin
          </span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                isActive(n.href, n.exact)
                  ? "bg-ink text-white"
                  : "text-ink/80 hover:bg-surface-2"
              }`}
            >
              <span className="text-base">{n.icon}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 border-t border-line p-3">
          <Link href="/" className="btn btn-ghost w-full" target="_blank">
            View site ↗
          </Link>
          <button onClick={logout} className="btn btn-ghost w-full text-brand">
            Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (mobile) */}
        <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden">
          <Logo />
          <button onClick={logout} className="text-sm font-semibold text-brand">
            Log out
          </button>
        </header>
        {/* Mobile nav */}
        <nav className="flex gap-1 overflow-x-auto border-b border-line bg-surface px-3 py-2 lg:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold ${
                isActive(n.href, n.exact)
                  ? "bg-ink text-white"
                  : "bg-surface-2 text-ink/80"
              }`}
            >
              {n.icon} {n.label}
            </Link>
          ))}
        </nav>

        <main className="flex-1 bg-surface-2 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
