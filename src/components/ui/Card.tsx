import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** White (or tinted) rounded surface with the standard card shadow. */
export function Card({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "flex flex-col gap-3.5 rounded-card bg-uv-surface p-[22px] shadow-card",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex w-full items-center justify-between", className)}>
      <h2 className="text-xl font-extrabold text-uv-ink">{title}</h2>
      {action}
    </header>
  );
}
