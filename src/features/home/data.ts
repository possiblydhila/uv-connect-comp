import type { Tone } from "@/components/ui/tones";
import { dayMonth, dayNum, daysFromNow, monthUpper, nextWeekday } from "@/lib/dates";
import type { Persona } from "@/lib/persona";

/* ------------------------------------------------------------------ types */

export type Author = {
  name: string;
  initials: string;
  role: string;
  /** Tailwind classes for the avatar colors. */
  avatarClass: string;
};

export type Post = {
  id: string;
  author: Author;
  postedAgo: string;
  tag: { label: string; tone: Tone };
  /** Shows the amber "pinned" outline + label. */
  pinnedLabel?: string;
  body: string;
  image?: { src: string; alt: string; width: number; height: number };
  event?: { month: string; day: string; title: string; meta: string };
  likes: number;
  comments: number;
  /** Announcements show under the "Announcements" scope. */
  isAnnouncement: boolean;
};

export type TodayItem = { id: string; time: string; title: string; meta: string; tone: Tone };
export type ScheduleItem = { id: string; month: string; day: string; title: string; meta: string; tone: Tone };
export type Task = { id: string; title: string; due: string; dueTone: "urgent" | "normal"; done: boolean };
export type Celebration = { id: string; name: string; initials: string; meta: string };
export type JourneyStep = { id: string; number: number; title: string; meta: string; done: boolean };
export type WeekItem = { id: string; title: string; when: string; dotClass: string };
export type InfoTile = { id: string; label: string; tone: Tone; icon: "flag" | "network" | "book-open" | "shield-check" };

export type HomeContent = {
  greeting: string;
  subline: string;
  askPlaceholder: string;
  suggestions: string[];
  heroClass: string;
  composerPlaceholder: string;
  posts: Post[];
};

/* --------------------------------------------------------------- shared */

const ogy: Author = {
  name: "Ogy Santoso",
  initials: "CE",
  role: "CEO",
  avatarClass: "bg-uv-green-500 text-white",
};

/** Calendar tile for the coming Friday (the Townhall and orientation are always "this Friday"). */
function fridayTile() {
  const d = nextWeekday(5);
  return { month: monthUpper(d), day: dayNum(d) };
}

/* ------------------------------------------------------- existing employee */

export const existingHome = (): HomeContent => ({
  greeting: "Good morning, Rina",
  subline: "3 meetings, 1 task due today. Friday is Townhall.",
  askPlaceholder: "Ask me about your day, rooms or policies",
  suggestions: ["Book a room at 14:00", "My leave balance", "Tomorrow's meetings"],
  heroClass: "bg-uv-hero-existing",
  composerPlaceholder: "Share a win or say thanks…",
  posts: [
    {
      id: "p-townhall",
      author: ogy,
      postedAgo: "1 day ago",
      tag: { label: "Announcement", tone: "green" },
      pinnedLabel: "Pinned by Company",
      body: "Townhall Q2 Review is this Friday. We will share results, the 2027 roadmap and answer your questions live.",
      event: { ...fridayTile(), title: "Townhall Q2 Review", meta: "Fri · 10:00 · Garuda room or online" },
      likes: 112,
      comments: 31,
      isAnnouncement: true,
    },
    {
      id: "p-kudos",
      author: {
        name: "Zaki Pratama",
        initials: "ZP",
        role: "Engineering Lead",
        avatarClass: "bg-uv-green-100 text-uv-green-700",
      },
      postedAgo: "2 hours ago",
      tag: { label: "Kudos", tone: "pink" },
      body: "Huge thanks to IT Support & Infra (Indra, Ogy, Argyan) for 100% ticket SLA and 0 critical vulnerabilities in Q2 2026!",
      image: { src: "/images/post-kudos.webp", alt: "Team celebrating a security milestone", width: 884, height: 387 },
      likes: 128,
      comments: 24,
      isAnnouncement: false,
    },
  ],
});

export const todayItems: TodayItem[] = [
  { id: "t1", time: "09:30", title: "Daily standup", meta: "Engineering · Zoom", tone: "blue" },
  { id: "t2", time: "11:00", title: "Review AERIS report", meta: "Task · due today", tone: "amber" },
  { id: "t3", time: "14:00", title: "Sprint planning", meta: "Garuda room, Floor 5", tone: "green" },
  { id: "t4", time: "16:30", title: "1:1 with Dewi", meta: "Fokus room, Floor 4", tone: "pink" },
];

