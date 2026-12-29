# UV Assistant

Chat page (`/assistant`) that answers questions with cited sources and can "do" things.

## Design source

`uv-ai.pen`: `FIX ASSISTANT PAGE ONBOARD` and `FIX ASSISTANT PAGE EXISTING`.

## What it does

- **Three columns:** chat history (left), conversation (center), context (right).
- **Persona differences:** new joiner gets the onboarding starter banner (solid forest green with the UV mascot) + starter questions and a
  context panel with sources, checklist link and "Need a human?". Existing employee gets sources,
  quick actions and a tip card.
- **Sending a message** shows a typing indicator, then a mock answer. Answers are built from blocks:
  `text`, `steps`, `booking`, `leave` stats, `actions`, plus source chips and feedback controls.
- **Action buttons** with a `doneLabel` flip to a confirmed state (mock confirmation, e.g. "Booked")
  and show a bottom-center toast (`Toast.tsx`; title = `doneLabel`, detail = optional `toast`);
  actions with a `prompt` send a follow-up question.
- **Sources panel** lists the union of sources cited in the active conversation.
- **New chat**, switching conversations, thumbs up/down, copy answer.
- **Handoff from Home:** `/assistant?q=Who is my buddy?` opens a new conversation and answers it.

Try these in the input: "set up my laptop", "who is my buddy", "what should I do this week",
"leave balance", "book a room", "other rooms", "expense claim", "iso 27001", "townhall".
Anything else gets the "ask People & Culture" fallback.

## Files

| File | Role |
| --- | --- |
| `types.ts` | Message/block/conversation types |
| `responses.ts` | Mock answer factories + `matchResponse()` keyword matcher |
| `api.ts` | `askAssistant()`: **the one seam to replace with a real endpoint** |
| `data.ts` | Seed conversations, starter questions, quick actions per persona |
| `components/AssistantView.tsx` | Client orchestrator: conversations, pending state, action state |
| `components/ChatPanel.tsx`, `MessageView.tsx`, `StarterHero.tsx` | Conversation UI |
| `components/HistoryPanel.tsx`, `ContextPanel.tsx` | Side panels |

## Deviations / assumptions

- Existing employee's seed "Book Garuda room" chat also contains the leave question, to match the
  frame; a separate "Leave balance" chat repeats that answer.
- Answer copy for chats not shown in the design (buddy, week plan, ISO, townhall, expense,
  other rooms) is **invented placeholder text**. Replace with real content/API.
- The room-booking answer computes "tomorrow" from the viewer's clock (`tomorrow()` in `responses.ts`).
  Weekday-only strings ("Fri 15:00") are fixed. When this is deployed, the server-rendered seed chat can
  differ from the browser across timezones and cause a hydration mismatch; render the date client-side then.
- Quick actions link to stub pages; they do not trigger assistant flows yet.

## Known limits

- Conversations and confirmations reset on reload (no persistence).
- No streaming, file attachment (paperclip is a stub), or markdown rendering.
- History and context panels hide below 1024px / 1280px; no mobile layout designed.

## Status / Next

- [x] Both persona layouts, mock conversation flow, source tracking, feedback controls
- [ ] Real `/api/assistant` (streaming) and citation payloads
- [ ] Persist conversations; rename/delete history items
- [ ] Wire quick actions to real flows (clock in, leave request, room booking)
- [ ] Attachments
- [ ] Empty-state design for existing employee (currently a one-line hint + suggestions)
