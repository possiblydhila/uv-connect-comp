"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { currentUser } from "@/lib/current-user";
import { Avatar } from "@/components/ui/Avatar";
import { CountBadge } from "@/components/ui/Tag";
import { isItemActive, isPathActive, navItems, type NavItem } from "../nav.config";

type Props = {
  collapsed: boolean;
  onToggle: () => void;
};

function LogoMark({ size }: { size: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center bg-uv-green-500 font-extrabold text-white",
        size === "md" ? "size-10 rounded-xl text-[22px]" : "size-9 rounded-[10px] text-xl",
      )}
    >
      U
    </span>
  );
}

export function Sidebar({ collapsed, onToggle }: Props) {
  return collapsed ? <Rail onToggle={onToggle} /> : <ExpandedNav onToggle={onToggle} />;
}

/* ---------------------------------------------------------------- expanded */

function ExpandedNav({ onToggle }: { onToggle: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<Record<string, boolean>>({ work: true });

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 flex h-screen w-[280px] shrink-0 flex-col gap-3.5 border-r border-uv-border bg-white px-4 py-5"
    >
      <div className="flex w-full items-center">
        <Link href="/" className="flex items-center gap-2.5 rounded-xl">
          <LogoMark size="sm" />
          <span className="flex flex-col">
            <span className="text-base font-extrabold leading-tight text-uv-ink">UV Connect</span>
            <span className="text-[11px] font-medium text-uv-text-muted">Ultra Voucher Intranet</span>
          </span>
        </Link>
      </div>

      <ul className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
        <li>
          <button
            type="button"
            onClick={onToggle}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-[15px] font-semibold text-uv-text-strong hover:bg-uv-canvas"
          >
            <span className="flex size-9 items-center justify-center rounded-[10px] bg-uv-canvas">
              <PanelLeftClose size={20} className="text-uv-text-body" />
            </span>
            Collapse
          </button>
        </li>
        <li aria-hidden className="my-px h-0.5 rounded-[1px] bg-uv-border" />
        {navItems.map((item) => (
          <ExpandedItem
            key={item.id}
            item={item}
            pathname={pathname}
            isOpen={!!open[item.id]}
            onToggleOpen={() => setOpen((o) => ({ ...o, [item.id]: !o[item.id] }))}
          />
        ))}
      </ul>

      <button
        type="button"
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-uv-border p-2.5 text-left hover:bg-uv-canvas"
      >
        <Avatar initials={currentUser.initials} size="sm" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-extrabold text-uv-ink">{currentUser.name}</span>
          <span className="truncate text-xs font-medium text-uv-text-muted">{currentUser.role}</span>
        </span>
        <ChevronsUpDown size={16} className="text-uv-text-subtle" />
      </button>
    </nav>
  );
}

