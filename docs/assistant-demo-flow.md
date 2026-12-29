# UV Assistant: stakeholder demo flow

Run-sheet for demoing the UV Assistant to internal stakeholders (leadership, HR, IT owners) who decide
whether to fund the real build. About 4 minutes, run locally.

**The point to land:** the assistant does not just answer from company docs, it *does things* (books,
adds, messages). It is also honest when it does not know. Open with grounded answers, then show the
actions, then show it works for a different person.

## Before you start

1. `npm run dev`, open the local URL (port 3000, or the one the terminal prints).
2. Sign in with `rina.new@ultraloyalty.id` (new joiner) on `/login`, or sign in as the existing employee
   and set **View as → New joiner** (bottom-right pill). Then go to **Home** (`/`).
3. Reload once. Assistant state (chats, "Booked" confirmations) lives in memory and resets on reload.
4. Dates are computed from today's clock, so nothing needs editing on the day.

## Part 1: new joiner (about 2 min)

| # | Do | Say / point at |
| --- | --- | --- |
| 1 | On Home, type **How do I set up my laptop?** in the ask bar and submit | "Anyone can ask from the first screen." It hands off to the assistant and answers. |
| 2 | Point at the answer | 3 steps, 3 cited sources (IT guide, handbook p.8, ISO policy). The right panel lists them under *Sources in this chat*. Grounded, not guessed. |
| 3 | Point at the right panel | "Linked to your checklist, step 5 of 7" ties the answer to the new joiner's onboarding plan. |
| 4 | Click **Book IT slot · Fri 15:00** | Button flips to *IT slot booked* and a toast confirms. "It did the thing, not just told me how." |
| 5 | Click **Add to my checklist** | Same pattern, second toast. |
| 6 | In the chat input, type **Who is my buddy?** | Short human answer: buddy, time and place. |
| 7 | Click **Say hi to Indra** | *Message sent* toast. End of Part 1. |

## The flip (about 15 s)

Do not flip on `/assistant`. The URL still holds `?q=How do I set up my laptop?`, so the page would
re-ask the laptop question as the other persona.

1. Click **Home** in the sidebar (the `?q` disappears).
2. Click **View as → Existing employee**. The page re-renders. Assistant state is reset, which is
   expected.
3. Say: "Same assistant, same entry point, a different person."

## Part 2: existing employee (about 90 s)

| # | Do | Say / point at |
| --- | --- | --- |
| 1 | On Home, type **Book Garuda room tomorrow at 14:00** and submit | Booking card with tomorrow's date, room details and a *Meeting rooms calendar · Live* source. |
| 2 | Click **Confirm booking** | *Booked* toast with room and time. This is the "does real work" proof. |
| 3 | In the chat input, type **What is my leave balance?** | Personal data as stat tiles: annual, sick, cuti bersama. |
| 4 | Point at the **"I can do things too"** tip card, bottom of the right panel | Closing line: "Book rooms, file leave, clock in, just ask." |

Skip *Choose another room* unless someone asks "what if the room is taken?". It shows the assistant
offering Fokus and Nusantara as alternatives.

## If something goes off script

| Situation | What to do |
| --- | --- |
| Answer says "I could not find a confident answer… People & Culture can help" | Say: "It does not guess. When it is not confident it routes to a human." Click **Message HR** to show the toast, then continue. |
| Someone asks you to type a free-form question | Offer to do it at the end. Matched topics: laptop, buddy, this week, leave, room, ISO 27001, townhall, expense claim. Anything else hits the fallback above. |
| Wrong persona or stale chat | Reload. Re-pick the persona. Go back to Home. |
| Toast hides under something | It sits bottom-center and dismisses after 3 s. It replaces the previous toast if you click quickly. |

## What is real vs mocked (answer honestly if asked)

- **Mocked:** all answers (a keyword matcher, not a model), the bookings, the messages, the sources,
  Indra and the other people. Nothing is saved; reload clears it.
- **Real in this prototype:** the full interaction design, both personas, the Home → assistant
  handoff, source tracking per conversation, and the single seam (`askAssistant()` in
  `src/features/assistant/api.ts`) where a real model or API plugs in without UI changes.
- **Not built yet:** real auth, streaming answers, persistence, attachments, wiring Quick actions to
  real systems (calendar, HR, IT). See `docs/roadmap.md` and `src/features/assistant/README.md`.

## Known rough edges (do not demo these)

- The onboarding hero banner ("Hi Rina, I'm your onboarding guide") only appears in the seeded
  *Laptop setup* chat and in empty new chats, not in the chat opened by the Home handoff.
- The Quick actions in the right panel (existing employee) link to stub pages.
- Home copy such as "Townhall Q2 Review" and "Office reopens · After cuti bersama" is fixed placeholder
  text and may not fit the season.
- "Good morning" on Home is fixed; avoid demoing in the afternoon without a quip, or fix the greeting.
