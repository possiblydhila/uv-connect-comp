import { isPersona, type Persona } from "@/lib/persona";
import { SESSION_TTL_SECONDS } from "./config";

export type Session = { email: string; persona: Persona; exp: number };

/** Dev-only fallback so `npm run dev` works with no setup. Production must set SESSION_SECRET. */
const DEV_SECRET = "uv-connect-dev-only-secret-change-me";

function secret() {
  const value = process.env.SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");
  return DEV_SECRET;
}

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array) {
  return Buffer.from(bytes).toString("base64url");
}

async function hmacKey(usage: "sign" | "verify") {
  return crypto.subtle.importKey("raw", encoder.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, [usage]);
}

/** Token = base64url(JSON payload) + "." + base64url(HMAC-SHA256 of the payload part). */
export async function signSession(data: Pick<Session, "email" | "persona">): Promise<string> {
  const session: Session = { ...data, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  const body = toBase64Url(encoder.encode(JSON.stringify(session)));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey("sign"), encoder.encode(body));
  return `${body}.${toBase64Url(new Uint8Array(sig))}`;
}

/** Returns the session when the signature is valid and unexpired, otherwise null. */
export async function verifySession(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  const [body, sig, ...rest] = token.split(".");
  if (!body || !sig || rest.length) return null;

  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await hmacKey("verify"),
      Buffer.from(sig, "base64url"),
      encoder.encode(body),
    );
    if (!valid) return null;

    const session = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Partial<Session>;
    if (typeof session.email !== "string" || !isPersona(session.persona)) return null;
    if (typeof session.exp !== "number" || session.exp < Date.now() / 1000) return null;
    return { email: session.email, persona: session.persona, exp: session.exp };
  } catch {
    return null;
  }
}