function ExpandedItem({
  item,
  pathname,
  isOpen,
  onToggleOpen,
}: {
  item: NavItem;
  pathname: string;
  isOpen: boolean;
  onToggleOpen: () => void;
}) {
  const active = isItemActive(pathname, item);
  const Icon = item.icon;
  const rowClass = cn(
    "flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-[15px] font-semibold text-uv-text-strong hover:bg-uv-canvas",
    active && "bg-uv-green-100 font-extrabold text-uv-ink hover:bg-uv-green-100",
  );
  const iconClass = cn("shrink-0", active ? "text-uv-green-700" : "text-uv-text-muted");

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} aria-current={active ? "page" : undefined} className={rowClass}>
          <Icon size={20} className={iconClass} />
          <span className="flex-1">{item.label}</span>
        </Link>
      </li>
    );
  }

  const Chevron = isOpen ? ChevronDown : ChevronRight;
  return (
    <li>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggleOpen}
        className={cn(rowClass, isOpen && !active && "font-extrabold text-uv-ink")}
      >
        <Icon size={20} className={cn(iconClass, isOpen && "text-uv-green-700")} />
        <span className="flex-1">{item.label}</span>
        <Chevron size={16} className="text-uv-text-subtle" />
      </button>
      {isOpen && (
        <div className="pb-1.5 pl-[26px] pt-0.5">
          <ul className="-ml-px flex flex-col gap-0.5 border-l-2 border-uv-green-100 pl-2.5">
            {item.children.map((child) => {
              const childActive = isPathActive(pathname, child.href);
              return (
                <li key={child.id}>
                  <Link
                    href={child.href}
                    aria-current={childActive ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-uv-text-body hover:bg-uv-canvas",
                      childActive && "bg-uv-canvas font-extrabold text-uv-green-700",
                    )}
                  >
                    <span className="flex-1">{child.label}</span>
                    {child.badge && <CountBadge active={childActive}>{child.badge}</CountBadge>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}

/* --------------------------------------------------------------- collapsed */

function Rail({ onToggle }: { onToggle: () => void }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-30 flex h-screen w-[84px] shrink-0 flex-col items-center gap-2 border-r border-uv-border bg-white px-[18px] py-5"
    >
      <Link
        href="/"
        aria-label="UV Connect home"
        className="rounded-xl"
      >
        <LogoMark size="md" />
      </Link>
      <button
        type="button"
        onClick={onToggle}
        aria-label="Expand navigation"
        className="flex size-10 cursor-pointer items-center justify-center rounded-xl bg-uv-canvas text-uv-text-body hover:bg-uv-green-100"
      >
        <PanelLeftOpen size={20} />
      </button>
      <span aria-hidden className="my-1 h-0.5 w-9 rounded-[1px] bg-uv-border" />

      <ul className="flex flex-col items-center gap-2">
        {navItems.map((item) => (
          <RailItem key={item.id} item={item} active={isItemActive(pathname, item)} pathname={pathname} />
        ))}
      </ul>

      <div className="mt-auto">
        <Avatar initials={currentUser.initials} />
      </div>
    </nav>
  );
}

function RailItem({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const Icon = item.icon;
  return (
    <li className="group relative">
      <Link
        href={item.href}
        aria-label={item.label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative flex size-12 items-center justify-center rounded-[14px] text-uv-text-muted transition-colors duration-150 hover:bg-uv-canvas group-focus-within:bg-uv-canvas",
          active && "bg-uv-green-100 text-uv-green-700 hover:bg-uv-green-100",
        )}
      >
        <Icon size={22} />
        {item.dot && (
          <span className="absolute right-[9px] top-[9px] size-2.5 rounded-full border-2 border-white bg-uv-danger" />
        )}
      </Link>

      <div
        className={cn(
          "invisible absolute left-full top-0 z-40 pl-3 opacity-0 transition-opacity duration-150",
          "group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100",
        )}
      >
        {item.children ? (
          <div role="menu" className="flex w-[250px] flex-col gap-0.5 rounded-[20px] bg-white p-3 shadow-flyout">
            <div className="flex items-center gap-2 px-2.5 pb-2.5 pt-1.5">
              <Icon size={18} className="text-uv-green-700" />
              <span className="text-sm font-extrabold text-uv-ink">{item.label}</span>
            </div>
            {item.children.map((child) => {
              const childActive = isPathActive(pathname, child.href);
              return (
                <Link
                  key={child.id}
                  role="menuitem"
                  href={child.href}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-[9px] text-sm font-semibold text-uv-text-strong hover:bg-uv-canvas",
                    childActive && "font-extrabold text-uv-green-700",
                  )}
                >
                  <span className="flex-1">{child.label}</span>
                  {child.badge && <CountBadge active={childActive}>{child.badge}</CountBadge>}
                </Link>
              );
            })}
          </div>
        ) : (
          <span
            role="tooltip"
            className="mt-3 block whitespace-nowrap rounded-[10px] bg-uv-ink px-2.5 py-1.5 text-xs font-bold text-white"
          >
            {item.label}
          </span>
        )}
      </div>
    </li>
  );
}
