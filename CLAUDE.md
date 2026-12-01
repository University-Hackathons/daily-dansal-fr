# CLAUDE.md — Daily Dansal (NEXUS 2026 UI/UX, Round 2, Team Blind Bandits)

## What this project is
A **frontend-only, high-fidelity interactive prototype** of *Daily Dansal*: a platform that helps
food businesses in the Colombo–Moratuwa corridor hand over safe surplus cooked food within its
2-hour safety window, to volunteers who are already travelling that way, and on to open-to-all
community hubs ("Dansal Points") where anyone can receive food with dignity.

It is judged by reviewers who open a public Vercel link on a phone or laptop. They must be able to
follow **one donation from listing → match → collection → impact feedback**, with no login and no installs.

## Users (personas, all fictional)
- **Donor — Ruwan Fernando**, owns "Sunrise Bakery", Moratuwa. Busy, protective of his reputation, uses voice notes.
- **Volunteer — Hashini Perera**, 21, undergrad and Rotaractor, commutes Katubedda ↔ Dehiwala by scooter.
- **Dansal Point host — St. Anne's Hall** (community hub). Checks food on arrival, serves anyone.
- **Recipient — Kamala Silva**, 61, uses a **shared basic phone with SMS only**. Never needs an app or account.

## Hard rules (never break these)
1. **No backend.** No database, no auth, no API keys, no external AI calls. All data lives in
   `src/lib/data/*` (seed) and a client store persisted to `localStorage`.
2. **Synthetic data only.** Every person, business, phone number and address is fictional. Show the
   persistent "Prototype · synthetic data · AI simulated" badge.
3. **AI is simulated with clear, deterministic rules** in `src/lib/engine/*` (pure TypeScript
   functions, unit-tested). Every AI output shown in the UI must have a "Why?" explanation and a
   "Simulated" label.
4. **Food safety is decided by rules, never by AI or points.** The Safety Clock is
   `safeUntil = cookedOrOffHeatAt + window(storage)`, with room temperature = 2 h (WHO Five Keys).
   An expired listing is locked and cannot be matched.
5. **Gamification rewards reliability and safety, never volume (kg).** Points release only after
   the host confirms safe receipt. Food rejected at the hub = 0 points for everyone.
   **Recipients are never gamified, ranked, photographed or identified.**
6. **Dignity:** no recipient accounts, no means-testing, no recipient names in the UI. Show
   "meals served at the Point", never who ate them.
7. **Accessibility:** WCAG 2.2 AA contrast, every icon has a text label, touch targets ≥ 44 px,
   full keyboard support, `prefers-reduced-motion` respected, large-text mode works.
8. **Language:** all user-facing strings go through the i18n dictionary (`en`, `si`, `ta`).
   No hard-coded UI text in components. If a Sinhala/Tamil translation is not verified, keep the key
   and mark it `// TODO verify` so the team can check it with a native speaker.
9. **Low-end devices:** mobile-first (360 px wide), low-data mode hides images, no heavy libraries
   without a reason, no map tiles (use the lightweight SVG map component).

## Stack
- Next.js (App Router, TypeScript, `src/` dir), Tailwind CSS, shadcn/ui
- `sonner` for toasts and feedback, `formik` + `zod` (via `zod-formik-adapter`) for forms
- `zustand` (with `persist`) for client state, `date-fns` for time, `lucide-react` for icons
- `motion` for small animations (always respect reduced motion), `qrcode.react` for QR check-in
- `recharts` via shadcn chart for impact charts, `vitest` for engine unit tests
- Fonts: Inter + Noto Sans Sinhala + Noto Sans Tamil via `next/font/google`

## Folder structure
```
src/
  app/                 # routes: /, /donor/*, /volunteer/*, /host/*, /sms, /community, /lab, /design-system, /test
  components/
    ui/                # shadcn components (generated, don't hand-edit unless needed)
    shared/            # app shell, role switcher, phone frame, badges, svg map, safety clock
    donor/ volunteer/ host/ recipient/ gamification/
  lib/
    data/              # synthetic seed data (donors, volunteers, points, missions, teams)
    engine/            # simulated AI + rules: safety.ts, matching.ts, difficulty.ts, forecast.ts, screening.ts, points.ts
    store/             # zustand stores and the rescue state machine
    i18n/              # dictionaries en.ts si.ts ta.ts + useT() hook
    validation/        # zod schemas
    utils.ts
```

## Conventions
- Components: function components, named exports, typed props, no `any`.
- Business logic stays in `lib/engine` and `lib/store`; components only render and dispatch.
- Use shadcn primitives before writing custom UI. Use `sonner` for every success, warning and error.
- Use theme tokens (CSS variables) only. Never hard-code hex colours in components.
- Before finishing any task, run: `npm run lint && npm run typecheck && npm run test && npm run build`.
  Fix all errors. Then list the files changed and how to manually test the feature.
- Do **not** run git commands that commit, merge or push. The team handles branching.
