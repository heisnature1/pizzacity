export const ADMIN_COOKIE = "pc_admin";

// A simple, server-only session token. The value never leaves the server, so a
// client cannot forge it. Upgrade to Supabase Auth later if needed.
const SESSION_TOKEN =
  process.env.ADMIN_SESSION_TOKEN || "pizzacity-admin-session-2025";

export const DEFAULT_ADMIN_PASSWORD = "pizzacity";

export function isValidSession(value?: string | null): boolean {
  return value === SESSION_TOKEN;
}

export function sessionValue(): string {
  return SESSION_TOKEN;
}

export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function checkPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
  return password === expected;
}
