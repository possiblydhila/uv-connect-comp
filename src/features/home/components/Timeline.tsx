"use client";

import { useState } from "react";
import { MessagesSquare } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser } from "@/lib/current-user";
import type { Post } from "../data";
import { PostCard } from "./PostCard";

type Scope = "for-you" | "announcements";

const scopes: { id: Scope; label: string }[] = [
  { id: "for-you", label: "For you" },
  { id: "announcements", label: "Announcements" },
];

type Props = {
  initialPosts: Post[];
  composerPlaceholder: string;
};

/** "What's happening" feed: scope toggle, composer and posts. State is local until there is an API. */
export function Timeline({ initialPosts, composerPlaceholder }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [scope, setScope] = useState<Scope>("for-you");
  const [draft, setDraft] = useState("");

  const visible = scope === "announcements" ? posts.filter((p) => p.isAnnouncement) : posts;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setPosts((prev) => [
      {
        id: `local-${Date.now()}`,
        author: {
          name: currentUser.name,
          initials: currentUser.initials,
          role: currentUser.role,
          avatarClass: "bg-uv-green-100 text-uv-green-700",
        },
        postedAgo: "Just now",
        tag: { label: "Update", tone: "gray" },
        body,
        likes: 0,
        comments: 0,
        isAnnouncement: false,
      },
      ...prev,
    ]);
    setDraft("");
    setScope("for-you");
  }

  return (
    <section aria-labelledby="timeline-heading" className="flex min-w-0 flex-1 flex-col gap-4">
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-[20px] bg-uv-warning text-uv-ink">
            <MessagesSquare size={20} />
          </span>
          <h2 id="timeline-heading" className="text-[26px] font-extrabold text-uv-ink">
            What&apos;s happening
          </h2>
        </div>
        <div role="tablist" aria-label="Feed scope" className="flex gap-1 rounded-[20px] bg-white p-1">
          {scopes.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={scope === s.id}
              onClick={() => setScope(s.id)}
              className={cn(
                "cursor-pointer rounded-2xl px-4 py-[7px] text-[13px] font-bold transition-colors duration-150",
                scope === s.id ? "bg-uv-ink text-white" : "text-uv-text-muted hover:bg-uv-canvas",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="flex items-center gap-3 rounded-card bg-white p-3.5 shadow-card">
        <Avatar initials={currentUser.initials} size="lg" />
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={composerPlaceholder}
          aria-label="Write a post"
          className="h-11 min-w-0 flex-1 rounded-[22px] bg-uv-canvas px-4 text-[15px] font-medium text-uv-ink outline-none placeholder:text-uv-text-subtle focus:ring-2 focus:ring-uv-green-500"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="cursor-pointer rounded-[20px] bg-uv-green-500 px-5 py-2.5 text-sm font-bold text-white transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:cursor-default disabled:opacity-50 disabled:active:scale-100"
        >
          Post
        </button>
      </form>

      {visible.length === 0 ? (
        <p className="rounded-card bg-white p-8 text-center text-sm font-medium text-uv-text-muted shadow-card">
          No announcements right now.
        </p>
      ) : (
        visible.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </section>
  );
}