export function companySchedule(): ScheduleItem[] {
  const fri = nextWeekday(5);
  const tile = (offset: number) => {
    const d = new Date(fri);
    d.setDate(d.getDate() + offset);
    return { month: monthUpper(d), day: dayNum(d) };
  };
  return [
    { id: "c1", ...tile(0), title: "Townhall Q2 Review", meta: "Garuda room · 10:00", tone: "green" },
    { id: "c2", ...tile(3), title: "Office reopens", meta: "After cuti bersama", tone: "blue" },
    { id: "c3", ...tile(5), title: "ISO 27001 audit", meta: "All engineering", tone: "amber" },
  ];
}

export function initialTasks(): Task[] {
  return [
    { id: "k1", title: "Review AERIS report", due: "Today", dueTone: "urgent", done: false },
    { id: "k2", title: "Follow up WebSocket tuning", due: dayMonth(daysFromNow(1)), dueTone: "normal", done: false },
    { id: "k3", title: "Verify 2 ISO documents", due: dayMonth(daysFromNow(4)), dueTone: "normal", done: false },
  ];
}

export function celebrations(): Celebration[] {
  return [
    { id: "b1", name: "Leslie Alexander", initials: "LA", meta: `Birthday · ${dayMonth(daysFromNow(1))}` },
    { id: "b2", name: "Ronald Richards", initials: "RR", meta: `3-year anniversary · ${dayMonth(daysFromNow(2))}` },
  ];
}

/* -------------------------------------------------------------- new joiner */

export const onboardHome = (): HomeContent => ({
  greeting: "Welcome aboard, Rina!",
  subline: "Day 3 of 30. We saved you a seat, a buddy and a plan.",
  askPlaceholder: "Ask me anything about Ultra Voucher",
  suggestions: ["Who is my buddy?", "What's this week?", "Leave policy"],
  heroClass: "bg-uv-green-100",
  composerPlaceholder: "Say hi to your new team…",
  posts: [
    {
      id: "p-welcome",
      author: ogy,
      postedAgo: "1 day ago",
      tag: { label: "Welcome", tone: "green" },
      pinnedLabel: "Pinned for new joiners",
      body: "A warm welcome to our 13 new joiners! Take your first weeks to meet people, ask questions and see how we build loyalty and voucher products together.",
      image: { src: "/images/post-welcome.webp", alt: "New joiners being welcomed", width: 687, height: 357 },
      likes: 86,
      comments: 24,
      isAnnouncement: true,
    },
    {
      id: "p-orientation",
      author: {
        name: "People & Culture",
        initials: "HR",
        role: "HR team",
        avatarClass: "bg-uv-blue-bg text-uv-blue-fg",
      },
      postedAgo: "2 days ago",
      tag: { label: "Orientation", tone: "amber" },
      body: "Company orientation this Friday: our story, products and how teams work together. Coffee is on us.",
      event: { ...fridayTile(), title: "Company orientation", meta: "Fri · 10:00 · Garuda room, Floor 5" },
      likes: 41,
      comments: 9,
      isAnnouncement: true,
    },
  ],
});

export const journey = {
  day: 3,
  totalDays: 30,
  next: {
    title: "Meet your buddy, Indra",
    body: "Indra is a Tech Lead and knows where the good coffee is. A 30 minute chat covers the team, tools and who to ask.",
    when: "Thu 14:00 · Pantry, Floor 5",
    buddyInitials: "IW",
  },
  steps: [
    { id: "s4", number: 4, title: "Set up your laptop", meta: "Fri 15:00 · IT Helpdesk", done: false },
    { id: "s5", number: 5, title: "First 1:1 with your manager", meta: "Next week", done: false },
    { id: "s6", number: 6, title: "Product training", meta: "Week 2", done: false },
    { id: "s1", number: 1, title: "Step 1: Complete your profile", meta: "Done!", done: true },
    { id: "s2", number: 2, title: "Read company policies", meta: "Done!", done: true },
  ] satisfies JourneyStep[],
};

export const buddy = {
  name: "Indra Wijaya",
  initials: "IW",
  blurb: "Tech Lead · knows where the good coffee is",
};

export const company101: InfoTile[] = [
  { id: "mission", label: "Mission", tone: "green", icon: "flag" },
  { id: "org", label: "Org chart", tone: "blue", icon: "network" },
  { id: "handbook", label: "Handbook", tone: "amber", icon: "book-open" },
  { id: "security", label: "Security", tone: "pink", icon: "shield-check" },
];

export const thisWeek: WeekItem[] = [
  { id: "w1", title: "Buddy intro with Indra", when: "Thu 14:00", dotClass: "bg-uv-warning" },
  { id: "w2", title: "Company orientation", when: "Fri 10:00", dotClass: "bg-uv-green-500" },
  { id: "w3", title: "IT: laptop and access", when: "Fri 15:00", dotClass: "bg-uv-purple" },
];

export function homeContent(persona: Persona): HomeContent {
  return persona === "onboard" ? onboardHome() : existingHome();
}
