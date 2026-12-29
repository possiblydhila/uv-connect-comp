"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Copy, FileText, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { toneClasses } from "@/components/ui/tones";
import type { AssistantMessage, Block, MessageAction, UserMessage } from "../types";
import { iconMap } from "./icons";

export function UserBubble({ message }: { message: UserMessage }) {
  return (
    <div className="uv-fade-up flex w-full justify-end">
      <p className="max-w-[80%] rounded-[22px] bg-uv-ink px-[18px] py-3 text-[15px] font-semibold text-white">
        {message.text}
      </p>
    </div>
  );
}

function AssistantAvatar() {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-uv-green-500 text-white">
      <Sparkles size={20} />
    </span>
  );
}

export function TypingIndicator() {
  return (
    <div className="uv-fade-up flex w-full gap-3" role="status" aria-label="UV Assistant is typing">
      <AssistantAvatar />
      <div className="flex items-center gap-1.5 rounded-[22px] bg-white px-5 py-4 shadow-card">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="uv-dot size-2 rounded-full bg-uv-text-subtle"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

type AssistantProps = {
  message: AssistantMessage;
  doneActions: Set<string>;
  onAction: (messageId: string, action: MessageAction) => void;
};

export function AssistantBubble({ message, doneActions, onAction }: AssistantProps) {
  const inlineSources = message.sources.filter((s) => s.inline !== false);

  return (
    <div className="uv-fade-up flex w-full gap-3">
      <AssistantAvatar />
      <div className="flex min-w-0 flex-1 flex-col gap-3.5 rounded-[22px] bg-white p-5 shadow-card">
        {message.blocks.map((block, i) => (
          <BlockView key={i} block={block} messageId={message.id} doneActions={doneActions} onAction={onAction} />
        ))}

        {inlineSources.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-uv-text-muted">Sources</span>
            {inlineSources.map((s) => (
              <span
                key={s.id}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-uv-canvas px-3 py-[5px] text-xs font-semibold text-uv-green-700"
              >
                <FileText size={13} />
                {s.chip ?? s.title}
              </span>
            ))}
          </div>
        )}

        <Feedback message={message} />
      </div>
    </div>
  );
}

function plainText(message: AssistantMessage) {
  return message.blocks
    .map((b) => {
      if (b.type === "text") return b.text;
      if (b.type === "steps") return b.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.detail}`).join("\n");
      if (b.type === "booking") return `${b.room}\n${b.details}`;
      if (b.type === "leave") return b.tiles.map((t) => `${t.label}: ${t.value}`).join("\n");
      return "";
    })
    .filter(Boolean)
    .join("\n\n");
}

function Feedback({ message }: { message: AssistantMessage }) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(plainText(message));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable (insecure context); ignore in the prototype */
    }
  }

  const iconBtn = "cursor-pointer rounded-md p-0.5 text-uv-text-subtle transition-colors duration-150 hover:text-uv-ink";

  return (
    <div className="flex items-center gap-3.5">
      <button
        type="button"
        aria-label="Helpful"
        aria-pressed={vote === "up"}
        onClick={() => setVote(vote === "up" ? null : "up")}
        className={cn(iconBtn, vote === "up" && "text-uv-green-700")}
      >
        <ThumbsUp size={16} />
      </button>
      <button
        type="button"
        aria-label="Not helpful"
        aria-pressed={vote === "down"}
        onClick={() => setVote(vote === "down" ? null : "down")}
        className={cn(iconBtn, vote === "down" && "text-uv-red-fg")}
      >
        <ThumbsDown size={16} />
      </button>
      <button type="button" aria-label={copied ? "Copied" : "Copy answer"} onClick={copy} className={iconBtn}>
        {copied ? <Check size={16} className="text-uv-green-700" /> : <Copy size={16} />}
      </button>
      <span className="flex-1" />
      <Link href="/people-culture" className="text-xs font-semibold text-uv-link hover:underline">
        Not right? Ask People &amp; Culture
      </Link>
    </div>
  );
}

function BlockView({
  block,
  messageId,
  doneActions,
  onAction,
}: {
  block: Block;
  messageId: string;
  doneActions: Set<string>;
  onAction: (messageId: string, action: MessageAction) => void;
}) {
  switch (block.type) {
    case "text":
      return <p className="text-[15px] font-medium leading-[23px] text-uv-text-strong">{block.text}</p>;

    case "steps":
      return (
        <ol className="flex flex-col gap-3.5">
          {block.steps.map((step, i) => (
            <li key={step.title} className="flex gap-3">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-uv-green-100 text-[13px] font-extrabold text-uv-green-700">
                {i + 1}
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-bold text-uv-ink">{step.title}</span>
                <span className="text-[13px] font-medium text-uv-text-muted">{step.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      );

    case "booking":
      return (
        <div className="flex items-center gap-3.5 rounded-[18px] bg-uv-canvas p-4">
          <div className="flex w-14 shrink-0 flex-col items-center rounded-[14px] bg-uv-green-500 p-1.5 text-white">
            <span className="text-[10px] font-extrabold leading-tight">{block.month}</span>
            <span className="text-[22px] font-extrabold leading-tight">{block.day}</span>
          </div>
          <div className="flex min-w-0 flex-col gap-[3px]">
            <span className="text-base font-extrabold text-uv-ink">{block.room}</span>
            <span className="text-[13px] font-medium text-uv-text-muted">{block.details}</span>
            <div className="flex flex-wrap gap-1.5">
              {block.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </div>
      );

    case "leave":
      return (
        <div className="grid grid-cols-3 gap-2.5">
          {block.tiles.map((tile) => {
            const t = toneClasses[tile.tone];
            return (
              <div key={tile.label} className={cn("flex flex-col gap-0.5 rounded-2xl p-3.5", t.bg)}>
                <span className={cn("text-[26px] font-extrabold leading-tight", t.fg)}>{tile.value}</span>
                <span className="text-xs font-bold text-uv-ink">{tile.label}</span>
              </div>
            );
          })}
        </div>
      );

    case "actions":
      return (
        <div className="flex flex-wrap gap-2.5">
          {block.actions.map((action) => {
            const Icon = iconMap[action.icon];
            const done = doneActions.has(`${messageId}:${action.id}`);
            return (
              <Button
                key={action.id}
                variant={done ? "soft" : action.variant}
                disabled={done}
                onClick={() => onAction(messageId, action)}
                className={cn(done && "text-uv-green-700 opacity-100")}
              >
                {done ? <Check size={16} /> : <Icon size={16} />}
                {done && action.doneLabel ? action.doneLabel : action.label}
              </Button>
            );
          })}
        </div>
      );
  }
}
