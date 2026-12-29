"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronsUpDown, LogOut } from "lucide-react";
import { currentUser } from "@/lib/current-user";
import { Avatar } from "@/components/ui/Avatar";
import { signOut } from "@/features/auth/actions";

/** Account stub at the bottom of the sidebar: identity + Sign out. */
export function AccountMenu({ email, variant }: { email: string; variant: "expanded" | "rail" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const trigger =
    variant === "expanded" ? (
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-uv-border p-2.5 text-left hover:bg-uv-canvas"
      >
        <Avatar initials={currentUser.initials} size="sm" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-extrabold text-uv-ink">{currentUser.name}</span>
          <span className="truncate text-xs font-medium text-uv-text-muted">{currentUser.role}</span>
        </span>
        <ChevronsUpDown size={16} className="text-uv-text-subtle" />
      </button>
    ) : (
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uv-green-500"
      >
        <Avatar initials={currentUser.initials} />
      </button>
    );

  return (
    <div ref={ref} className="relative">
      {trigger}
      {open && (
        <div
          role="menu"
          className="absolute bottom-full left-0 z-50 mb-2 flex w-[248px] flex-col gap-1 rounded-[20px] bg-white p-2 shadow-flyout"
        >
          <div className="flex flex-col px-3 pb-2 pt-2">
            <span className="text-xs font-semibold text-uv-text-muted">Signed in as</span>
            <span className="truncate text-sm font-bold text-uv-ink">{email}</span>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              role="menuitem"
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-bold text-uv-red-fg hover:bg-uv-red-bg"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
