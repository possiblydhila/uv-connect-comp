import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, FileText, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { toneClasses } from "@/components/ui/tones";
import type { Persona } from "@/lib/persona";
import { quickActions } from "../data";
import type { Source } from "../types";
import { quickActionIcons } from "./icons";

const card = "flex flex-col gap-3 rounded-card p-5 shadow-card";

export function ContextPanel({ persona, sources }: { persona: Persona; sources: Source[] }) {
  return (
    <aside aria-label="Conversation context" className="hidden w-[280px] shrink-0 flex-col gap-4 overflow-y-auto xl:flex">
      <SourcesCard sources={sources} />
      {persona === "onboard" ? (
        <>
          <ChecklistLinkCard />
          <HumanHelpCard />
        </>
      ) : (
        <>
          <QuickActionsCard />
          <TipCard />
        </>
      )}
    </aside>
  );
}

function SourcesCard({ sources }: { sources: Source[] }) {
  return (
    <section className={cn(card, "bg-white")}>
      <h2 className="text-base font-extrabold text-uv-ink">Sources in this chat</h2>
      {sources.length === 0 ? (
        <p className="text-[13px] font-medium text-uv-text-muted">Answers that use company docs will list them here.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {sources.map((s) => (
            <li key={s.id} className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-uv-green-100 text-uv-green-700">
                <FileText size={18} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[13px] font-bold text-uv-ink">{s.title}</span>
                <span className="truncate text-xs font-medium text-uv-text-muted">{s.meta}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ChecklistLinkCard() {
  return (
    <section className={cn(card, "gap-2.5 bg-uv-amber-bg")}>
      <span className="text-[11px] font-extrabold tracking-[1px] text-uv-amber-fg">LINKED TO YOUR CHECKLIST</span>
      <h2 className="text-base font-extrabold text-uv-ink">Set up laptop and accounts</h2>
      <span className="text-[13px] font-semibold text-uv-sand-strong">Step 5 of 7 · due Friday</span>
      <Link
        href="/work/tasks"
        className="inline-flex w-fit items-center gap-2 rounded-[20px] bg-uv-ink px-[18px] py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 hover:bg-uv-ink/90 active:scale-[0.97]"
      >
        <ArrowRight size={16} />
        Open checklist
      </Link>
    </section>
  );
}

function HumanHelpCard() {
  return (
    <section className={cn(card, "gap-2.5 bg-uv-pink-bg")}>
      <h2 className="text-base font-extrabold text-uv-ink">Need a human?</h2>
      <p className="text-[13px] font-medium text-uv-text-body">People &amp; Culture replies within 1 working day.</p>
      <Button variant="pinkOutline" className="w-fit">
        <MessageCircle size={16} />
        Message HR
      </Button>
    </section>
  );
}

function QuickActionsCard() {
  return (
    <section className={cn(card, "gap-2.5 bg-white")}>
      <h2 className="text-base font-extrabold text-uv-ink">Quick actions</h2>
      <ul className="flex flex-col gap-2.5">
        {quickActions.map((a) => {
          const Icon = quickActionIcons[a.icon];
          const t = toneClasses[a.tone];
          return (
            <li key={a.id}>
              <Link
                href={a.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-transform duration-150 hover:-translate-y-px active:scale-[0.98]",
                  t.bg,
                )}
              >
                <Icon size={18} className={t.fg} />
                <span className="flex-1 text-sm font-bold text-uv-ink">{a.label}</span>
                <ChevronRight size={16} className={t.fg} />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function TipCard() {
  return (
    <section className="flex flex-col overflow-hidden rounded-card bg-uv-amber-bg shadow-card">
      <Image src="/images/assistant-tip.webp" alt="" width={280} height={120} className="h-[120px] w-full object-cover" />
      <div className="flex flex-col gap-1 px-5 pb-[18px]">
        <h2 className="text-[15px] font-extrabold text-uv-ink">I can do things too</h2>
        <p className="text-[13px] font-medium text-uv-sand-body">Book rooms, file leave and clock in, just ask.</p>
      </div>
    </section>
  );
}
