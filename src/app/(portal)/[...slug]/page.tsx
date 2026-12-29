import Link from "next/link";
import { Hammer } from "lucide-react";

function humanize(slug: string[]) {
  const last = slug[slug.length - 1] ?? "";
  const words = decodeURIComponent(last).replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Placeholder for every nav destination that has no design yet. */
export default async function ComingSoonPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const title = humanize(slug);

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="flex max-w-md flex-col items-center gap-3.5 rounded-card bg-white p-10 text-center shadow-card">
        <span className="flex size-14 items-center justify-center rounded-full bg-uv-amber-bg text-uv-amber-fg">
          <Hammer size={26} />
        </span>
        <h1 className="text-2xl font-extrabold text-uv-ink">{title}</h1>
        <p className="text-[15px] font-medium text-uv-text-body">
          This part of UV Connect is not designed yet. It will appear here once it is.
        </p>
        <Link
          href="/"
          className="rounded-[20px] bg-uv-ink px-5 py-2.5 text-sm font-bold text-white transition-transform duration-150 active:scale-[0.97]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
