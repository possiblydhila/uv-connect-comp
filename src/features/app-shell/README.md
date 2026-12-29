# App shell

Navigation, page frame and the prototype persona switch. Wraps every page via
`src/app/(portal)/layout.tsx`.

## Design source

`uv-ai.pen`: `Side Nav Expanded` and `Side Nav Collapsed` (inside the `FIX HOMEPAGE *` and
`FIX ASSISTANT PAGE *` frames), `Flyout Submenu`, `Top Bar`.

## What it does

- **Two nav modes.** Expanded (280px, accordion submenus) and collapsed rail (84px, hover/focus
  flyouts for groups, tooltips for single items).
- **Default mode follows the design:** expanded only on the new joiner's Home; collapsed everywhere
  else. The toggle overrides it until the page reloads.
- **Nav registry** (`nav.config.ts`): one array drives both modes. Add a tool = add an entry + route.
- **Active state** comes from the URL; a group is active when any child is.
- **TopBar**: optional title slot, optional clock-in widget (Home), notification bell.
- **Clock widget**: toggles clocked in/out and stamps the current time (local state only).
- **Persona switch** (`PrototypeToolbar` + `actions.ts`): prototype-only; sets the `uv_persona` cookie.

## Files

| File | Role |
| --- | --- |
| `nav.config.ts` | Nav registry, active-path helpers |
| `components/AppShell.tsx` | Client shell: nav collapse state, renders sidebar + page |
| `components/Sidebar.tsx` | `ExpandedNav` and `Rail` (with flyouts) |
| `components/TopBar.tsx`, `ClockWidget.tsx` | Page header pieces |
| `components/PrototypeToolbar.tsx`, `actions.ts` | Persona switcher (remove with auth) |

## Deviations from the design

- The active page gets the green highlight. The design shows "Work and tasks" highlighted on Home
  only because its submenu is open in that frame.
- The collapsed rail always shows the user avatar at the bottom (only Home shows it in the design).
- Submenus for "Payroll and benefits" and "Recognition and rewards" are **placeholder items**; the
  design only shows a chevron.

## Known limits

- Sidebar is sticky at viewport height; on windows shorter than ~760px the collapsed rail clips.
- No keyboard arrow-key navigation inside flyouts (Tab works).
- Account menu and notifications are visual stubs.

## Status / Next

- [x] Both nav modes, flyouts, accordion, active states
- [ ] Account menu (profile, sign out)
- [ ] Notifications panel
- [ ] Permission-filtered nav
- [ ] Mobile drawer (design has "Nav F" exploration)
