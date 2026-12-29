import { cookies } from "next/headers";
import { DEFAULT_PERSONA, PERSONA_COOKIE, isPersona, type Persona } from "./persona";

/** Mock session. Replace with the real auth/session lookup when a backend exists. */
export async function getPersona(): Promise<Persona> {
  const store = await cookies();
  const value = store.get(PERSONA_COOKIE)?.value;
  return isPersona(value) ? value : DEFAULT_PERSONA;
}
