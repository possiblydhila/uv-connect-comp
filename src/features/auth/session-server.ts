import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LOGIN_PATH, SESSION_COOKIE, SESSION_TTL_SECONDS } from "./config";
import { signSession, verifySession, type Session } from "./session";

/** The verified session for this request, or null. Deduped per render. */
export const getSession = cache(async (): Promise<Session | null> => {
  const store = await cookies();
  return verifySession(store.get(SESSION_COOKIE)?.value);
});

/** For pages/layouts: the proxy already redirects, this is the second line of defence. */
export async function requireSession(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect(LOGIN_PATH);
  return session;
}

export async function startSession(data: Pick<Session, "email" | "persona">) {
  const store = await cookies();
  store.set(SESSION_COOKIE, await signSession(data), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
