# UV Connect Design Foundations

**Source of truth for how UV Connect looks.** Mirrors the `UV Foundations - Design Language`
frame (`hRpCg`, "FOUNDATIONS v1.1") in `uv-ai.pen`. Where the foundation and the built screens
disagreed, **the screens won** and the frame was updated to match. If this file and the canvas disagree, the canvas
wins: update this file in the same change.

Character: friendly, minty and rounded. Mint canvas, white cards, one green accent. Ink (near-black)
is the primary dark action.

How to use it:

- **Design:** bind to the `uv-ai.pen` variables, never raw hex.
- **Code:** every token below exists in `src/app/globals.css` under `@theme` (see the
  [token map](#token-map)). Use the class, not the hex.
- **Changing a token:** change the canvas variable, then `globals.css`, then this file.

---

## 1. Colour

### Brand

| Token | Hex | Role |
| --- | --- | --- |
| `uv-green-500` | `#12B76A` | Primary accent, primary buttons, avatars (solid) |
| `uv-green-700` | `#067647` | Text/icons on green tints |
| `uv-green-200` | `#A6F4C5` | Selected edge |
| `uv-green-100` | `#D1FADF` | Active fill (nav, selected chat, tag) |
| `uv-canvas` | `#F3FBF6` | Page background |
| `uv-border` | `#E4F2EA` | Card/divider hairline |

### Neutral

| Token | Hex | Role |
| --- | --- | --- |
| `uv-ink` | `#101828` | Headings, dark CTA |
| `uv-text-strong` | `#344054` | Strong body |
| `uv-text-body` | `#475467` | Body |
| `uv-text-muted` | `#667085` | Secondary text |
| `uv-text-subtle` | `#98A2B3` | Placeholder |
| `uv-border-strong` | `#D0D5DD` | Input stroke |

### Category tints (background + text, always used as a pair)

| Meaning | Background | Text |
| --- | --- | --- |
| Info / policy | `uv-blue-bg` `#E0EAFF` | `uv-blue-fg` `#3538CD` |
| Warm / event | `uv-amber-bg` `#FEF0C7` | `uv-amber-fg` `#B54708` |
| Kudos | `uv-pink-bg` `#FCE7F6` | `uv-pink-fg` `#C11574` |
| Error / urgent | `uv-red-bg` `#FEF3F2` | `uv-red-fg` `#B42318` |
| Success / announcement | `uv-green-100` `#D1FADF` | `uv-green-700` `#067647` |
| Neutral pill | `uv-gray-100` `#F2F4F7` | `uv-text-body` |

In code: `<Tag tone="blue|amber|pink|red|green|gray">` and `toneClasses[tone]` keep the pairs together.

### Status

`uv-danger` `#F04438` alert dot · `uv-warning` `#FDB022` pin/warn · `uv-purple` `#7A5AF8` AI accent.

### Warm panels and page accents

| Token | Hex | Role |
| --- | --- | --- |
| `uv-sand` | `#FBF0D4` | Next-up panel, buddy card (with `uv-sand-border` `#F3DDA0` outline) |
| `uv-sand-ink` | `#3B2A05` | Text on sand |
| `uv-sand-strong` | `#7A2E0E` | Strong text on sand |
| `uv-sand-body` | `#55270F` | Body text on warm panels |
| `uv-warning-bg` | `#FFFAEB` | Cheer reaction |
| `uv-hero-existing` | `#C9F5DE` | Existing-employee hero |
| `uv-starter-bg` / `uv-starter-text` | `#105233` / `#B7D9C7` | Onboarding assistant banner |
| `uv-clock-out` | `#D66058` | Clock-out button |
| `uv-link` | `#027A48` | Text links ("View all") |
| `forest-accent` | `#3DDC97` | Reserved |

### Rules

- One green accent. Do not introduce other brand colours.
- Pastel tints are for **categories**, each tint always carries the same meaning (pink = kudos,
  amber = event/warm, blue = info/policy).
- Text on a tint uses that tint's `-fg` colour or `uv-ink`, never `uv-text-muted`.
- Avoid gradients (the onboarding banner is solid forest green).

---

## 2. Typography

**Plus Jakarta Sans only** (`--font-sans`, loaded in `src/app/layout.tsx`, weights 500-800).
Hierarchy comes from weight (500 body, 700 labels, 800 headings) and size.

| Style | Size / weight | Example | Tailwind |
| --- | --- | --- | --- |
| Display | 40 / 800 | Good morning, Rina | `text-[40px] font-extrabold` |
| Title L | 26 / 800 | What's happening | `text-[26px] font-extrabold` |
| Title M | 20 / 800 | Company schedule | `text-xl font-extrabold` |
| Title S | 16 / 800 | Townhall Q2 Review | `text-base font-extrabold` |
| Body L | 15 / 500 | Share a win or say thanks | `text-[15px] font-medium` |
| Body | 14 / 500 | Huge thanks to IT Support | `text-sm font-medium` |
| Label | 13 / 700 | Announcement · Kudos · View all | `text-[13px] font-bold` |
| Caption | 12 / 500 | Garuda room · 10:00 · 2 hours ago | `text-xs font-medium` |
| Overline | 11 / 800 | PINNED BY COMPANY | `text-[11px] font-extrabold uppercase tracking-wider` |

---

## 3. Shape

Everything is rounded.

| Token | Value | Use |
| --- | --- | --- |
| `radius-sm` | 12 | Icon tiles, menu items |
| `radius-md` | 16 | Chips, tags, tabs, reactions |
| `radius-lg` | 20 | Buttons, toggles |
| `radius-xl` | 24 | Cards, panels (`rounded-card`) |
| `radius-hero` | 32 | Hero banners |
| `radius-pill` | 999 | Avatars, dots |

Off-scale values used on screens: 14 rail items, 18 tiles and images, 22 answer and agenda cards,
28 ask bar. Keep them as they are; do not add new off-scale radii.

## 4. Spacing

4px base. Cards pad 20-24, rows gap 8-12.

`space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-10` 40.

Tailwind's default scale already matches (`p-5` = 20, `gap-3` = 12).

## 5. Elevation

White cards with a soft ink shadow and **no border**: **`0 4 16` at 7% ink** →
`shadow-card`. Flyouts/menus use `0 8 24` at ~13% → `shadow-flyout`.

## 6. Components

| Component | Spec | Code |
| --- | --- | --- |
| Card | White, 24 radius, shadow 0/4/16 at 7%, no border, padding 22. Title 20/800 | `components/ui/Card.tsx` |
| Primary button | `uv-green-500`, white 14/700, 20 radius | `<Button variant="green">` |
| Dark button | `uv-ink`, white 14/700, 20 radius (RSVP, "I'm in") | `<Button variant="dark">` |
| Secondary button | `uv-canvas` fill, `uv-green-700` text 14/700, 20 radius | `<Button variant="soft">` |
| Tabs | Active `uv-ink` + white 13/700; inactive transparent + `uv-text-muted` 13/700; 16 radius | `features/home/components/Timeline.tsx` |
| Tags | Tint pair, 12/700, 16 radius, padding 3x12: Announcement (green), Event (amber), Policy (blue), Kudos (pink), Urgent (red) | `<Tag tone>` |
| Icons | Lucide, 14-22px, default stroke. Inactive `uv-text-muted`, active `uv-green-700` | `lucide-react` |

---

## Token map

| Canvas variable | CSS / Tailwind token |
| --- | --- |
| `$uv-green-500/700/200/100` | `uv-green-500/700/200/100` |
| `$uv-gray-100` | `uv-gray-100` |
| `$uv-canvas`, `$uv-surface`, `$uv-border`, `$uv-border-strong` | same name |
| `$uv-ink`, `$uv-text-strong/body/muted/subtle` | same name |
| `$uv-blue/amber/pink/red-bg/fg`, `$uv-danger/warning/purple` | same name |
| `$uv-sand*`, `$uv-hero-existing`, `$uv-starter-*`, `$uv-clock-out`, `$uv-link`, `$uv-warning-bg` | same name |
| `$font-ui` | `--font-sans` (`font-sans`, default) |
| `$radius-sm/md/lg/xl/hero/pill` | `rounded-xl` (12), `rounded-2xl` (16), `rounded-[20px]`, `rounded-card` (24), `rounded-[32px]`, `rounded-full` |
| `$space-n` | Tailwind spacing scale |

Canvas variables are now unique: the duplicates (`uv-green`, `uv-green-2/3/4`, `uv-gray`) were
merged into the `-100/-700/-500/-200` names and deleted. The four `FIX *` screens bind to variables
instead of raw hex. Older exploration frames still use raw hex.

Not in `globals.css` yet: `radius-hero` (use `rounded-[32px]`) and `forest-accent` (unused).

## Changelog

- **FOUNDATIONS v1.1** (2026-12-31): foundation aligned to the built screens (card radius 24, no
  card border, buttons 14/700 at 20 radius, tags 12/700 at 16 radius, tinted secondary button,
  default icon stroke). Duplicate variables merged, new tokens added as variables, FIX screens bound
  to variables.
- **FOUNDATIONS v1** (2026-12-31): initial DESIGN.md from the canvas frame.
