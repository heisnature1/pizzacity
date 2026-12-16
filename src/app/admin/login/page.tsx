import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "Admin login" };
export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <LoginForm next={next || "/admin"} />;
}
