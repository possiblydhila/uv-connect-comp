import type { Persona } from "@/lib/persona";
import { responses } from "./responses";
import type { Conversation, IconName } from "./types";
import type { Tone } from "@/components/ui/tones";

const user = (text: string) => ({ id: `u-${Math.random().toString(36).slice(2, 9)}`, role: "user" as const, text });

export function initialConversations(persona: Persona): Conversation[] {
  if (persona === "onboard") {
    return [
      {
        id: "c-laptop",
        title: "Laptop setup",
        group: "Today",
        showStarter: true,
        messages: [user("How do I set up my laptop?"), responses.laptop()],
      },
      {
        id: "c-buddy",
        title: "Who is my buddy?",
        group: "Today",
        messages: [user("Who is my buddy?"), responses.buddy()],
      },
      {
        id: "c-leave",
        title: "Leave policy",
        group: "Yesterday",
        messages: [user("What is the leave policy?"), responses.leave()],
      },
      {
        id: "c-week",
        title: "First week plan",
        group: "Yesterday",
        messages: [user("What should I do this week?"), responses.week()],
      },
    ];
  }
  return [
    {
      id: "c-room",
      title: "Book Garuda room",
      group: "Today",
      messages: [
        user("Book Garuda room at 14:00 tomorrow for sprint planning"),
        responses.booking(),
        user("What is my leave balance?"),
        responses.leave(),
      ],
    },
    {
      id: "c-leave",
      title: "Leave balance",
      group: "Today",
      messages: [user("What is my leave balance?"), responses.leave()],
    },
    {
      id: "c-iso",
      title: "ISO 27001 policy",
      group: "Yesterday",
      messages: [user("What is our ISO 27001 policy?"), responses.iso()],
    },
    {
      id: "c-townhall",
      title: "Townhall agenda",
      group: "Yesterday",
      messages: [user("What is on the Townhall agenda?"), responses.townhall()],
    },
    {
      id: "c-expense",
      title: "Expense claim steps",
      group: "Last week",
      messages: [user("How do I claim an expense?"), responses.expense()],
    },
  ];
}

export type StarterQuestion = { id: string; label: string; icon: IconName; tone: Tone };

export const starterQuestions: Record<Persona, StarterQuestion[]> = {
  onboard: [
    { id: "s1", label: "What should I do this week?", icon: "calendar-check", tone: "amber" },
    { id: "s2", label: "Set up my laptop", icon: "laptop", tone: "blue" },
    { id: "s3", label: "Who is my buddy?", icon: "users", tone: "pink" },
  ],
  existing: [
    { id: "s1", label: "Book a room at 14:00", icon: "building-2", tone: "amber" },
    { id: "s2", label: "My leave balance", icon: "calendar-check", tone: "blue" },
    { id: "s3", label: "Tomorrow's meetings", icon: "users", tone: "pink" },
  ],
};

export const inputPlaceholder: Record<Persona, { empty: string; followUp: string }> = {
  onboard: { empty: "Ask me anything about Ultra Voucher…", followUp: "Ask a follow-up or something new…" },
  existing: { empty: "Ask, find or do something…", followUp: "Ask, find or do something…" },
};

export const quickActions: { id: string; label: string; icon: "log-in" | "plane" | "building-2" | "square-check"; tone: Tone; href: string }[] = [
  { id: "clock", label: "Clock in", icon: "log-in", tone: "green", href: "/attendance" },
  { id: "leave", label: "Request leave", icon: "plane", tone: "blue", href: "/leave" },
  { id: "room", label: "Book a room", icon: "building-2", tone: "amber", href: "/rooms" },
  { id: "tasks", label: "My tasks", icon: "square-check", tone: "pink", href: "/work/tasks" },
];
