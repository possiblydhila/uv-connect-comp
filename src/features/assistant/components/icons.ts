import {
  Building2,
  CalendarCheck,
  CalendarPlus,
  Check,
  Laptop,
  ListChecks,
  LogIn,
  MessageCircle,
  Plane,
  SquareCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "../types";

export const iconMap: Record<IconName, LucideIcon> = {
  "calendar-plus": CalendarPlus,
  "list-checks": ListChecks,
  check: Check,
  "building-2": Building2,
  "message-circle": MessageCircle,
  "calendar-check": CalendarCheck,
  laptop: Laptop,
  users: Users,
};

export const quickActionIcons = {
  "log-in": LogIn,
  plane: Plane,
  "building-2": Building2,
  "square-check": SquareCheck,
} as const;
