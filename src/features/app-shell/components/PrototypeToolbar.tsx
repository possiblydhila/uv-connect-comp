"use client";

import { useTransition } from "react";
import { cn } from "@/lib/cn";
import { PERSONAS, PERSONA_LABEL, type Persona } from "@/lib/persona";
import { setPersona } from "../actions";

/** Prototype-only control for flipping between the two designed personas. Remove with auth. */
export function PrototypeToolbar({ persona }: { persona: Persona }) {
  const [pending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label="Prototype view"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full bg-uv-ink p-1 pl-3.5 shadow-flyout"
    >
      <span className="pr-1 text-[11px] font-extrabold uppercase tracking-wider text-white/60">View as</span>
      {PERSONAS.map((p) => (
        <button
          key={p}
          type="button"
          disabled={pending}
          aria-pressed={p === persona}
          onClick={() => startTransition(() => setPersona(p))}
          className={cn(
            "cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition-colors duration-150",
            p === persona ? "bg-white text-uv-ink" : "text-white/80 hover:bg-white/15",
            pending && "opacity-60",
          )}
        >
          {PERSONA_LABEL[p]}
        </button>
      ))}
    </div>
  );
}
