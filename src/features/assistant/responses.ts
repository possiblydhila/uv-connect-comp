import type { AssistantMessage, Block, Source } from "./types";

const uid = () => Math.random().toString(36).slice(2, 9);

/** Tomorrow in the viewer's local time, so the "tomorrow" copy never goes stale. */
function tomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const fmt = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", o);
  return {
    month: fmt({ month: "short" }).toUpperCase(),
    day: fmt({ day: "numeric" }),
    label: `${fmt({ weekday: "short" })} ${fmt({ day: "numeric", month: "short" })}`,
  };
}

const src = {
  itSetup: { id: "it-setup", title: "IT setup guide", meta: "Confluence · updated Dec" },
  handbook: {
    id: "handbook",
    title: "Employee handbook",
    chip: "Employee handbook p.8",
    meta: "PDF · page 8",
  },
  iso: { id: "iso", title: "ISO 27001 policy", meta: "Compliance portal", inline: false },
  rooms: { id: "rooms", title: "Meeting rooms calendar", meta: "Live · just now" },
  leavePolicy: { id: "leave-policy", title: "HR leave policy 2026", meta: "PDF · page 4" },
  payroll: { id: "payroll", title: "Payroll and benefits", meta: "UV Connect" },
  checklist: { id: "checklist", title: "Onboarding checklist", meta: "UV Connect" },
} satisfies Record<string, Source>;

function reply(blocks: Block[], sources: Source[] = []): AssistantMessage {
  return { id: `a-${uid()}`, role: "assistant", blocks, sources };
}

