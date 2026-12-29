"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, MessageCircle, Pin, PartyPopper } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import type { Post } from "../data";

function Reaction({
  icon: Icon,
  label,
  pressed,
  onClick,
  className,
  pressedClassName,
}: {
  icon: typeof Heart;
  label: string;
  pressed?: boolean;
  onClick?: () => void;
  className: string;
  pressedClassName?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-2xl px-3.5 py-1.5 text-[13px] font-bold transition-[background-color,transform] duration-150 active:scale-95",
        className,
        pressed && pressedClassName,
      )}
    >
      <Icon size={14} fill={pressed ? "currentColor" : "none"} />
      {label}
    </button>
  );
}

export function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);
  const [cheered, setCheered] = useState(false);
  const [going, setGoing] = useState(false);

  return (
    <article
      className={cn(
        "uv-fade-up flex w-full flex-col gap-3.5 rounded-card bg-white p-[22px] shadow-card",
        post.pinnedLabel && "ring-2 ring-inset ring-uv-warning",
      )}
    >
      {post.pinnedLabel && (
        <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-uv-amber-bg px-2.5 py-[3px] text-xs font-bold text-uv-amber-fg">
          <Pin size={13} />
          {post.pinnedLabel}
        </span>
      )}

      <header className="flex items-center gap-3">
        <Avatar initials={post.author.initials} size="lg" className={post.author.avatarClass} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] font-bold text-uv-ink">{post.author.name}</span>
          <span className="text-[13px] font-medium text-uv-text-muted">
            {post.author.role} · {post.postedAgo}
          </span>
        </div>
        <Tag tone={post.tag.tone}>{post.tag.label}</Tag>
      </header>

      <p className="text-base font-medium leading-[25px] text-uv-text-strong">{post.body}</p>

      {post.event && (
        <div className="flex items-center gap-3.5 rounded-2xl bg-uv-canvas p-3.5">
          <div className="flex w-14 flex-col items-center rounded-xl bg-uv-green-500 p-1.5 text-white">
            <span className="text-[11px] font-bold leading-tight">{post.event.month}</span>
            <span className="text-[22px] font-extrabold leading-tight">{post.event.day}</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-bold text-uv-ink">{post.event.title}</span>
            <span className="text-[13px] font-medium text-uv-text-muted">{post.event.meta}</span>
          </div>
          <Button
            size="sm"
            variant={going ? "soft" : "dark"}
            aria-pressed={going}
            onClick={() => setGoing((v) => !v)}
          >
            {going ? "Going ✓" : "I'm in"}
          </Button>
        </div>
      )}

      {post.image && (
        <Image
          src={post.image.src}
          alt={post.image.alt}
          width={post.image.width}
          height={post.image.height}
          className="h-auto w-full rounded-[18px]"
        />
      )}

      <footer className="flex items-center gap-2">
        <Reaction
          icon={Heart}
          label={String(post.likes + (liked ? 1 : 0))}
          pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className="bg-uv-red-bg text-uv-red-fg"
          pressedClassName="bg-uv-red-fg text-white"
        />
        <Reaction
          icon={MessageCircle}
          label={String(post.comments)}
          className="bg-uv-gray-100 text-uv-text-strong hover:bg-uv-border"
        />
        <Reaction
          icon={PartyPopper}
          label={cheered ? "Cheered" : "Cheer"}
          pressed={cheered}
          onClick={() => setCheered((v) => !v)}
          className="bg-uv-warning-bg text-uv-amber-fg"
          pressedClassName="bg-uv-amber-bg"
        />
      </footer>
    </article>
  );
}
