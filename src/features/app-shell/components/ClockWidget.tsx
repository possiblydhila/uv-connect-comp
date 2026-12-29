"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { currentUser } from "@/lib/current-user";
import { Avatar } from "@/components/ui/Avatar";

type Props = {
  initialClockedIn: boolean;
  initialStamp: string;
};

function stamp(date: Date) {
  const day = date.getDate();
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  const time = date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${day} ${weekday} ${time}`;
}

export function ClockWidget({ initialClockedIn, initialStamp }: Props) {
  const [clockedIn, setClockedIn] = useState(initialClockedIn);
  const [at, setAt] = useState(initialStamp);

  function toggle() {
    setClockedIn((v) => !v);
    setAt(stamp(new Date()));
  }

  return (
    <div className="flex items-center gap-3 rounded-[20px] bg-white px-3 py-1">
      <span className="text-xs font-medium text-uv-text-muted">
        {clockedIn ? "Clocked in" : "Clocked out"} at {at}
      </span>
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "cursor-pointer rounded-2xl px-4 py-[7px] text-[13px] font-bold text-white transition-[background-color,transform] duration-150 active:scale-[0.97]",
          clockedIn ? "bg-uv-clock-out hover:bg-uv-clock-out/90" : "bg-uv-green-500 hover:bg-uv-green-500/90",
        )}
      >
        {clockedIn ? "Clock out" : "Clock in"}
      </button>
      <Avatar initials={currentUser.initials} />
    </div>
  );
}
