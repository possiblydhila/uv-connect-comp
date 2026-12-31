import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { journey } from "../data";

export function JourneyCard() {
  const { next, steps } = journey;
  const upcoming = steps.filter((s) => !s.done);
  const total = steps.length + 1;

  return (
    <Card className="gap-[18px] p-6">
      <CardHeader
        title={`Your journey to day ${journey.totalDays}`}
        action={
          <span className="text-sm font-bold text-uv-link">
            Day {journey.day} of {journey.totalDays}
          </span>
        }
      />
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex flex-1 flex-col items-start gap-4 rounded-[20px] bg-uv-sand p-7 outline outline-1 -outline-offset-[0.5px] outline-uv-sand-border">
          <span className="text-xs font-extrabold tracking-[1px] text-uv-sand-ink">NEXT UP</span>
          <h3 className="text-[32px] font-extrabold leading-tight text-uv-ink">{next.title}</h3>
          <p className="text-[15px] font-medium text-uv-sand-ink">{next.body}</p>
          <div className="flex items-center gap-3">
            <Avatar initials={next.buddyInitials} size="lg" className="bg-white text-uv-sand-strong" />
            <span className="text-sm font-bold text-uv-ink">{next.when}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button variant="dark">Say hi to Indra</Button>
            <Button variant="white" className="outline outline-1 -outline-offset-[0.5px] outline-uv-border-strong">
              Reschedule
            </Button>
          </div>
        </div>

        <div className="flex w-full flex-col gap-1.5 py-1 lg:w-[380px] lg:shrink-0">
          <h3 className="text-sm font-extrabold text-uv-ink">
            After that ({upcoming.length} of {total})
          </h3>
          <ol className="flex flex-col">
            {steps.map((step) => (
              <li key={step.id} className="flex items-center gap-3 py-2.5">
                <span
                  className={cn(
                    "flex size-[30px] shrink-0 items-center justify-center rounded-full bg-white text-[12.6px] font-extrabold text-uv-text-muted outline outline-2 -outline-offset-1",
                    step.done ? "outline-uv-green-500" : "outline-uv-border-strong",
                  )}
                >
                  {step.done ? (
                    <span className="flex size-6 items-center justify-center rounded-full bg-uv-green-500">
                      <Check size={13} strokeWidth={3} className="text-white" />
                    </span>
                  ) : (
                    step.number
                  )}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-uv-ink">{step.title}</span>
                  <span className="text-xs font-medium text-uv-text-muted">{step.meta}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Card>
  );
}
