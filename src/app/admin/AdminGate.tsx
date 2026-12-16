import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidSession } from "@/lib/session";
import { AdminShell } from "@/components/admin/AdminShell";

export async function AdminGate({ children }: { children: React.ReactNode }) {
  const cookie = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!isValidSession(cookie)) return <>{children}</>;
  return <AdminShell>{children}</AdminShell>;
}