export const responses = {
  laptop: () =>
    reply(
      [
        { type: "text", text: "Your laptop is waiting at IT Support, Floor 4. Here is how to get started:" },
        {
          type: "steps",
          steps: [
            { title: "Collect your laptop", detail: "Bring your ID card to IT Support (Mon to Fri, 09:00 to 17:00)." },
            { title: "Sign in with Google SSO", detail: "Use your @ultravoucher account and approve the device prompt." },
            { title: "Install the security pack", detail: "VPN, password manager and ISO 27001 endpoint agent." },
          ],
        },
        {
          type: "actions",
          actions: [
            { id: "book-it", label: "Book IT slot · Fri 15:00", icon: "calendar-plus", variant: "green", doneLabel: "IT slot booked", toast: "Fri 15:00 · IT Helpdesk, Floor 4" },
            { id: "add-checklist", label: "Add to my checklist", icon: "list-checks", variant: "soft", doneLabel: "Added to checklist", toast: "Set up laptop and accounts · due Friday" },
          ],
        },
      ],
      [src.itSetup, src.handbook, src.iso],
    ),

  buddy: () =>
    reply(
      [
        {
          type: "text",
          text: "Your buddy is Indra Wijaya, a Tech Lead. You meet on Thu 14:00 in the Pantry, Floor 5. A 30 minute chat covers the team, tools and who to ask.",
        },
        {
          type: "actions",
          actions: [
            { id: "say-hi", label: "Say hi to Indra", icon: "message-circle", variant: "green", doneLabel: "Message sent", toast: "Indra Wijaya will see it in chat" },
          ],
        },
      ],
      [src.checklist],
    ),

  week: () =>
    reply(
      [
        { type: "text", text: "Here is your week:" },
        {
          type: "steps",
          steps: [
            { title: "Buddy intro with Indra", detail: "Thu 14:00 · Pantry, Floor 5" },
            { title: "Company orientation", detail: "Fri 10:00 · Garuda room, Floor 5" },
            { title: "IT: laptop and access", detail: "Fri 15:00 · IT Helpdesk" },
          ],
        },
      ],
      [src.checklist],
    ),

  leave: () =>
    reply(
      [
        { type: "text", text: "You have 8.5 days of annual leave left for 2026. Cuti bersama is already deducted." },
        {
          type: "leave",
          tiles: [
            { value: "8.5", label: "Annual days", tone: "green" },
            { value: "6", label: "Sick days", tone: "blue" },
            { value: "2", label: "Cuti bersama days", tone: "amber" },
          ],
        },
      ],
      [src.leavePolicy, src.payroll],
    ),

  booking: () => {
    const t = tomorrow();
    return reply(
      [
        { type: "text", text: "Garuda is free tomorrow from 14:00 to 15:00. Want me to book it?" },
        {
          type: "booking",
          month: t.month,
          day: t.day,
          room: "Garuda room · Floor 5",
          details: `${t.label} · 14:00 to 15:00 · 12 people · TV and whiteboard`,
          tags: ["Sprint planning", "Engineering team"],
        },
        {
          type: "actions",
          actions: [
            { id: "confirm", label: "Confirm booking", icon: "check", variant: "green", doneLabel: "Booked", toast: `Garuda room · ${t.label}, 14:00 to 15:00` },
            { id: "other-room", label: "Choose another room", icon: "building-2", variant: "soft", prompt: "Show me other available rooms" },
          ],
        },
      ],
      [src.rooms],
    );
  },

  otherRooms: () =>
    reply(
      [
        {
          type: "text",
          text: "Other rooms free tomorrow from 14:00 to 15:00: Fokus room (Floor 4, 6 people) and Nusantara room (Floor 6, 20 people).",
        },
        {
          type: "actions",
          actions: [
            { id: "book-fokus", label: "Book Fokus room", icon: "check", variant: "green", doneLabel: "Booked", toast: "Fokus room · 14:00 to 15:00" },
            { id: "book-nusantara", label: "Book Nusantara room", icon: "building-2", variant: "soft", doneLabel: "Booked", toast: "Nusantara room · 14:00 to 15:00" },
          ],
        },
      ],
      [src.rooms],
    ),

  iso: () =>
    reply(
      [
        {
          type: "text",
          text: "ISO 27001 is the standard behind how we protect company and customer information. The internal audit is on 6 Jan, and every engineer needs the endpoint agent installed.",
        },
      ],
      [src.iso],
    ),

  townhall: () =>
    reply([
      {
        type: "text",
        text: "Townhall Q2 Review is this Friday at 10:00 in the Garuda room or online. Expect results, the 2027 roadmap and a live Q&A.",
      },
    ]),

  expense: () =>
    reply(
      [
        { type: "text", text: "Claiming an expense takes three steps:" },
        {
          type: "steps",
          steps: [
            { title: "Open Payroll and benefits", detail: "Go to Claims and choose New claim." },
            { title: "Attach your receipts", detail: "Photos or PDFs are fine." },
            { title: "Submit for approval", detail: "Your manager approves, then Finance pays out." },
          ],
        },
      ],
      [src.payroll],
    ),

  fallback: () =>
    reply([
      {
        type: "text",
        text: "I could not find a confident answer in the company docs. People & Culture can help with this one.",
      },
      {
        type: "actions",
        actions: [{ id: "msg-hr", label: "Message HR", icon: "message-circle", variant: "soft", doneLabel: "Message sent", toast: "People & Culture replies within 1 working day" }],
      },
    ]),
};

/** Keyword intent matcher standing in for the real model. */
export function matchResponse(text: string): AssistantMessage {
  const t = text.toLowerCase();
  if (/laptop|set ?up my|vpn/.test(t)) return responses.laptop();
  if (/buddy/.test(t)) return responses.buddy();
  if (/week|plan|checklist/.test(t)) return responses.week();
  if (/leave|cuti|balance/.test(t)) return responses.leave();
  if (/other.*room|another room/.test(t)) return responses.otherRooms();
  if (/room|book|garuda|meeting/.test(t)) return responses.booking();
  if (/iso|27001|security/.test(t)) return responses.iso();
  if (/townhall/.test(t)) return responses.townhall();
  if (/expense|claim|reimburse/.test(t)) return responses.expense();
  return responses.fallback();
}
