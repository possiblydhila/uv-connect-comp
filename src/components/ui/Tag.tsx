import { cn } from "@/lib/cn";
import { toneClasses, type Tone } from "./tones";

export function Tag({
  tone = "green",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const t = toneClasses[tone];
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-2xl px-3 py-[3px] text-xs font-bold",
        t.bg,
        t.fg,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function CountBadge({
  active,
  children,
}: {
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "rounded-xl px-2 py-px text-xs font-extrabold",
        active ? "bg-uv-green-100 text-uv-green-700" : "bg-uv-gray-100 text-uv-text-body",
      )}
    >
      {children}
    </span>
  );
}
