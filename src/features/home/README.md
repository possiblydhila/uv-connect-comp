# Home

The landing page of the portal. One route (`/`), two layouts chosen by persona.

## Design source

`uv-ai.pen`: `FIX HOMEPAGE ONBOARD` (new joiner) and `FIX HOMEPAGE EXISTING` (existing employee).

## What it does

Shared by both personas: greeting hero with an ask bar, the "What's happening" feed, a right rail.

| | New joiner | Existing employee |
| --- | --- | --- |
| Hero | "Welcome aboard, Rina!" | "Good morning, Rina" |
| Middle band | `JourneyCard`: next step, remaining steps | `TodayStrip`: today's 4 agenda cards |
| Right rail | `OnboardRail`: buddy, Company 101, this week | `ExistingRail`: company schedule, tasks, celebrations |
| Nav | Expanded | Collapsed rail |

Working interactions (all local state, reset on reload):

- Ask bar and suggestion chips hand the question to `/assistant?q=...`, which answers it.
- Feed scope toggle (For you / Announcements); composer adds a post to the top of the feed.
- Like and Cheer toggle on each post; "I'm in" RSVP toggles.
- Task checkboxes (existing employee).
- Clock in / out in the top bar.

## Files

| File | Role |
| --- | --- |
| `data.ts` | Types + fixtures per persona (swap for API data here) |
| `components/HomeView.tsx` | Composition; server component, receives `persona` |
| `components/Hero.tsx` | Greeting + ask bar (`next/form` to `/assistant`) |
| `components/TodayStrip.tsx`, `JourneyCard.tsx` | Middle band per persona |
| `components/Timeline.tsx`, `PostCard.tsx` | Feed (client) |
| `components/ExistingRail.tsx`, `OnboardRail.tsx` | Right rails |

## Deviations / assumptions

- New posts get an "Update" tag (the design has no composed-post state).
- Dates are fixed to the design (Tue 29 Dec); nothing is computed from the real date yet.
- Journey "Day 3 of 30" and step counts are static.

## Known limits

- Dates (today heading, schedule, task due dates, celebrations, event tiles, clock stamps) are computed
  relative to now via `src/lib/dates.ts`, so the demo never shows stale dates. Titles such as "Office
  reopens · After cuti bersama" and "Townhall Q2 Review" are still fixed copy and may not fit the season.
- Reactions, RSVP and posts are not persisted.
- "Comments" is display-only; no comment thread.
- "Say hi", "Reschedule" and Company 101 tiles are visual stubs (tiles link to "coming soon").

## Status / Next

- [x] Both persona layouts, feed interactions, ask-bar handoff
- [ ] Real data (feed, schedule, tasks) via API
- [ ] Comments thread and post detail
- [ ] Journey progress driven by checklist state
- [ ] Loading and error states once data is remote
