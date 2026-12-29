"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Paperclip, Sparkles } from "lucide-react";
import type { Persona } from "@/lib/persona";
import { inputPlaceholder, starterQuestions } from "../data";
import type { Conversation, MessageAction } from "../types";
import { AssistantBubble, TypingIndicator, UserBubble } from "./MessageView";
import { StarterHero, StarterQuestions } from "./StarterHero";

type Props = {
  persona: Persona;
  conversation: Conversation;
  pending: boolean;
  doneActions: Set<string>;
  onSend: (text: string) => void;
  onAction: (messageId: string, action: MessageAction) => void;
};

export function ChatPanel({ persona, conversation, pending, doneActions, onSend, onAction }: Props) {
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isEmpty = conversation.messages.length === 0;
  const showStarterHero = persona === "onboard" && (isEmpty || conversation.showStarter);

  useEffect(() => {
    // The starter conversation opens on its welcome banner; others open on the latest message.
    if (conversation.showStarter) scrollRef.current?.scrollTo({ top: 0 });
    else endRef.current?.scrollIntoView({ block: "end" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when switching conversations
  }, [conversation.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [conversation.messages.length, pending]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || pending) return;
    onSend(text);
    setDraft("");
  }

  const placeholders = inputPlaceholder[persona];

  return (
    <section aria-label="Conversation" className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-card bg-white shadow-card">
      <div
        ref={scrollRef}
        aria-live="polite"
        className="flex min-h-0 flex-1 flex-col gap-[18px] overflow-y-auto p-6 [&>*]:shrink-0"
      >
        {showStarterHero && <StarterHero />}
        {(isEmpty || conversation.showStarter) && (
          <StarterQuestions questions={starterQuestions[persona]} onPick={onSend} />
        )}
        {isEmpty && persona === "existing" && (
          <p className="text-sm font-medium text-uv-text-muted">
            Ask about your day, rooms or policies, or pick a suggestion above.
          </p>
        )}

        {conversation.messages.map((m) =>
          m.role === "user" ? (
            <UserBubble key={m.id} message={m} />
          ) : (
            <AssistantBubble key={m.id} message={m} doneActions={doneActions} onAction={onAction} />
          ),
        )}
        {pending && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      <form onSubmit={submit} className="px-5 pb-5">
        <div className="flex h-[58px] items-center gap-3 rounded-[29px] bg-uv-canvas pl-5 pr-2 outline outline-2 -outline-offset-1 outline-uv-green-100 transition-[outline-color] duration-150 focus-within:outline-uv-green-500">
          <Sparkles size={20} className="shrink-0 text-uv-green-500" />
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={isEmpty ? placeholders.empty : placeholders.followUp}
            aria-label="Message the UV Assistant"
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-uv-ink outline-none placeholder:text-uv-text-subtle"
          />
          <button type="button" aria-label="Attach a file" className="cursor-pointer text-uv-text-subtle hover:text-uv-ink">
            <Paperclip size={18} />
          </button>
          <button
            type="submit"
            aria-label="Send"
            disabled={!draft.trim() || pending}
            className="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-uv-ink text-white transition-[opacity,transform] duration-150 active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:active:scale-100"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </form>
    </section>
  );
}
