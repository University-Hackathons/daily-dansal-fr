# Accessibility, responsive and performance checklist

Quality pass across every route of the Daily Dansal prototype (NEXUS 2026, Round 2). Target: **WCAG 2.2 AA**,
plus our own stricter rule of **44 × 44 px touch targets** on touch layouts.

## How we checked

| Method | What it covers |
| --- | --- |
| **axe-core 4** (WCAG 2.0/2.1/2.2 A + AA and best-practice rules), run on all 27 routes at 1280 px | Labels, names, landmarks, headings, ARIA, list structure, contrast |
| axe contrast rules in **dark**, **high contrast** and **dark + high contrast** modes, 10 key routes | Colour contrast in every theme |
| Script at **360, 768, 1024 and 1440 px** on every route | Horizontal overflow (page wider than the screen) |
| Script at **360 px** on every route | Interactive elements smaller than 44 × 44 px |
| Heading outline script on every route | Exactly one `h1`, no skipped levels |
| Keyboard only (Tab, Shift+Tab, Enter, Escape) | Skip link, focus order, visible focus, dialog/drawer/sheet focus trap and focus return |
| Accessibility tree and DOM inspection | Sidebar and bottom navigation as a screen reader announces them |
| `PerformanceObserver` (layout-shift) at 360 and 1280 px | Cumulative Layout Shift on load |
| Gzipped size of every script each prerendered page loads | First-load JavaScript per route |

Routes covered: `/`, `/auth`, `/auth/register`, `/donor`, `/donor/new`, `/donor/records`, `/donor/records/[id]`,
`/donor/rescue/[id]`, `/donor/impact`, `/donor/impact/[id]`, `/donor/profile`, `/volunteer`, `/volunteer/setup`,
`/volunteer/active`, `/volunteer/active/[id]`, `/volunteer/adopted`, `/volunteer/profile`, `/host`, `/host/broadcast`,
`/host/history`, `/sms`, `/points`, `/community`, `/community/rules`, `/lab`, `/design-system`, `/test`,
`/test/feedback`, `/test/results`.

**Result after fixes:** 0 axe violations on every route in light mode; 0 contrast failures in dark, high contrast
and dark + high contrast; no horizontal overflow at any of the four widths; CLS 0 on the pages measured.

## 1. Accessibility

