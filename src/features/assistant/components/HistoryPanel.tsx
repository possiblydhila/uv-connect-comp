import { MessageCircle, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Conversation, HistoryGroup } from "../types";

const groupOrder: HistoryGroup[] = ["Today", "Yesterday", "Last week"];

type Props = {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
};

export function HistoryPanel({ conversations, activeId, onSelect, onNew }: Props) {
  return (
    <aside
      aria-label="Chat history"
      className="hidden w-[220px] shrink-0 flex-col gap-3.5 overflow-y-auto rounded-card bg-white p-[18px] shadow-card lg:flex"
    >
      <button
        type="button"
        onClick={onNew}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-uv-green-500 px-[18px] py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 hover:bg-uv-green-500/90 active:scale-[0.97]"
      >
        <Plus size={16} />
        New chat
      </button>

      {groupOrder.map((group) => {
        const items = conversations.filter((c) => c.group === group);
        if (items.length === 0) return null;
        return (
          <div key={group} className="flex flex-col gap-3.5">
            <h2 className="text-[11px] font-extrabold uppercase tracking-[1.2px] text-uv-text-subtle">{group}</h2>
            <ul className="-mt-1.5 flex flex-col gap-1.5">
              {items.map((c) => {
                const active = c.id === activeId;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(c.id)}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-2 rounded-[14px] px-3 py-[9px] text-left text-[13px] transition-colors duration-150",
                        active
                          ? "bg-uv-green-100 font-bold text-uv-ink"
                          : "font-semibold text-uv-text-body hover:bg-uv-canvas",
                      )}
                    >
                      <MessageCircle
                        size={15}
                        className={cn("shrink-0", active ? "text-uv-green-700" : "text-uv-text-subtle")}
                      />
                      <span className="truncate">{c.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </aside>
  );
}
