import { cn } from "@/lib/cn";

const sizes = {
  sm: "size-9 text-[13px]",
  md: "size-10 text-sm",
  lg: "size-11 text-[15px]",
  xl: "size-[72px] text-2xl",
} as const;

type Props = {
  initials: string;
  size?: keyof typeof sizes;
  /** Tailwind classes for background + text color. */
  className?: string;
};

export function Avatar({ initials, size = "md", className }: Props) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-uv-green-100 font-extrabold text-uv-green-700",
        sizes[size],
        className,
      )}
    >
      {initials}
    </span>
  );
}
