import { Bell } from "lucide-react";
import { clockStamp, daysFromNow, previousWorkday } from "@/lib/dates";
import type { Persona } from "@/lib/persona";
import { ClockWidget } from "./ClockWidget";

/** Existing employee clocked in this morning; the new joiner last clocked out on the previous workday. */
const clockDefaults = (): Record<Persona, { clockedIn: boolean; stamp: string }> => ({
  existing: { clockedIn: true, stamp: clockStamp(daysFromNow(0), 8, 30) },
  onboard: { clockedIn: false, stamp: clockStamp(previousWorkday(), 17, 30) },
});

export function NotificationButton() {
  return (
    <button
      type="button"
      aria-label="Notifications"
      className="flex size-10 cursor-pointer items-center justify-center rounded-[20px] bg-white text-uv-text-strong transition-colors duration-150 hover:bg-uv-green-100"
    >
      <Bell size={20} />
    </button>
  );
}

type Props = {
  persona: Persona;
  /** Left side content (page title). Omit on pages that only show the clock + bell. */
  leading?: React.ReactNode;
  /** Show the clock-in widget + avatar (Home). */
  showClock?: boolean;
};

export function TopBar({ persona, leading, showClock }: Props) {
  const clock = clockDefaults()[persona];
  return (
    <div className="flex w-full items-center gap-3">
      <div className="min-w-0 flex-1">{leading}</div>
      {showClock && <ClockWidget initialClockedIn={clock.clockedIn} initialStamp={clock.stamp} />}
      <NotificationButton />
    </div>
  );
}
