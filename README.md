# UV Connect

Ultra Voucher's internal portal. This repo is the **front-end working prototype** built from the
`uv-ai.pen` design (frames `FIX HOMEPAGE *` and `FIX ASSISTANT PAGE *`). There is no backend yet:
all data is mocked behind small seams so a real API can replace it later.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also typechecks)
npm run lint
```

You land on `/login` first. Pick a demo account in the mock Google chooser (details in
[docs/auth-flow.md](docs/auth-flow.md)):

| Account | Result |
| --- | --- |
| `rina.nugraha@ultraloyalty.id` | Existing employee |
| `rina.new@ultraloyalty.id` | New joiner |
| `dina.p@gmail.com` | Rejected (wrong domain) |

Once signed in, the **"View as"** pill at the bottom-right still flips between the two designed
personas. Sign out from the account menu at the bottom of the sidebar. Production builds need
`SESSION_SECRET` (see `.env.example`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react ·
Plus Jakarta Sans (`next/font`). Details and reasoning: [docs/architecture.md](docs/architecture.md).

## Design

[DESIGN.md](DESIGN.md) is the design foundation (colour, type, shape, spacing, components), mirrored
from the `UV Foundations` frame in `uv-ai.pen`. Read it before adding UI.

## Features (one doc per feature, kept next to its code)

| Feature | Code | Doc |
| --- | --- | --- |
| Auth (login, session, sign-out) | `src/features/auth` | [README](src/features/auth/README.md) |
| App shell (nav, top bar, persona switch) | `src/features/app-shell` | [README](src/features/app-shell/README.md) |
| Home | `src/features/home` | [README](src/features/home/README.md) |
| UV Assistant | `src/features/assistant` | [README](src/features/assistant/README.md) |

When you iterate on a feature, update its README's **Status / Next** section in the same change.
The cross-feature backlog is in [docs/roadmap.md](docs/roadmap.md).

Login flow, states and the Google SSO migration plan: [docs/auth-flow.md](docs/auth-flow.md).

Demoing to stakeholders? Follow the run-sheet in [docs/assistant-demo-flow.md](docs/assistant-demo-flow.md).
