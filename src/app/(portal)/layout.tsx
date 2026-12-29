import { AppShell } from "@/features/app-shell/components/AppShell";
import { requireSession } from "@/features/auth/session-server";
import { getPersona } from "@/lib/persona-server";

export default async function PortalLayout({ children }: LayoutProps<"/">) {
  const session = await requireSession();
  const persona = await getPersona();
  return (
    <AppShell persona={persona} email={session.email}>
      {children}
    </AppShell>
  );
}
