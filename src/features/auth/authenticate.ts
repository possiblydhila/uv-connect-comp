import type { Persona } from "@/lib/persona";
import { ALLOWED_DOMAIN } from "./config";
import { MOCK_ACCOUNTS } from "./mock-google";

export type AuthFailure = "domain" | "unknown";

export type AuthResult =
  | { ok: true; email: string; persona: Persona }
  | { ok: false; reason: AuthFailure };

/**
 * THE auth seam. Takes the email Google returned and decides who the user is.
 * Mock today (looks the email up in MOCK_ACCOUNTS). With real Google SSO, call this from the
 * OAuth callback with the verified id-token email and resolve the persona from the HR API.
 */
export async function authenticate(rawEmail: string): Promise<AuthResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) return { ok: false, reason: "domain" };

  const account = MOCK_ACCOUNTS.find((a) => a.email === email);
  if (!account?.persona) return { ok: false, reason: "unknown" };

  return { ok: true, email, persona: account.persona };
}
