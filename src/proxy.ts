import { NextResponse, type NextRequest } from "next/server";
import { HOME_PATH, LOGIN_PATH, SESSION_COOKIE } from "@/features/auth/config";
import { verifySession } from "@/features/auth/session";

/** Optimistic gate: signed-out users go to /login, signed-in users skip it. Pages re-check. */
export async function proxy(request: NextRequest) {
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  const onLogin = request.nextUrl.pathname === LOGIN_PATH;

  if (!session && !onLogin) {
    const response = NextResponse.redirect(new URL(LOGIN_PATH, request.url));
    // Drop a tampered/expired cookie so it is not re-sent on every request.
    if (request.cookies.has(SESSION_COOKIE)) response.cookies.delete(SESSION_COOKIE);
    return response;
  }
  if (session && onLogin) return NextResponse.redirect(new URL(HOME_PATH, request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
