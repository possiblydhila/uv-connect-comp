import {
  AlarmClock,
  Building2,
  Calendar,
  House,
  MessagesSquare,
  Newspaper,
  Sparkles,
  SquareCheck,
  Trophy,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type NavChild = {
  id: string;
  label: string;
  href: string;
  badge?: string;
};

export type NavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
  children?: NavChild[];
  /** Red notification dot on the collapsed rail. */
  dot?: boolean;
};

/**
 * Single source of truth for navigation. Adding a tool to the portal = adding an entry here
 * (plus its route). Children for "Payroll and benefits" and "Recognition and rewards" are
 * placeholders: the design only shows a chevron for them.
 */
export const navItems: NavItem[] = [
  { id: "home", label: "Home", icon: House, href: "/" },
  { id: "news", label: "News and updates", icon: Newspaper, href: "/news" },
  {
    id: "work",
    label: "Work and tasks",
    icon: SquareCheck,
    href: "/work/tasks",
    children: [
      { id: "tasks", label: "Tasks", href: "/work/tasks", badge: "12" },
      { id: "projects", label: "Projects", href: "/work/projects" },
      { id: "timesheet", label: "Timesheet", href: "/work/timesheet" },
      { id: "approvals", label: "Approvals", href: "/work/approvals", badge: "3" },
    ],
  },
  { id: "feed", label: "Feed and social", icon: MessagesSquare, href: "/feed" },
  {
    id: "payroll",
    label: "Payroll and benefits",
    icon: Wallet,
    href: "/payroll/payslips",
    dot: true,
    children: [
      { id: "payslips", label: "Payslips", href: "/payroll/payslips" },
      { id: "benefits", label: "Benefits", href: "/payroll/benefits" },
      { id: "claims", label: "Claims", href: "/payroll/claims" },
    ],
  },
  {
    id: "recognition",
    label: "Recognition and rewards",
    icon: Trophy,
    href: "/recognition/kudos",
    children: [
      { id: "kudos", label: "Kudos", href: "/recognition/kudos" },
      { id: "rewards", label: "Rewards", href: "/recognition/rewards" },
    ],
  },
  { id: "events", label: "Events", icon: Calendar, href: "/events" },
  { id: "rooms", label: "Meeting rooms", icon: Building2, href: "/rooms" },
  { id: "attendance", label: "Attendance", icon: AlarmClock, href: "/attendance" },
  { id: "assistant", label: "UV Assistant", icon: Sparkles, href: "/assistant" },
];

export function isPathActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isItemActive(pathname: string, item: NavItem) {
  if (item.children) return item.children.some((c) => isPathActive(pathname, c.href));
  return isPathActive(pathname, item.href);
}
