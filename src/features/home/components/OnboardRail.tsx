import { BookOpen, Flag, MessageCircle, Network, ShieldCheck, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { toneClasses } from "@/components/ui/tones";
import { buddy, company101, thisWeek, type InfoTile } from "../data";

const tileIcons: Record<InfoTile["icon"], LucideIcon> = {
  flag: Flag,
  network: Network,
  "book-open": BookOpen,
  "shield-check": ShieldCheck,
};

export function OnboardRail() {
  return (
    <>
      <BuddyCard />
      <Company101Card />
      <ThisWeekCard />
    </>
  );
}

function BuddyCard() {
  return (
    <Card className="items-center bg-uv-sand outline outline-1 -outline-offset-[0.5px] outline-uv-sand-border">
      <Avatar initials={buddy.initials} size="xl" className="bg-white text-uv-amber-fg" />
      <span className="text-[13px] font-bold text-uv-sand-strong">Meet your buddy</span>
      <span className="text-[22px] font-extrabold text-uv-ink">{buddy.name}</span>
      <span className="w-full text-center text-[13px] font-medium text-uv-sand-body">{buddy.blurb}</span>
      <Button variant="dark" className="w-full px-4 py-[11px]">
        <MessageCircle size={16} />
        Say hi
      </Button>
    </Card>
  );
}

function Company101Card() {
  return (
    <Card>
      <CardHeader title="Company 101" />
      <ul className="grid grid-cols-2 gap-2.5">
        {company101.map((tile) => {
          const Icon = tileIcons[tile.icon];
          const t = toneClasses[tile.tone];
          return (
            <li key={tile.id}>
              <Link
                href={`/company/${tile.id}`}
                className={cn(
                  "flex flex-col gap-2.5 rounded-[18px] p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                  t.bg,
                )}
              >
                <Icon size={22} className={t.fg} />
                <span className="text-sm font-bold text-uv-ink">{tile.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function ThisWeekCard() {
  return (
    <Card className="gap-3">
      <CardHeader title="This week" />
      <ul className="flex flex-col gap-3">
        {thisWeek.map((w) => (
          <li key={w.id} className="flex items-center gap-3">
            <span className={cn("size-2.5 shrink-0 rounded-full", w.dotClass)} />
            <div className="flex min-w-0 flex-col">
              <span className="text-sm font-bold text-uv-ink">{w.title}</span>
              <span className="text-[13px] font-medium text-uv-text-muted">{w.when}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
