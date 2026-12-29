# Login and session flow

How sign-in works in UV Connect today (mocked Google SSO), what protects each route, and the exact
steps to replace the mock with real Google Workspace SSO. Feature code and status live in
[src/features/auth/README.md](../src/features/auth/README.md).

**Design source:** `uv-ai.pen` frames `Login - Default`, `Login - Account Picker (Mock Google)` and
`Login - Account Rejected`.

## Decisions

| Topic | Decision |
| --- | --- |
| Method | "Continue with Google" only. No passwords, no reset or forgot-password flows. |
| Who may sign in | Google accounts on `@ultraloyalty.id` (`AUTH_ALLOWED_DOMAIN` overrides it). |
| Backend | None yet. The credential check is one mocked function, `authenticate()`. |
| Identity to persona | The account decides new joiner vs existing employee. The "View as" pill only overrides it for demos. |
| Session | Signed (HMAC-SHA256) `httpOnly` cookie, 8 hours, no refresh. |
| After sign-in | Always Home (`/`). Deep-link return and "session expired" messaging are out of scope for now. |
| Sign-out | Sidebar account menu, clears the session and the persona override. |

## The flow

```mermaid
flowchart TD
  A[Visit any page] --> B{Valid session cookie?}
  B -- no --> L[/login/]
  B -- yes, on /login --> H[/ Home/]
  B -- yes --> P[Requested page]

  L --> C[Click Continue with Google]
  C --> D[/login?step=choose<br/>mock account chooser/]
  D -- Cancel or click backdrop --> N[/login?notice=cancelled<br/>neutral note/]
  N --> C
  D -- pick account --> S[signInWithAccount]
  S --> V{authenticate email}
  V -- not @ultraloyalty.id --> E1[/login?error=domain/]
  V -- right domain, not an employee --> E2[/login?error=unknown/]
  E1 --> C
  E2 --> C
  V -- ok --> K[Set signed session cookie<br/>clear View-as override]
  K --> H

  P --> M[Account menu in sidebar]
  M -- Sign out --> O[signOut: clear cookies]
  O --> L
```

## Screens and states

| URL | State | What the user sees |
| --- | --- | --- |
| `/login` | Default | Welcome back, **Continue with Google**, domain note. |
| `/login?step=choose` | Picker open | Modal "Choose an account" over the login screen: Existing employee, New joiner, Not allowed (demo accounts). |
| `/login?notice=cancelled` | User closed the chooser | Grey info note, "Sign-in was cancelled". Not an error. |
| `/login?error=domain&email=...` | Wrong domain | Red banner naming the email, button becomes **Try another Google account**. |
| `/login?error=unknown&email=...` | Right domain, no employee record | Red banner pointing to IT support. |

Step and error state live in the URL, so every state is a plain server-rendered page: it works without
client JavaScript, survives a refresh and is linkable for QA. The `email` query value is only used for
display (React escapes it) and is capped at 120 characters.

## Route protection (two layers)

| Layer | File | Behavior |
| --- | --- | --- |
| Proxy (optimistic) | `src/proxy.ts` | No valid session on any route except `/login` redirects to `/login` and drops a bad cookie. A valid session on `/login` redirects to `/`. Skips `_next/static`, `_next/image`, `favicon.ico`, `/images/`. |
| Layout (authoritative) | `src/app/(portal)/layout.tsx` | `requireSession()` redirects to `/login` if the session is missing or invalid. |

Next.js 16 renamed `middleware` to `proxy`. The proxy is a fast gate, not the security boundary: any new
server action or route handler that returns data must call `getSession()`/`requireSession()` itself
(as `setPersona` does).

## Session model

- **Cookie:** `uv_session` = `base64url(payload).base64url(HMAC-SHA256(payload))`.
- **Payload:** `{ email, persona, exp }` (exp in epoch seconds, 8 hours after sign-in).
- **Flags:** `httpOnly`, `sameSite=lax`, `path=/`, `secure` in production, `maxAge` 8 hours.
- **Verification:** `verifySession()` (`session.ts`) checks the signature with `crypto.subtle.verify`
  (constant time), then the shape and `exp`. Any failure returns `null`.
- **Secret:** `SESSION_SECRET`. Production throws if it is missing. `npm run dev` falls back to a
  built-in dev secret.
- **Persona resolution** (`getPersona()`): `uv_persona` override cookie if set, otherwise the session's
  persona, otherwise `existing`. Signing in or out deletes the override.

Why not the old plain `uv_persona` cookie for identity: anyone could edit it in devtools. A signed
cookie can't be forged without the secret.

## Configuration

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `SESSION_SECRET` | Production | dev-only fallback | Signs session cookies. `openssl rand -base64 32`. |
| `AUTH_ALLOWED_DOMAIN` | No | `ultraloyalty.id` | Allowed Google Workspace domain. |

See `.env.example`.

## Demo accounts

| Email | Result |
| --- | --- |
| `rina.nugraha@ultraloyalty.id` | Signs in as **existing employee** |
| `rina.new@ultraloyalty.id` | Signs in as **new joiner** |
| `dina.p@gmail.com` | Rejected: wrong domain |

Any other `@ultraloyalty.id` address is rejected as "unknown" (no employee record).

## Swapping the mock for real Google SSO

1. Create a Google Cloud OAuth client (Web). Redirect URI: `https://<host>/api/auth/callback/google`.
   Set the Workspace domain as the consent screen's internal audience.
2. Add an auth library (Auth.js with the Google provider, or hand-rolled OIDC) and set
   `hd: ultraloyalty.id` on the authorization request.
3. In the OAuth callback, **verify the id token server-side** and require `email_verified` and
   `hd === ALLOWED_DOMAIN`. The `hd` request parameter alone is only a UI hint, never trust it.
4. Call `authenticate(email)` with the verified email. Replace its body: resolve the employee and
   persona from the HR/people API instead of `MOCK_ACCOUNTS`. Keep the `AuthResult` return shape.
5. Point **Continue with Google** at the provider's sign-in route instead of `?step=choose`, and send
   provider errors to `/login?error=domain|unknown` or `?notice=cancelled` so the existing screens
   keep working.
6. Delete: `mock-google.ts`, `components/AccountPicker.tsx`, `signInWithAccount` in `actions.ts`, the
   `uv_persona` override in `getPersona()`, and `PrototypeToolbar`. Keep `session.ts`, `proxy.ts`,
   `requireSession()` and `signOut`, or move them onto the library's session.
7. Add the deferred items below before launch.

## Out of scope today (and what they need)

- **Session expiry UX.** After 8 hours the proxy redirects to `/login` with no message. Add
  `?notice=expired` and set it from the proxy when a cookie was present but invalid.
- **Return to the requested page.** Needs a `next` param. Accept only same-origin paths starting with a
  single `/` (reject `//host` and `/\host`) to avoid an open redirect.
- **Session refresh / revocation.** A stateless cookie can't be revoked server-side before it expires.
  Move to a database or allow-list if HR needs "sign out everywhere".
- **Rate limiting and audit log** of sign-in attempts. Not needed for the mock, needed with SSO.
- **Account chooser accessibility.** Focus is not trapped in the dialog, and Escape doesn't close it
  (the backdrop and Cancel do). The real Google page replaces it.
