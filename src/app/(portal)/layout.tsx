import { AppShell } from "@/features/app-shell/components/AppShell";
import { getPersona } from "@/lib/persona-server";

export default async function PortalLayout({ children }: LayoutProps<"/">) {
  const persona = await getPersona();
  return <AppShell persona={persona}>{children}</AppShell>;
}
