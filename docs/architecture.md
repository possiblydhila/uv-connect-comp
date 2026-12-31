# Architecture

## Folder layout

```
src/
  app/                      Routing only. Thin pages that render a feature view.
    login/page.tsx          Sign-in screen (outside the shell)
    (portal)/layout.tsx     Requires a session, wraps every page in the app shell
    (portal)/page.tsx       Home
    (portal)/assistant/     UV Assistant (?q= carries a question from the Home ask bar)
    (portal)/[...slug]/     "Coming soon" for every nav item with no design yet
    globals.css             Design tokens (@theme) ported from the .pen variables
  components/ui/            Shared primitives: Card, Button, Avatar, Tag, tone map
  features/<name>/          One folder per feature: components, data, types, README.md
  lib/                      cn(), persona (client-safe), persona-server (session + override), current-user
  proxy.ts                  Route guard: signed-out users go to /login
public/images/              Illustrations exported from the design
```

Rules of thumb:

- A feature never imports from another feature's `components/`, except `app-shell` pieces
  (`TopBar`, `NotificationButton`) that are meant to be shared.
- Anything used by two features moves to `components/ui` or `lib`.
- Pages stay thin; features own their data fixtures.

## Design tokens

The spec lives in [DESIGN.md](../DESIGN.md). This section covers how it is wired.

`src/app/globals.css` mirrors the 70 variables in `uv-ai.pen` (`$uv-green-500` is `bg-uv-green-500`,
`$uv-ink` is `text-uv-ink`, and so on). Colors that appear in frames but are not declared as
variables (sand panel, hero green, clock-out red) were added with `uv-` names and are listed at the
bottom of the `@theme` block. If the design file gains those as variables, rename to match.

## Session and persona

The design has two states of the same user, Rina: **onboard** (new joiner) and **existing**.
Sign-in (mocked Google SSO, see [auth-flow.md](auth-flow.md)) sets a signed `uv_session` cookie that
carries the persona. `getPersona()` (server) returns it, unless the prototype `uv_persona` "View as"
override is set, and passes it to views as a prop. `src/proxy.ts` and the portal layout enforce the
session. When real SSO arrives, swap the body of `authenticate()`, and delete `PrototypeToolbar` and the
override.

## Mock data seams

| Seam | Today | Replace with |
| --- | --- | --- |
| `features/assistant/api.ts` `askAssistant()` | Keyword matcher + 700ms delay | `POST /api/assistant` (streaming later) |
| `features/home/data.ts` | Static fixtures per persona | Server fetches in `HomeView` (server component) |
| `features/app-shell/nav.config.ts` | Static registry | Permissions-filtered list from the API |
| `features/auth/authenticate.ts` `authenticate()` | Looks up `MOCK_ACCOUNTS` | Verified Google email + HR/people API lookup |

## Decisions

- **`cacheComponents` is off.** The scaffold enables it, but reading the persona cookie in the
  layout would then require Suspense around the whole shell. Revisit once real auth/data exist.
- **No data library yet.** TanStack Query is the plan once there are real endpoints; adding it now
  would only wrap fixtures.
- **Responsive:** designed at 1440px. Below `lg` the right rail stacks, below `xl` the assistant
  context panel hides, below `lg` the chat history hides. Mobile layouts are not designed yet.
- **Stub routes:** nav destinations without a design render a "Coming soon" page rather than 404.
