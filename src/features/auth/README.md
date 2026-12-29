# Auth (login)

Sign-in screen, mocked Google SSO, signed session cookie and sign-out. Full flow, state diagram and
the SSO migration steps: [docs/auth-flow.md](../../../docs/auth-flow.md).

## Design source

`uv-ai.pen`: `Login - Default`, `Login - Account Picker (Mock Google)`, `Login - Account Rejected`.

## What it does

- **`/login`** (outside the portal shell): one **Continue with Google** button, domain note, brand panel.
- **Mock account chooser** (`?step=choose`): three demo accounts. Cancel or the backdrop returns with a
  neutral note.
- **Rejection**: non-company account shows a red banner and **Try another Google account**.
- **Session**: signed `uv_session` cookie, `httpOnly`, 8 hours. Sets the persona for the app.
- **Route guard**: `src/proxy.ts` redirects signed-out users to `/login`. The portal layout re-checks.
- **Sign-out**: sidebar account menu (both the expanded nav and the collapsed rail).
- **"View as" pill** still works while signed in. It overrides the account's persona until sign-in/out.

## Files

| File | Role |
| --- | --- |
| `authenticate.ts` | **The seam.** `authenticate(email)` returns who the user is, or why not. Mock today. |
| `mock-google.ts` | Demo accounts for the fake chooser. Delete with SSO. |
| `config.ts` | Cookie name, TTL, allowed domain, paths |
| `session.ts` | `signSession` / `verifySession` (HMAC-SHA256, Web Crypto). Runs in proxy and server. |
| `session-server.ts` | `getSession`, `requireSession`, `startSession`, `endSession` (cookies API) |
| `actions.ts` | `signInWithAccount`, `signOut` server actions |
| `components/LoginView.tsx` | The login screen and its states |
| `components/AccountPicker.tsx` | Mock Google account chooser |
| `components/GoogleMark.tsx` | Google "G" |
| `../app-shell/components/AccountMenu.tsx` | Sidebar account menu with Sign out |
| `src/proxy.ts`, `src/app/login/page.tsx` | Route guard, route |

## Try it

```bash
npm run dev      # http://localhost:3000 redirects to /login
```

| Account | Result |
| --- | --- |
| `rina.nugraha@ultraloyalty.id` | Existing employee Home |
| `rina.new@ultraloyalty.id` | New joiner Home |
| `dina.p@gmail.com` | Rejected: wrong domain |

Production needs `SESSION_SECRET` (see `.env.example`).

## Deviations from the design

- The login page is a server-rendered page driven by URL state rather than a client-side modal, so
  the picker is reachable at `/login?step=choose`.
- The login screen is responsive by default: the green brand panel hides below `lg`. Mobile isn't
  designed yet.
- Rejection copy differs slightly between "wrong domain" and "not an employee" (the design shows only
  the first).

## Known limits

- Mock only: no real Google verification. Anyone can pick a demo account.
- Display name and avatar are still the mock `currentUser` (Rina) for every account.
- Sessions can't be revoked before they expire. No refresh.
- The chooser doesn't trap focus or close on Escape.

## Status / Next

- [x] Login screen, mock chooser, rejection and cancel states
- [x] Signed session, proxy guard, layout re-check, sign-out
- [ ] Real Google Workspace SSO (see the migration steps in the flow doc)
- [ ] "Session expired" message and return-to-page after sign-in
- [ ] Derive the display user from the session instead of the mock constant
- [ ] Tests: Playwright for sign-in, rejection, cancel, sign-out; Vitest for `verifySession`
