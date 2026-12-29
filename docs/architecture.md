# Architecture

## Folder layout

```
src/
  app/                      Routing only. Thin pages that render a feature view.
    (portal)/layout.tsx     Wraps every page in the app shell (reads the mock session)
    (portal)/page.tsx       Home
    (portal)/assistant/     UV Assistant (?q= carries a question from the Home ask bar)
    (portal)/[...slug]/     "Coming soon" for every nav item with no design yet
    globals.css             Design tokens (@theme) ported from the .pen variables
  components/ui/            Shared primitives: Card, Button, Avatar, Tag, tone map
  features/<name>/          One folder per feature: components, data, types, README.md
  lib/                      cn(), persona (client-safe), persona-server (cookie), current-user
public/images/              Illustrations exported from the design
```

Rules of thumb:

- A feature never imports from another feature's `components/`, except `app-shell` pieces
  (`TopBar`, `NotificationButton`) that are meant to be shared.
- Anything used by two features moves to `components/ui` or `lib`.
- Pages stay thin; features own their data fixtures.

## Design tokens

`src/app/globals.css` mirrors the 70 variables in `uv-ai.pen` (`$uv-green-500` is `bg-uv-green-500`,
`$uv-ink` is `text-uv-ink`, and so on). Colors that appear in frames but are not declared as
variables (sand panel, hero green, clock-out red) were added with `uv-` names and are listed at the
bottom of the `@theme` block. If the design file gains those as variables, rename to match.

## Mock session ("persona")

The design has two states of the same user, Rina: **onboard** (new joiner) and **existing**.
`uv_persona` cookie → `getPersona()` (server) → passed to views as a prop. The switch lives in
`PrototypeToolbar` and goes through a server action. Replace `getPersona()` with the real session
lookup, and delete `PrototypeToolbar`, when auth arrives.

## Mock data seams

| Seam | Today | Replace with |
| --- | --- | --- |
| `features/assistant/api.ts` `askAssistant()` | Keyword matcher + 700ms delay | `POST /api/assistant` (streaming later) |
| `features/home/data.ts` | Static fixtures per persona | Server fetches in `HomeView` (server component) |
| `features/app-shell/nav.config.ts` | Static registry | Permissions-filtered list from the API |

## Decisions

- **`cacheComponents` is off.** The scaffold enables it, but reading the persona cookie in the
  layout would then require Suspense around the whole shell. Revisit once real auth/data exist.
- **No data library yet.** TanStack Query is the plan once there are real endpoints; adding it now
  would only wrap fixtures.
- **Responsive:** designed at 1440px. Below `lg` the right rail stacks, below `xl` the assistant
  context panel hides, below `lg` the chat history hides. Mobile layouts are not designed yet.
- **Stub routes:** nav destinations without a design render a "Coming soon" page rather than 404.