| Check | Status | What we found → what we did |
| --- | --- | --- |
| Skip to content | Fixed | The link existed and was the first Tab stop, but `<main>` could not take focus, so focus stayed on `<body>`. Every `<main id="main">` now has `tabIndex={-1}` (no outline on the whole page). Enter on the skip link moves focus into the content. |
| Missing labels / names | Fixed | Role switcher had an `aria-label` that didn't contain its visible text (WCAG 2.5.3 Label in Name). Replaced with a visually hidden "Switch role:" prefix; the avatar initials are `aria-hidden`. Form fields, radios and checkboxes were already labelled. |
| Icon-only buttons | Passed | Every icon-only button has an `aria-label` (and a tooltip or `title`); decorative icons are `aria-hidden`. |
| Landmarks | Fixed | Prototype ribbon was outside any landmark: now `role="region"` with its label. Desktop sidebar now `role="navigation"` ("Main navigation"). Sign-in page top bar is now a `<header>`. |
| Heading order | Fixed | Public pages and every app page on phones had **no h1** (the TopBar's h1 was `display: none` below 768 px). The TopBar h1 is now visually hidden instead of removed on phones; page titles are `h1` automatically on public and detail pages (a small `PageHeadingLevel` context from AppShell); sign-in/register titles are `h1`. Fixed skipped levels on the rescue page (Safety Clock heading) and volunteer setup sections. Every route now has exactly one h1 and no skipped levels. |
| Lists | Fixed | The SMS thread put `role="log"` on the `<ol>`, so its items were no longer a list. The live region now wraps the list. |
| Charts | Fixed | Recharts made the (aria-hidden) chart keyboard-focusable: `accessibilityLayer={false}`. The same numbers stay available as a table (screen-reader-only, or a "Show as a table" toggle). A visually hidden table no longer creates an unreachable scroll area. |
| Contrast (light) | Fixed | `--muted-foreground` was 4.34:1 on muted and tinted surfaces. Darkened from `oklch(0.556 0 0)` to `oklch(0.5 0 0)`: now ≥ 4.5:1 everywhere it is used. |
| Contrast (dark) | Fixed | Green `text-primary` links were 2.35–2.6:1 on the dark background. Dark `--primary` is now the lighter brand green with dark text on primary buttons (≈ 8:1). High-contrast modes already passed. |
| Colour-only status | Passed | Status badges always pair an icon with a word; Safety Clock shows minutes and a label; chart data is also in a table. |
| Touch targets ≥ 44 px | Fixed | Footer links, "See the wall", "Back to the community page", the lab's icon-only back link and food selector were under 44 px: now `min-h-11` / `min-w-11`. Switches and slider thumbs already had a 44 px invisible hit area. **Known exception:** the language selector stays at its stock 32 px height (team decision); it still meets the WCAG 2.2 AA minimum of 24 × 24 px (2.5.8). |
| Focus order and visibility | Passed | Desktop: skip link → sidebar (brand, nav, role switcher) → top bar (sidebar toggle, language, notifications, settings) → content → demo clock. Every stop shows the focus ring. |
| Dialogs, drawers, sheets | Passed | Settings dialog, mobile "More" sheet and bottom-sheet drawers trap focus (20+ Tabs stay inside), close on Escape and return focus to the button that opened them. |
| Bottom navigation (phones) | Fixed | Labelled `<nav>` ("Main navigation"), `aria-current="page"` on the current tab, 64 px targets. "More" now has `aria-haspopup="dialog"` and `aria-expanded`. |
| Sidebar (tablet/desktop) | Fixed | Navigation landmark with label, `aria-current` on the active item, tooltips when collapsed to icons. |
| Live regions | Fixed | Toasts: sonner's polite live region. Safety Clock: polite announcement when its state changes. Demo clock: now announces play/pause; jumps are announced by their toast; the minute tick is deliberately silent so screen readers aren't interrupted every minute. |
| Reduced motion | Passed | OS setting, app setting and low-data mode all switch every animation off (`MotionConfig` + CSS); confetti renders nothing. |
| Large text mode | Passed | No horizontal overflow at 360 px with large text on `/`, `/donor`, `/donor/new`, `/host`, `/volunteer/active`, `/sms`, `/test` and `/community`. |
| Alt text | Passed | The only `<img>` is the donor's own photo preview (alt text provided); icons are SVG with `aria-hidden` next to visible text. |
| Language | Passed | `<html lang>` follows the selected language, so screen readers switch voice. |

## 2. Responsive

| Width | Result |
| --- | --- |
| 360 px | No horizontal overflow on any route. Task panel, sticky action bar, demo clock and bottom nav stack without overlapping. |
| 768 px | No overflow; sidebar collapses to an icon rail. |
| 1024 px | No overflow; full sidebar. |
| 1440 px | No overflow; content stays inside `max-w-6xl` / `max-w-7xl`, body text capped with `max-w-prose` (~65 characters). |

Tables (records, host tonight, results, ledger) scroll inside their own container, never the page.

## 3. Internationalisation

- All user-facing strings go through the dictionaries. The last hard-coded strings ("SUS" column, design-system
  annotations) were moved.
- `si` and `ta` now have **every** key (1,625 each after unused keys were removed; 372 were missing and fell back to English). A unit test now
  fails if a key is missing, extra, or has different `{placeholders}` from English.
- Every unverified Sinhala/Tamil string is marked `// TODO verify` and listed in
  [`translations-to-verify.md`](./translations-to-verify.md) for native-speaker review.

## 4. Performance on low-end phones

| Item | Status |
| --- | --- |
| Charts (recharts) | Loaded only when a chart is shown (`next/dynamic`); not in any page's first load. Low-data mode never loads them. |
| html-to-image | Loaded only when "Download image" is pressed. |
| QR code (qrcode.react) | Now loaded only when a check-in code is shown. |
| Confetti | Now loaded on first use (most visits never accept food). |
| Animation engine (motion) | Switched to `LazyMotion` + `m` components: the shared initial chunk went from ~50 KB to ~22 KB gzipped; the rest loads after first paint. |
| Layout shift | CLS 0 on `/`, `/donor`, `/host`, `/sms` at 360 and 1280 px (skeletons reserve space; fonts use `swap`; Sinhala/Tamil fonts only load when those scripts appear). |
| Landing page | Statically prerendered; no images; decorative grid hidden in low-data mode. |
| Low-data mode | Hides images, charts (tables shown instead) and decoration; turns off animation. |
| First-load JS | 420–600 KB gzipped per route, including React/Next (~110 KB) and all three dictionaries (~100 KB). |

**Trade-off we kept:** the Sinhala and Tamil dictionaries (~70 KB gzipped) stay in the main bundle. The SMS preview
and broadcast screens render each message in the *recipient phone's* language, not the screen's, so all languages
must be available synchronously. Splitting the SMS strings into their own small module would allow lazy-loading the
rest; we left that for later rather than risk the demo.

## 5. Add to home screen (PWA basics)

- `app/manifest.ts` → `/manifest.webmanifest`: name, short name, `standalone` display, theme colour `#007a55`
  (the brand green), white background.
- Icons: 192 px and 512 px, a 512 px **maskable** icon (artwork inside the safe zone), a 180 px Apple touch icon and a
  new favicon, all drawn from the app's soup-bowl brand mark.
- iOS: `appleWebApp` metadata sets the home-screen title.
- **No service worker**: all data already lives in `localStorage`, so offline caching would add risk for little gain.

## How to re-check

1. Run `npm run build && npx next start`, open any page, press **Tab** once: "Skip to main content" appears; press
   **Enter**, then Tab again and focus is inside the page content.
2. Settings → **Dark mode** / **High contrast** / **Large text** / **Low-data mode**: text stays readable, charts
   become tables, nothing overflows.
3. Browser dev tools → device toolbar at 360, 768, 1024 and 1440 px: no sideways scrolling.
4. On a phone (Vercel Preview URL): browser menu → **Add to Home screen**; the green soup-bowl icon appears and the app
   opens without browser chrome.
5. `npm run test` includes the dictionary check (every key, same placeholders, in `si` and `ta`).
