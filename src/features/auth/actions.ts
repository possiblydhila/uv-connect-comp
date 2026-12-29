"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PERSONA_COOKIE } from "@/lib/persona";
import { authenticate } from "./authenticate";
import { HOME_PATH, LOGIN_PATH } from "./config";
import { endSession, startSession } from "./session-server";

/** Submitted by the (mock) Google account chooser. Never trust the posted email: re-check it. */
export async function signInWithAccount(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const result = await authenticate(email);

  if (!result.ok) {
    const params = new URLSearchParams({ error: result.reason, email: email.slice(0, 120) });
    redirect(`${LOGIN_PATH}?${params}`);
  }

  await startSession({ email: result.email, persona: result.persona });
  // A new sign-in starts from the account's own persona, not a leftover "View as" override.
  (await cookies()).delete(PERSONA_COOKIE);
  redirect(HOME_PATH);
}

export async function signOut() {
  await endSession();
  (await cookies()).delete(PERSONA_COOKIE);
  redirect(LOGIN_PATH);
}
