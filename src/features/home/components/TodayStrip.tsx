import Link from "next/link";
import { cn } from "@/lib/cn";
import { toneClasses } from "@/components/ui/tones";
import { daysFromNow, weekdayDayMonth } from "@/lib/dates";
import { todayItems } from "../data";

export function TodayStrip() {
  return (
    <section aria-labelledby="today-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="today-heading" className="text-[22px] font-extrabold text-uv-ink">
          Today, {weekdayDayMonth(daysFromNow(0))}
        </h2>
        <Link href="/events" className="text-sm font-bold text-uv-link hover:underline">
          Full calendar
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {todayItems.map((item) => {
          const t = toneClasses[item.tone];
          return (
            <li key={item.id} className={cn("flex flex-col gap-1.5 rounded-[22px] p-5", t.bg)}>
              <span className={cn("text-[26px] font-extrabold leading-tight", t.fg)}>{item.time}</span>
              <span className="text-[15px] font-bold text-uv-ink">{item.title}</span>
              <span className="text-[13px] font-medium text-uv-text-body">{item.meta}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
