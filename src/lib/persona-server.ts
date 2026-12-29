import { cookies } from "next/headers";
import { getSession } from "@/features/auth/session-server";
import { DEFAULT_PERSONA, PERSONA_COOKIE, isPersona, type Persona } from "./persona";

/**
 * Persona for this request: the prototype "View as" override if set, otherwise the one the
 * signed-in account resolved to at login. Once the real backend exists, drop the override.
 */
export async function getPersona(): Promise<Persona> {
  const store = await cookies();
  const override = store.get(PERSONA_COOKIE)?.value;
  if (isPersona(override)) return override;
  return (await getSession())?.persona ?? DEFAULT_PERSONA;
}
