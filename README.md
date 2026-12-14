# Daily Dansal

**NEXUS 2026 UI/UX · Round 2 · Team Blind Bandits**

Daily Dansal helps food businesses in the Colombo–Moratuwa corridor hand over safe surplus cooked food within its
2-hour safety window. Volunteers who are already travelling that way carry it to open-to-all community hubs
("Dansal Points"), where anyone can receive a meal with dignity. There's no sign-up and no questions asked, and
recipients only need a basic phone.

This repository is a **frontend-only, high-fidelity, responsive working prototype**.

**Live demo:** https://daily-dansal.vercel.app/

> **No login needed. It works on a phone, tablet or laptop.** Open the link and press **Start guided demo**, or pick a
> role. "Quick demo access" opens each role directly. Nothing needs installing (you can add it to your home screen if you
> like).

---

## The four sides

| Role | Persona (fictional) | Where |
| --- | --- | --- |
| Donor | Ruwan Fernando, Sunrise Bakery, Moratuwa | `/donor` |
| Volunteer | Hashini Perera, undergraduate and Rotaractor, commutes Katubedda ↔ Dehiwala | `/volunteer` |
| Dansal Point host | St. Anne's Hall | `/host` |
| Recipient | Kamala Silva, shared basic phone, SMS only, **no account** | `/sms` (what her phone receives) |

Switch roles any time: the role switcher at the bottom of the sidebar (tablet and laptop), or **More** in the bottom bar
(phone).

## Follow one donation, end to end

**The fastest way:** press **Start guided demo** on the home page, then **Play guided demo**. It walks through every
step below with a short note on each screen and moves the demo clock for you. Use **Next** / **Back** to move along.

**Or by hand:**

1. **Donor: list the food.** Open **Donor → New listing**. Speak, snap or type. A voice note or
   photo becomes a draft (AI simulated), and you confirm when it was cooked and how it was stored.
2. **Safety Clock.** The listing page shows the clock: `safe until = cooked or off-heat time + window for that storage`,
   which is 2 hours at room temperature (WHO Five Keys). Food that has expired is locked and can't be matched.
3. **Match.** On the same page, **Why this match?** explains which volunteer was chosen and why, with each simulated
   score and the reason behind it.
4. **Volunteer: accept.** Switch to **Volunteer**. Hashini sees the offer: the detour on her commute, the pickup time
   and how hard the pickup will be. Press **Accept**.
5. **Volunteer: collect and deliver.** In **Active**, check in at the bakery with the code, tick the short handover
   checklist, then mark it delivered at the Point.
6. **Host: check on arrival.** Switch to **Host → Tonight**. St. Anne's checks time, packaging and how the food looks,
   then presses **Accept & serve**. **Points are released only now.** Food rejected here earns 0 points for everyone.
7. **Recipient: SMS.** Open `/sms`, **What Kamala's basic phone receives**. There's a simple text saying the Point is open,
   with no app, no account and no questions.
8. **Donor: impact feedback.** Switch back to **Donor → Impact**. Ruwan sees meals served at the Point and waste
   avoided, with a thank-you card he can share. It never says who ate them.

Use the **demo clock** (bottom right) to play, pause or jump time, for example to watch the Safety Clock run out.

## Exception scenarios

Load one from **Settings → Demo data → Test scenario → Load scenario**. Settings is the gear in the top bar, or
**More → Settings** on a phone. Loading a scenario resets the demo data and sets the clock back to Friday 20:00.

| Scenario | What happens | What to try |
| --- | --- | --- |
| **1 · Happy path** | One normal donation | Follow the steps above |
| **2a · Unsafe listing** | A raw-fish listing is blocked by the safety rules; buns are waiting for checks | Open **Donor → Home** |
| **2b · No volunteer accepts** | 90 buns that nobody can carry | Move the clock past 20:08 to see the escalation |
| **2c · Volunteer offline** | Hashini's phone has no data | Accept the kottu offer, then switch **Simulate offline** off and watch it go through |
| **2d · Rejected at the Point** | St. Anne's can't accept the buns | Read the notes for the donor and Hashini, and the Assurance Record |

