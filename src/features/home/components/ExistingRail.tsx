"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/Avatar";
import { Card, CardHeader } from "@/components/ui/Card";
import { toneClasses } from "@/components/ui/tones";
import { celebrations, companySchedule, initialTasks } from "../data";

export function ExistingRail() {
  return (
    <>
      <CompanyScheduleCard />
      <TasksCard />
      <CelebrationsCard />
    </>
  );
}

function CompanyScheduleCard() {
  return (
    <Card>
      <CardHeader title="Company schedule" />
      <ul className="flex flex-col gap-3.5">
        {companySchedule().map((e) => {
          const t = toneClasses[e.tone];
          return (
            <li key={e.id} className="flex items-center gap-3">
              <div className={cn("flex w-[52px] shrink-0 flex-col items-center rounded-[14px] p-1.5", t.bg)}>
                <span className={cn("text-[10px] font-extrabold leading-tight", t.fg)}>{e.month}</span>
                <span className="text-xl font-extrabold leading-tight text-uv-ink">{e.day}</span>
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-sm font-bold text-uv-ink">{e.title}</span>
                <span className="text-[13px] font-medium text-uv-text-muted">{e.meta}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function TasksCard() {
  const [tasks, setTasks] = useState(initialTasks);
  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <Card className="gap-3">
      <CardHeader
        title="My tasks"
        action={
          <Link href="/work/tasks" className="text-sm font-bold text-uv-link hover:underline">
            View all
          </Link>
        }
      />
      <ul className="flex flex-col gap-3">
        {tasks.map((task) => (
          <li key={task.id}>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggle(task.id)}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full outline outline-2 -outline-offset-1 transition-colors duration-150",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-uv-green-500 peer-focus-visible:ring-offset-2",
                  task.done ? "bg-uv-green-500 outline-uv-green-500" : "outline-uv-border-strong",
                )}
              >
                {task.done && <Check size={12} strokeWidth={3} className="text-white" />}
              </span>
              <span
                className={cn(
                  "flex-1 text-sm font-semibold",
                  task.done ? "text-uv-text-subtle line-through" : "text-uv-ink",
                )}
              >
                {task.title}
              </span>
              <span
                className={cn(
                  "text-[13px] font-bold",
                  task.dueTone === "urgent" && !task.done ? "text-uv-red-fg" : "text-uv-text-muted",
                )}
              >
                {task.due}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function CelebrationsCard() {
  return (
    <Card className="gap-3 bg-uv-pink-bg">
      <CardHeader title="Celebrations" />
      <ul className="flex flex-col gap-3">
        {celebrations().map((p) => (
          <li key={p.id} className="flex items-center gap-3">
            <Avatar initials={p.initials} className="bg-white text-uv-pink-fg" />
            <div className="flex min-w-0 flex-col">
              <span className="text-sm font-bold text-uv-ink">{p.name}</span>
              <span className="text-[13px] font-medium text-uv-text-muted">{p.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
