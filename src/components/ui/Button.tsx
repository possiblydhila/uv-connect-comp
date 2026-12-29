import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  dark: "bg-uv-ink text-white hover:bg-uv-ink/90",
  green: "bg-uv-green-500 text-white hover:bg-uv-green-500/90",
  soft: "bg-uv-canvas text-uv-green-700 hover:bg-uv-green-100",
  white: "bg-white text-uv-ink hover:bg-white/80",
  pinkOutline: "bg-white text-uv-pink-fg hover:bg-white/80",
} as const;

type Props = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  /** Compact buttons use 9px/18px padding (RSVP). */
  size?: "md" | "sm";
};

export function Button({ variant = "dark", size = "md", className, ...props }: Props) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[20px] text-sm font-bold",
        "transition-[background-color,transform] duration-150 ease-out active:scale-[0.97]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uv-green-500",
        "disabled:cursor-default disabled:active:scale-100",
        size === "md" ? "px-5 py-2.5" : "px-[18px] py-[9px]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
