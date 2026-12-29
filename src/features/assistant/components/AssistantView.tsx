"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { NotificationButton } from "@/features/app-shell/components/TopBar";
import type { Persona } from "@/lib/persona";
import { askAssistant } from "../api";
import { initialConversations } from "../data";
import type { Conversation, Message, MessageAction, Source } from "../types";
import { ChatPanel } from "./ChatPanel";
import { ContextPanel } from "./ContextPanel";
import { HistoryPanel } from "./HistoryPanel";
import { Toast, type ToastData } from "./Toast";

const uid = () => Math.random().toString(36).slice(2, 9);
const NEW_CHAT_TITLE = "New chat";

function titleFrom(text: string) {
  return text.length > 28 ? `${text.slice(0, 27)}…` : text;
}

/** Client orchestrator for the assistant page: conversations, pending reply, mock action confirmations. */
export function AssistantView({ persona, initialQuestion }: { persona: Persona; initialQuestion?: string }) {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const base = initialConversations(persona);
    if (!initialQuestion) return base;
    return [
      {
        id: `c-${uid()}`,
        title: titleFrom(initialQuestion),
        group: "Today",
        messages: [{ id: `u-${uid()}`, role: "user", text: initialQuestion }],
      },
      ...base,
    ];
  });
  const [activeId, setActiveId] = useState(() => conversations[0].id);
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [doneActions, setDoneActions] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<ToastData | null>(null);
  const dismissToast = useCallback(() => setToast(null), []);

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0];

  const appendMessage = useCallback((convId: string, message: Message) => {
    setConversations((prev) => prev.map((c) => (c.id === convId ? { ...c, messages: [...c.messages, message] } : c)));
  }, []);

  const requestReply = useCallback(
    async (convId: string, text: string) => {
      setPendingIds((s) => new Set(s).add(convId));
      const answer = await askAssistant(text);
      appendMessage(convId, answer);
      setPendingIds((s) => {
        const next = new Set(s);
        next.delete(convId);
        return next;
      });
    },
    [appendMessage],
  );

  const send = useCallback(
    (text: string) => {
      const convId = activeId;
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                title: c.title === NEW_CHAT_TITLE ? titleFrom(text) : c.title,
                messages: [...c.messages, { id: `u-${uid()}`, role: "user", text }],
              }
            : c,
        ),
      );
      void requestReply(convId, text);
    },
    [activeId, requestReply],
  );

  // Question handed over from the homepage ask bar: answer it once on arrival.
  const answeredInitial = useRef(false);
  useEffect(() => {
    if (!initialQuestion || answeredInitial.current) return;
    answeredInitial.current = true;
    void requestReply(conversations[0].id, initialQuestion);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  function newChat() {
    const existing = conversations.find((c) => c.title === NEW_CHAT_TITLE && c.messages.length === 0);
    if (existing) {
      setActiveId(existing.id);
      return;
    }
    const conv: Conversation = { id: `c-${uid()}`, title: NEW_CHAT_TITLE, group: "Today", messages: [] };
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
  }

  function runAction(messageId: string, action: MessageAction) {
    if (action.doneLabel) {
      setDoneActions((s) => new Set(s).add(`${messageId}:${action.id}`));
      setToast({ id: Date.now(), title: action.doneLabel, detail: action.toast });
    } else if (action.prompt) {
      send(action.prompt);
    }
  }

  const sources = useMemo(() => {
    const map = new Map<string, Source>();
    for (const m of active.messages) {
      if (m.role === "assistant") for (const s of m.sources) map.set(s.id, s);
    }
    return [...map.values()];
  }, [active]);

  return (
    <div className="flex h-screen min-h-[720px] flex-col gap-4 p-6">
      <div className="flex w-full items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-uv-green-500 text-white">
            <Sparkles size={22} />
          </span>
          <div className="flex min-w-0 flex-col">
            <h1 className="text-2xl font-extrabold leading-tight text-uv-ink">UV Assistant</h1>
            <p className="truncate text-[13px] font-medium text-uv-text-muted">
              Ask, find and do · answers cite company docs
            </p>
          </div>
        </div>
        <NotificationButton />
      </div>

      <div className="flex min-h-0 flex-1 gap-4">
        <HistoryPanel
          conversations={conversations}
          activeId={active.id}
          onSelect={setActiveId}
          onNew={newChat}
        />
        <ChatPanel
          persona={persona}
          conversation={active}
          pending={pendingIds.has(active.id)}
          doneActions={doneActions}
          onSend={send}
          onAction={runAction}
        />
        <ContextPanel persona={persona} sources={sources} />
      </div>
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
