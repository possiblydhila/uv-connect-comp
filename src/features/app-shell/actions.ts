"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getSession } from "@/features/auth/session-server";
import { isPersona, PERSONA_COOKIE } from "@/lib/persona";

/** Prototype-only: switches the mock session between the two designed personas. */
export async function setPersona(value: string) {
  if (!isPersona(value) || !(await getSession())) return;
  const store = await cookies();
  store.set(PERSONA_COOKIE, value, { path: "/", maxAge: 60 * 60 * 24 * 30 });
  revalidatePath("/", "layout");
}
