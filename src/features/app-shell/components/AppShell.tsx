"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Persona } from "@/lib/persona";
import { Sidebar } from "./Sidebar";
import { PrototypeToolbar } from "./PrototypeToolbar";

/**
 * Design rule: the expanded sidebar only appears on the new joiner's Home. Every other
 * persona/page uses the collapsed rail. The user's manual toggle always wins afterwards.
 */
function defaultCollapsed(persona: Persona, pathname: string) {
  return !(persona === "onboard" && pathname === "/");
}

export function AppShell({
  persona,
  email,
  children,
}: {
  persona: Persona;
  email: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [override, setOverride] = useState<boolean | null>(null);
  const collapsed = override ?? defaultCollapsed(persona, pathname);

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} onToggle={() => setOverride(!collapsed)} email={email} />
      <main className="min-w-0 flex-1">{children}</main>
      <PrototypeToolbar persona={persona} />
    </div>
  );
}
