import { TopBar } from "@/features/app-shell/components/TopBar";
import type { Persona } from "@/lib/persona";
import { homeContent } from "../data";
import { ExistingRail } from "./ExistingRail";
import { Hero } from "./Hero";
import { JourneyCard } from "./JourneyCard";
import { OnboardRail } from "./OnboardRail";
import { Timeline } from "./Timeline";
import { TodayStrip } from "./TodayStrip";

/** Homepage. The two personas share the hero, feed and right rail; the middle band differs. */
export function HomeView({ persona }: { persona: Persona }) {
  const content = homeContent(persona);
  const isOnboard = persona === "onboard";

  return (
    <div className="flex flex-col gap-6 px-8 pb-8 pt-6">
      <TopBar persona={persona} showClock />
      <Hero content={content} />
      {isOnboard ? <JourneyCard /> : <TodayStrip />}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* key resets feed state when the persona changes */}
        <Timeline key={persona} initialPosts={content.posts} composerPlaceholder={content.composerPlaceholder} />
        <aside aria-label="Highlights" className="flex w-full flex-col gap-4 lg:w-[340px] lg:shrink-0">
          {isOnboard ? <OnboardRail /> : <ExistingRail />}
        </aside>
      </div>
    </div>
  );
}
