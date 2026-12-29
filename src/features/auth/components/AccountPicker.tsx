import Link from "next/link";
import { cn } from "@/lib/cn";
import { signInWithAccount } from "../actions";
import { LOGIN_PATH } from "../config";
import { MOCK_ACCOUNTS } from "../mock-google";
import { GoogleMark } from "./GoogleMark";

const tagTone = {
  existing: "bg-uv-green-100 text-uv-green-700",
  onboard: "bg-uv-blue-bg text-uv-blue-fg",
  blocked: "bg-uv-red-bg text-uv-red-fg",
} as const;

/** Stand-in for Google's account chooser. Backdrop and Cancel both mean "user closed the popup". */
export function AccountPicker() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <Link
        href={`${LOGIN_PATH}?notice=cancelled`}
        aria-label="Close account chooser"
        className="absolute inset-0 bg-uv-ink/60"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="chooser-title"
        className="relative flex w-full max-w-[460px] flex-col gap-4 rounded-[28px] bg-white p-7 shadow-[0_24px_56px_rgb(16_24_40/0.25)]"
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5 text-[13px] font-semibold text-uv-text-muted">
            <GoogleMark size={20} />
            Sign in with Google
          </div>
          <h2 id="chooser-title" className="text-[22px] font-extrabold text-uv-ink">
            Choose an account
          </h2>
          <p className="text-[13px] text-uv-text-body">to continue to UV Connect</p>
        </div>

        <ul className="flex flex-col border-y border-uv-border py-2">
          {MOCK_ACCOUNTS.map((account) => {
            const tone = !account.persona ? "blocked" : account.persona;
            return (
              <li key={account.email}>
                <form action={signInWithAccount}>
                  <input type="hidden" name="email" value={account.email} />
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors duration-150 hover:bg-uv-canvas focus-visible:outline-2 focus-visible:outline-uv-green-500"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold",
                        account.persona ? "bg-uv-green-100 text-uv-green-700" : "bg-uv-gray-100 text-uv-text-body",
                      )}
                    >
                      {account.initials}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm font-bold text-uv-ink">{account.name}</span>
                      <span className="truncate text-xs text-uv-text-muted">{account.email}</span>
                    </span>
                    <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", tagTone[tone])}>
                      {account.label}
                    </span>
                  </button>
                </form>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between">
          <span className="text-xs text-uv-text-subtle">Demo accounts for the prototype</span>
          <Link
            href={`${LOGIN_PATH}?notice=cancelled`}
            className="rounded-lg px-1 text-sm font-bold text-uv-green-700 hover:underline"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
