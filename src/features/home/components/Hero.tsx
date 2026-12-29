import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import type { HomeContent } from "../data";

/** Greeting banner with the "ask the assistant" bar. Submitting hands the question to /assistant. */
export function Hero({ content }: { content: HomeContent }) {
  return (
    <section
      aria-label="Welcome"
      className={cn("flex h-[280px] w-full items-center overflow-hidden rounded-[32px]", content.heroClass)}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3 py-6 pl-10 pr-6">
        <h1 className="text-[40px] font-extrabold leading-tight text-uv-ink">{content.greeting}</h1>
        <p className="text-base font-medium text-uv-text-body">{content.subline}</p>

        <Form
          action="/assistant"
          className="flex h-14 w-full max-w-[560px] items-center gap-3 rounded-[28px] bg-white pl-5 pr-2 drop-shadow-[0_4px_8px_rgb(16_24_40/0.07)] focus-within:ring-2 focus-within:ring-uv-green-500"
        >
          <Sparkles size={20} className="shrink-0 text-uv-green-500" />
          <input
            name="q"
            required
            autoComplete="off"
            placeholder={content.askPlaceholder}
            aria-label="Ask the UV Assistant"
            className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-uv-ink outline-none placeholder:text-uv-text-subtle"
          />
          <button
            type="submit"
            aria-label="Ask"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[20px] bg-uv-ink text-white transition-transform duration-150 active:scale-95"
          >
            <ArrowUp size={18} />
          </button>
        </Form>

        <ul className="flex flex-wrap gap-2">
          {content.suggestions.map((s) => (
            <li key={s}>
              <Link
                href={`/assistant?q=${encodeURIComponent(s)}`}
                className="block rounded-2xl bg-white/70 px-3.5 py-1.5 text-[13px] font-semibold text-uv-text-strong transition-colors duration-150 hover:bg-white"
              >
                {s}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Image
        src="/images/hero-welcome.webp"
        alt=""
        width={460}
        height={280}
        priority
        className="hidden h-[280px] w-[460px] shrink-0 object-cover lg:block"
      />
    </section>
  );
}
