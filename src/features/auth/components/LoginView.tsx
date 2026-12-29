import Link from "next/link";
import { CalendarDays, BadgeCheck, CircleAlert, Info, Lock, Sparkles } from "lucide-react";
import { ALLOWED_DOMAIN, LOGIN_PATH } from "../config";
import type { AuthFailure } from "../authenticate";
import { AccountPicker } from "./AccountPicker";
import { GoogleMark } from "./GoogleMark";

export type LoginState = {
  step?: "choose";
  error?: AuthFailure;
  email?: string;
  notice?: "cancelled";
};

const previews = [
  { icon: CalendarDays, title: "Today's schedule", sub: "Stand-ups, reviews and room bookings" },
  { icon: BadgeCheck, title: "Approvals and tasks", sub: "Leave, timesheets and onboarding to-dos" },
  { icon: Sparkles, title: "UV Assistant", sub: "Ask anything about policies, benefits and tools" },
];

export function LoginView({ step, error, email, notice }: LoginState) {
  return (
    <main className="flex min-h-screen gap-0 bg-uv-canvas p-4">
      <section className="flex w-full flex-col justify-between rounded-[32px] bg-white px-8 py-10 lg:w-[640px] lg:shrink-0 lg:px-[72px] lg:py-12">
        <div className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-uv-green-500 text-[22px] font-extrabold text-white">
            U
          </span>
          <span className="flex flex-col">
            <span className="text-[17px] font-extrabold leading-tight text-uv-ink">UV Connect</span>
            <span className="text-[11px] font-medium text-uv-text-muted">Ultra Voucher Intranet</span>
          </span>
        </div>

        <div className="flex flex-col gap-6 py-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-extrabold leading-tight text-uv-ink">Welcome back</h1>
            <p className="max-w-[420px] text-[15px] leading-relaxed text-uv-text-body">
              Sign in with your Ultra Voucher Google account to open UV Connect.
            </p>
          </div>

          {error && <ErrorBanner reason={error} email={email} />}
          {notice === "cancelled" && !error && (
            <p
              role="status"
              className="flex max-w-[420px] items-center gap-2.5 rounded-2xl bg-uv-gray-100 px-4 py-3 text-[13px] font-medium text-uv-text-body"
            >
              <Info size={16} className="shrink-0 text-uv-text-muted" />
              Sign-in was cancelled. Continue with Google whenever you&apos;re ready.
            </p>
          )}

          <Link
            href={`${LOGIN_PATH}?step=choose`}
            className="flex h-[52px] max-w-[420px] cursor-pointer items-center justify-center gap-3 rounded-[20px] border-[1.5px] border-uv-border-strong bg-white text-[15px] font-bold text-uv-text-strong transition-[background-color,transform] duration-150 ease-out hover:bg-uv-canvas active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uv-green-500"
          >
            <GoogleMark />
            {error ? "Try another Google account" : "Continue with Google"}
          </Link>

          <p className="flex items-center gap-2 text-[13px] text-uv-text-muted">
            <Lock size={14} />
            Only @{ALLOWED_DOMAIN} accounts can sign in.
          </p>
        </div>

        <p className="text-[13px] text-uv-text-muted">
          Trouble signing in? Contact IT support at it@{ALLOWED_DOMAIN}
        </p>
      </section>

      <aside className="ml-0 hidden flex-1 flex-col justify-center gap-7 rounded-[32px] bg-[#0f3d2c] p-14 lg:flex">
        <p className="text-xs font-extrabold uppercase tracking-[1.5px] text-forest-accent">
          Your day at Ultra Voucher
        </p>
        <h2 className="text-[44px] font-extrabold leading-[1.15] text-white">
          Everything Ultra Voucher,
          <br />
          in one place.
        </h2>
        <ul className="flex flex-col gap-3">
          {previews.map(({ icon: Icon, title, sub }) => (
            <li
              key={title}
              className="flex items-center gap-3.5 rounded-[20px] border border-white/15 bg-white/[0.08] px-[18px] py-4"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-forest-accent text-forest-950">
                <Icon size={20} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-bold text-white">{title}</span>
                <span className="text-[13px] text-white/70">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </aside>

      {step === "choose" && <AccountPicker />}
    </main>
  );
}

function ErrorBanner({ reason, email }: { reason: AuthFailure; email?: string }) {
  const who = email || "That account";
  const body =
    reason === "domain"
      ? `${who} isn't an @${ALLOWED_DOMAIN} account. Choose your Ultra Voucher account instead.`
      : `${who} isn't set up for UV Connect yet. Contact IT support if you think this is a mistake.`;

  return (
    <div
      role="alert"
      className="flex max-w-[420px] gap-3 rounded-2xl border border-[#fda29b] bg-uv-red-bg p-4 text-uv-red-fg"
    >
      <CircleAlert size={20} className="shrink-0" />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-sm font-extrabold">That account can&apos;t sign in</p>
        <p className="break-words text-[13px] leading-normal">{body}</p>
      </div>
    </div>
  );
}
