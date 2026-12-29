import type { Metadata } from "next";
import { LoginView } from "@/features/auth/components/LoginView";

export const metadata: Metadata = { title: "Sign in · UV Connect" };

type Search = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function LoginPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const error = first(sp.error);

  return (
    <LoginView
      step={first(sp.step) === "choose" ? "choose" : undefined}
      error={error === "domain" || error === "unknown" ? error : undefined}
      email={first(sp.email)?.slice(0, 120)}
      notice={first(sp.notice) === "cancelled" ? "cancelled" : undefined}
    />
  );
}
