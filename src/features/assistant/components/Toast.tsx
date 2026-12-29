"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";

export type ToastData = { id: number; title: string; detail?: string };

const DISMISS_MS = 3000;

/** Bottom-center confirmation for mock actions. Clear of the bottom-right "View as" pill. */
export function Toast({ toast, onDismiss }: { toast: ToastData | null; onDismiss: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, DISMISS_MS);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div
        key={toast.id}
        role="status"
        className="uv-fade-up pointer-events-auto flex items-center gap-3 rounded-full bg-uv-ink py-2.5 pl-2.5 pr-5 text-white shadow-flyout"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-uv-green-500">
          <Check size={18} />
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-bold leading-tight">{toast.title}</span>
          {toast.detail && <span className="text-xs font-medium leading-tight text-white/70">{toast.detail}</span>}
        </span>
      </div>
    </div>
  );
}
