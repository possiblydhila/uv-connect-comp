import Image from "next/image";
import { cn } from "@/lib/cn";
import { toneClasses } from "@/components/ui/tones";
import { currentUser } from "@/lib/current-user";
import type { StarterQuestion } from "../data";
import { iconMap } from "./icons";

/** Onboarding welcome banner shown at the top of a new joiner's chats. */
export function StarterHero() {
  return (
    <div className="flex w-full items-center overflow-hidden rounded-3xl bg-uv-starter-bg">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-6">
        <h2 className="text-xl font-extrabold text-white">Hi {currentUser.firstName}, I&apos;m your onboarding guide</h2>
        <p className="text-sm font-medium leading-[21px] text-uv-starter-text">
          Ask me anything about Ultra Voucher. I&apos;ll point you to the right doc, person or checklist step.
        </p>
      </div>
      <Image
        src="/images/assistant-starter.png"
        alt=""
        width={170}
        height={130}
        
        className="hidden h-[130px] w-[170px] shrink-0 object-cover sm:block"
      />
    </div>
  );
}

export function StarterQuestions({
  questions,
  onPick,
}: {
  questions: StarterQuestion[];
  onPick: (text: string) => void;
}) {
  return (
    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
      {questions.map((q) => {
        const Icon = iconMap[q.icon];
        const t = toneClasses[q.tone];
        return (
          <li key={q.id}>
            <button
              type="button"
              onClick={() => onPick(q.label)}
              className={cn(
                "flex h-full w-full cursor-pointer items-center gap-2.5 rounded-[18px] p-3.5 text-left text-[13px] font-bold text-uv-ink transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]",
                t.bg,
              )}
            >
              <Icon size={18} className={cn("shrink-0", t.fg)} />
              {q.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
