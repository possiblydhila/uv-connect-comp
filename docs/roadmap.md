# Roadmap

Cross-feature backlog. Feature-specific items live in each feature README.

## Next up

- [ ] Real Google Workspace SSO behind `authenticate()` (login UI, session and route guard are done, see [auth-flow](auth-flow.md))
- [ ] Auth follow-ups: session-expired message, return-to-page after login, display user from session
- [ ] API layer + TanStack Query; MSW for local mocks
- [ ] Responsiveness
- [ ] Notifications panel (bell is a stub)
- [ ] Account menu: profile and settings (Sign out is done)
- [ ] Tests: Vitest for data/matchers, Playwright for the two persona flows without screenshoting just play around in the browser
- [ ] Deploy preview on Vercel

## Done

- [x] Project scaffold, design tokens, shared primitives
- [x] App shell with both nav modes
- [x] Home (new joiner + existing employee)
- [x] UV Assistant (new joiner + existing employee)
- [x] Login: mock Google SSO, signed session, route guard, sign-out
