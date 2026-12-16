"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Spinner } from "@/components/ui/Spinner";

export function LoginForm({ next }: { next: string }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Login failed");
      router.push(next);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-surface-2 px-4">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-surface p-8 shadow-sm">
        <Logo />
        <h1 className="mt-5 font-display text-2xl font-extrabold">
          Admin sign in
        </h1>
        <p className="mt-1 text-sm text-muted">
          Enter the admin password to manage Pizza City.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoFocus
            />
          </div>
          {error && (
            <p className="rounded-lg bg-brand-soft px-3 py-2 text-sm text-brand-dark">
              {error}
            </p>
          )}
          <button
            className="btn btn-primary flex w-full justify-center py-3"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size={20} className="text-white" />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-muted">
          Default password: <code className="font-semibold">pizzacity</code>{" "}
          (set <code>ADMIN_PASSWORD</code> to change)
        </p>
      </div>
    </div>
  );
}
