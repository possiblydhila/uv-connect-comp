import type { Tone } from "@/components/ui/tones";

export type IconName =
  | "calendar-plus"
  | "list-checks"
  | "check"
  | "building-2"
  | "message-circle"
  | "calendar-check"
  | "laptop"
  | "users";

export type Source = {
  id: string;
  title: string;
  /** Short label for the inline chip, when different from the title. */
  chip?: string;
  /** Secondary line in the "Sources in this chat" panel. */
  meta: string;
  /** Set to false to list the source in the side panel only. */
  inline?: boolean;
};

export type MessageAction = {
  id: string;
  label: string;
  icon: IconName;
  variant: "green" | "soft" | "dark";
  /** Label shown after the user clicks (the action is a mock confirmation). */
  doneLabel?: string;
  /** Detail line under the confirmation toast (title is the doneLabel). */
  toast?: string;
  /** When set (and there is no doneLabel), clicking sends this as a follow-up question. */
  prompt?: string;
};

export type Block =
  | { type: "text"; text: string }
  | { type: "steps"; steps: { title: string; detail: string }[] }
  | {
      type: "booking";
      month: string;
      day: string;
      room: string;
      details: string;
      tags: string[];
    }
  | { type: "leave"; tiles: { value: string; label: string; tone: Tone }[] }
  | { type: "actions"; actions: MessageAction[] };

export type UserMessage = { id: string; role: "user"; text: string };
export type AssistantMessage = {
  id: string;
  role: "assistant";
  blocks: Block[];
  sources: Source[];
};
export type Message = UserMessage | AssistantMessage;

export type HistoryGroup = "Today" | "Yesterday" | "Last week";

export type Conversation = {
  id: string;
  title: string;
  group: HistoryGroup;
  messages: Message[];
  /** Show the onboarding starter banner above the messages. */
  showStarter?: boolean;
};