The same scenarios can be picked when starting a usability session at `/test`.

## For reviewers and testers

- **`/lab` (How the simulated AI works):** pick a sample listing and move the clock to watch every rule react: Safety
  Clock, matching scores, pickup difficulty, forecast and screening. The same input always gives the same answer.
- **`/test` (Usability testing):** the guided demo, plus a tester mode with timed tasks, a short SUS questionnaire at
  `/test/feedback` and the results at `/test/results`. Everything stays on the device.
- **`/design-system`:** tokens, type, components and contrast ratios.
- **`/points` and `/community`:** the public list of tonight's open Dansal Points, and the community page with its rules.
- **Settings:** language (English, සිංහල, தமிழ்), dark mode, high contrast, large text, reduced motion and low-data
  mode.

## Synthetic data and simulated AI

- **All data is synthetic.** Every person, business, phone number and address is fictional. The landing page footer
  says so, and every AI output carries a **Simulated** chip.
- **There is no backend.** There's no database, no real authentication, no API keys and no external AI calls. Demo data
  lives in the browser (`localStorage`). The demo sign-in only keeps a name, phone and role on the device, and
  passwords are never stored or sent.
- **The AI is simulated by clear, deterministic rules** in `src/lib/engine/` (pure, unit-tested TypeScript). Every AI
  output in the UI is labelled **Simulated** and has a **Why?** explanation.
- **Food safety is decided by rules, never by AI or points.** Gamification rewards reliability and safety, never volume.
- **Dignity:** recipients have no accounts, no means-testing, and are never named, ranked or photographed.

## Accessibility, languages and performance

- Aims for WCAG 2.2 AA. See [`docs/accessibility-checklist.md`](docs/accessibility-checklist.md) for what was checked
  and fixed.
- English, Sinhala and Tamil. Translations still awaiting a native-speaker check are listed in
  [`docs/translations-to-verify.md`](docs/translations-to-verify.md).
- Built for low-end phones. Charts, the QR code, confetti and image export load only when used, and low-data mode skips
  images and charts.

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

Before submitting changes:

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

## Tech stack and licences

| Package | Used for | Licence |
| --- | --- | --- |
| [Next.js](https://nextjs.org) (React) | App Router framework | MIT |
| [Tailwind CSS](https://tailwindcss.com) | Styling | MIT |
| [shadcn/ui](https://ui.shadcn.com) (Base UI primitives) | UI components | MIT |
| [lucide](https://lucide.dev) (`lucide-react`) | Icons | ISC |
| [sonner](https://sonner.emilkowal.ski) | Toasts | MIT |
| [Formik](https://formik.org) | Forms | Apache-2.0 |
| [Zod](https://zod.dev) | Validation | MIT |
| [Zustand](https://zustand.docs.pmnd.rs) | Client state (persisted to `localStorage`) | MIT |
| [Recharts](https://recharts.org) | Impact charts | MIT |
| [Motion](https://motion.dev) | Small animations (reduced motion respected) | MIT |
| [qrcode.react](https://github.com/zpao/qrcode.react) | QR check-in codes | ISC |
| [html-to-image](https://github.com/bubkoo/html-to-image) | "Download image" for the impact card | MIT |
| [Inter](https://rsms.me/inter/), [Noto Sans Sinhala and Noto Sans Tamil](https://fonts.google.com/noto) | Fonts | SIL Open Font License 1.1 |
| `<TEMPLATE NAME · SOURCE URL · LICENCE>` | UI template for layout, landing sections, sidebar and bottom navigation (restyled with our tokens) | `<LICENCE>` |

Also used: date-fns (MIT) for time and Vitest (MIT) for unit tests.

## AI tools used

- **Claude Code** (Anthropic) was used for coding assistance: writing and refactoring components, unit tests,
  accessibility and performance checks, and documentation. The team reviewed, tested and decided on all changes.
- The product's own "AI" features are **simulated by deterministic rules**. The app makes no calls to any AI service.

## Team

Team Blind Bandits · NEXUS 2026.
