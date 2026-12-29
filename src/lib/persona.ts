import { cookies } from "next/headers";

export const PERSONAS = ["onboard", "existing"] as const;
export type Persona = (typeof PERSONAS)[number];

export const PERSONA_COOKIE = "uv_persona";
export const DEFAULT_PERSONA: Persona = "existing";

export const PERSONA_LABEL: Record<Persona, string> = {
  onboard: "New joiner",
  existing: "Existing employee",
};

export function isPersona(value: unknown): value is Persona {
  return typeof value === "string" && (PERSONAS as readonly string[]).includes(value);
}

/** Mock session. Replace with the real auth/session lookup when a backend exists. */
export async function getPersona(): Promise<Persona> {
  const store = await cookies();
  const value = store.get(PERSONA_COOKIE)?.value;
  return isPersona(value) ? value : DEFAULT_PERSONA;
}
