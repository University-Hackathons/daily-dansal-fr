# CLAUDE.md — Daily Dansal (NEXUS 2026 UI/UX, Round 2, Team Blind Bandits)

## What this project is
A **frontend-only, high-fidelity, responsive web application** (a working prototype) of *Daily Dansal*:
a platform that helps food businesses in the Colombo–Moratuwa corridor hand over safe surplus cooked
food within its 2-hour safety window, to volunteers who are already travelling that way, and on to
open-to-all community hubs ("Dansal Points") where anyone can receive food with dignity.

Reviewers open a public Vercel link on **any device** (phone, tablet or laptop). They must be able to
follow **one donation from listing → match → collection → impact feedback**, with no login and no installs.

**This is a real responsive web app, not a phone mock-up.** Never wrap pages in device frames or
simulate a phone screen. Every page must work and look intentional from 360 px to 1440 px+.

## Users (personas, all fictional)
- **Donor — Ruwan Fernando**, owns "Sunrise Bakery", Moratuwa. Busy, protective of his reputation, uses voice notes. Often on his phone at closing time.
- **Volunteer — Hashini Perera**, 21, undergrad and Rotaractor, commutes Katubedda ↔ Dehiwala by scooter. Mostly on her phone.
- **Dansal Point host — St. Anne's Hall** (community hub). Checks food on arrival, serves anyone. Often on a laptop or tablet.
- **Recipient — Kamala Silva**, 61, uses a **shared basic phone with SMS only**. Never needs an app or account. The web app shows her side as an **SMS inbox page** (what her phone receives), not as a phone mock-up.

## Hard rules (never break these)
1. **No backend.** No database, no real auth, no API keys, no external AI calls. All data lives in
   `src/lib/data/*` (seed) and client stores persisted to `localStorage`.
   **Demo login/register** (`/auth`, `/auth/register`, `components/auth/`) is frontend-only: forms
   validate with zod in the browser, then `useSession` (`lib/store/session.ts`) keeps name, phone and
   role on the device. Passwords are never stored or sent. Workspaces are **never gated** behind
   sign-in, and "Quick demo access" buttons open each role directly. Recipients never get an account.
2. **Synthetic data only.** Every person, business, phone number and address is fictional. The disclosure
   lives in the landing page footer ("Prototype with synthetic data. AI features are simulated with rules."),
   the `SimulatedBadge` chips next to every AI output, the README and the report. There is no global bar.
3. **AI is simulated with clear, deterministic rules** in `src/lib/engine/*` (pure TypeScript
   functions, unit-tested). Every AI output shown in the UI has a "Why?" explanation and a "Simulated" label.
4. **Food safety is decided by rules, never by AI or points.** The Safety Clock is
   `safeUntil = cookedOrOffHeatAt + window(storage)`, with room temperature = 2 h (WHO Five Keys).
   An expired listing is locked and cannot be matched.
5. **Gamification rewards reliability and safety, never volume (kg).** Points release only after
   the host confirms safe receipt. Food rejected at the hub = 0 points for everyone.
   **Recipients are never gamified, ranked, photographed or identified.**
6. **Dignity:** no recipient accounts, no means-testing, no recipient names in the UI. Show
   "meals served at the Point", never who ate them.
7. **Accessibility:** WCAG 2.2 AA contrast, every icon has a text label, touch targets ≥ 44 px on
   touch layouts, full keyboard support, visible focus rings, `prefers-reduced-motion` respected,
   large-text mode works.
8. **Language:** all user-facing strings go through the i18n dictionary (`en`, `si`, `ta`).
   No hard-coded UI text in components. If a Sinhala/Tamil translation is not verified, keep the key
   and mark it `// TODO verify` so the team can check it with a native speaker.
9. **Low-end devices and slow networks:** fast first load, low-data mode hides images and charts,
   no heavy libraries without a reason, no map tiles (use the lightweight SVG map component),
   dynamic-import heavy pieces.

## Responsive design rules
- **Mobile-first.** Write base styles for 360 px, then add `sm:` `md:` `lg:` `xl:`.
- Breakpoints: mobile < 768 px · tablet 768–1023 px · desktop ≥ 1024 px.
- **Layout** (already built from the team's shadcn template in `src/components/shared/layout/` —
  reuse it, don't rebuild it):
  - `AppShell`: mobile = top bar + bottom navigation; tablet = collapsible icon sidebar;
    desktop = full sidebar with labels + top bar. Each role passes its own nav items.
  - `PageContainer`: centred, `max-w-6xl`, padding `px-4 sm:px-6 lg:px-8`.
- **Patterns to use:**
  - Lists of records: cards on mobile → table (shadcn Table) on desktop where it helps scanning (host dashboard, records, ledger).
  - Detail pages: stacked on mobile → main column + side panel on desktop (e.g. rescue details + "Why this match?" panel).
  - Overlays: shadcn `Drawer` (bottom sheet) on mobile, `Dialog` or `Sheet` on desktop, via a `useMediaQuery` hook (`ResponsiveDialog` component).
  - Multi-step forms: full-width on mobile, centred card `max-w-2xl` on desktop with the step indicator beside or above.
  - Grids: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
  - Primary actions: sticky bottom action bar on mobile; inline buttons on desktop.
- Comfortable reading width: body text max ~70 characters per line on desktop.
- No horizontal scrolling at any width (except inside tables wrapped in `ScrollArea`).
- Test every feature at **360, 768, 1024 and 1440 px**, and on a real phone via the Vercel Preview URL.

## Stack
- Next.js (App Router, TypeScript, `src/` dir), Tailwind CSS, shadcn/ui
- `sonner` for toasts and feedback, `formik` + `zod` (via `zod-formik-adapter`) for forms
- `zustand` (with `persist`) for client state, `date-fns` for time, `lucide-react` for icons
- `motion` for small animations (always respect reduced motion), `qrcode.react` for QR check-in
- `recharts` via shadcn chart for impact charts, `vitest` for engine and store unit tests
- Fonts: Inter + Noto Sans Sinhala + Noto Sans Tamil via `next/font/google`
- Third-party UI template: <TEMPLATE NAME · SOURCE URL · LICENCE> (used for layout, landing sections,
  sidebar and bottom navigation; restyled with our tokens)

## Folder structure
```
src/
  app/                 # routes: /, /auth, /auth/register, /donor/*, /volunteer/*, /host/*, /sms, /points, /community, /lab, /design-system, /test
  components/
    ui/                # shadcn components (generated, don't hand-edit unless needed)
    auth/              # demo login/register (no API): forms, role picker, quick demo access
    shared/            # layout/, responsive-dialog, badges, svg map, safety clock, stat tile, empty state
    landing/           # landing page sections
    donor/ volunteer/ host/ recipient/ gamification/
  hooks/               # use-media-query, use-demo-now, ...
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
- Use shadcn primitives and the existing layout components before writing custom UI.
- Use `sonner` for every success, warning and error message.
- Use theme tokens (CSS variables) only. Never hard-code hex colours in components.
- Before finishing any task, run: `npm run lint && npm run typecheck && npm run test && npm run build`.
  Fix all errors. Then list the files changed and how to manually test the feature, including what to
  check at mobile and desktop widths.
- Do **not** run git commands that commit, merge or push. The team handles branching.