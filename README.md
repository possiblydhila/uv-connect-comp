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

Use the **"View as"** pill at the bottom-right to flip between the two designed personas
(New joiner / Existing employee). It sets a cookie that stands in for the signed-in user's state.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react ·
Plus Jakarta Sans (`next/font`). Details and reasoning: [docs/architecture.md](docs/architecture.md).

## Features (one doc per feature, kept next to its code)

| Feature | Code | Doc |
| --- | --- | --- |
| App shell (nav, top bar, persona switch) | `src/features/app-shell` | [README](src/features/app-shell/README.md) |
| Home | `src/features/home` | [README](src/features/home/README.md) |
| UV Assistant | `src/features/assistant` | [README](src/features/assistant/README.md) |

When you iterate on a feature, update its README's **Status / Next** section in the same change.
The cross-feature backlog is in [docs/roadmap.md](docs/roadmap.md).

Demoing to stakeholders? Follow the run-sheet in [docs/assistant-demo-flow.md](docs/assistant-demo-flow.md).
