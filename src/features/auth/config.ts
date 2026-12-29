export const SESSION_COOKIE = "uv_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;

/** Only Google accounts on this domain may sign in. Override with AUTH_ALLOWED_DOMAIN. */
export const ALLOWED_DOMAIN = (process.env.AUTH_ALLOWED_DOMAIN ?? "ultraloyalty.id").toLowerCase();

export const LOGIN_PATH = "/login";
export const HOME_PATH = "/";
