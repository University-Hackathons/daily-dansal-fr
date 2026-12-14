# Daily Dansal — Round 2 Technical Report

NEXUS 2026 UI/UX Challenge · Team Blind Bandits · Live prototype: [daily-dansal.vercel.app](https://daily-dansal.vercel.app/) (no login) · Code: [github.com/University-Hackathons/daily-dansal-fr](https://github.com/University-Hackathons/daily-dansal-fr)

> Editable copy of `report.html` (the print version, exported as `NEXUS_UIUX_BLIND_BANDITS_R2_Report.pdf`). Keep both in step.

A responsive web app that helps food businesses hand over safe surplus cooked food within its two-hour safety window, to volunteers already travelling that way, and on to open-to-all community hubs (“Dansal Points”). Labels used below: **Simulated** = simulated by rules on synthetic data · **Rule** = fixed safety or fairness rule · **Assumption** = not yet validated. Prototype numbers are not real-world impact.

## 1. Problem and validation

**The problem.** About one-fifth of food available to consumers is wasted worldwide [1]; each Sri Lankan household member wastes about 76 kg a year [2]. Sri Lanka wastes about 3,955 t of food a day, over half of all solid waste [4], and Colombo’s restaurants discard about 110 t a day [5]. At the same time, 24% of households were food insecure in January 2026, up from 16% in December 2024 [8]. We focus on **cooked and bakery surplus at closing time (about 8–10 pm) in the Colombo–Moratuwa corridor**: the largest commercial waste stream in Colombo [5] and the one with the tightest clock, because cooked food should not sit at room temperature for more than 2 hours [15].

**Root causes (secondary evidence).** The causes below come from published research and reports (cited in each row), not from our own users.

| Group | Symptom | Root cause | Evidence |
|---|---|---|---|
| Donors (food businesses) | Edible food binned at closing; hotels ban sharing | Giving is slower and riskier than binning: nobody turns up reliably, there is no record after handover, and no hygiene standard for redistributed food lets donors prove they acted safely. | [3] [6] [7] [18] |
| Volunteers | 100+ register, about 30 stay active | Tasks clash with study and work; pickup difficulty is unknown in advance; too many requests cause fatigue. | [3] [11] [12] |
| Recipients | People in need do not come forward; food arrives unpredictably | Anticipated stigma of being seen and judged [13] [14]; about 40% of Sri Lankans are offline [9] [10], so app-only alerts miss them. | [3] [9]–[14] |
| Dansal Point hosts | Cannot plan servings or check food | Arrivals are unannounced and food comes with no cooked time or allergen record. **Assumption** | — |

**Validation since Round 1.** We planned interviews with food-business owners, a volunteer survey and a Dansal Point visit, but did not complete them within the two-week build. No primary user research has been done yet: the personas (Ruwan, Hashini, Kamala, St. Anne’s Hall) are still proto-personas built from [3]–[14]. This is our main limitation, and it is the first step of our build path (section 5).

## 2. Solution and design

**Core flow.** One donation moves through six steps, each a screen in the prototype; every exception has its own branch and screen.

```
1 List ──▶ 2 Safety Clock ──▶ 3 Match ──▶ 4 Pickup ──▶ 5 Host check ──▶ 6 Impact
voice/photo   cooked + 2 h      volunteer    QR check-in,    safe → points     meals served, SMS
→ draft       (room temp)       + Point      checklist
   ┆              ┆                ┆              ┆                ┆
2a Unsafe      Expired:         2b No volunteer: 2c Volunteer     2d Rejected at Point:
listing:       listing locks;   offer lapses in  offline: action  0 points for everyone;
screening      can never be     10 min; <45 min  queued on the    kind note + review,
blocks or asks matched          left: host + 3   phone, sent on   no blame
a host to                       volunteers at    reconnect; SMS
check; suggests                 once             fallback shown
compost/feed
```

| Donor quick list · phone | Host dashboard (“Tonight”) · desktop |
|---|---|
| ![Donor quick list on a phone](images/donor-quick-list-mobile.png) | ![Host dashboard on desktop](images/host-dashboard-desktop.png) |

### Design system

| Element | Decision (from `globals.css`, `layout.tsx` and the `/design-system` page) |
|---|---|
| Colour tokens | primary #007a55 (text #ecfdf5, 5.09:1) · foreground #0a0a0a on #ffffff (19.8:1) · muted text #636363 (6.01:1 on white) · success #10703a · warning #fbc031 (dark text, 10.9:1) · danger #c2191c (6.09:1) · border #e5e5e5. Tokens are OKLCH CSS variables; components never hard-code colours. Dark and high-contrast themes redefine the same tokens. |
| Typography | Inter; Noto Sans Sinhala and Noto Sans Tamil, loaded only when those scripts appear. Body 16 px, page titles 24–30 px; large-text mode scales the UI. |
| Components | shadcn/ui on Base UI primitives, plus our own: Safety Clock, status and *Simulated* badges, “Why?” explanations, ResponsiveDialog (bottom sheet on phones, dialog on desktop), empty states, stat tiles, a lightweight SVG map (no map tiles), sonner toasts. |
| Responsive layout | Mobile-first. Mobile <768 px: top bar + bottom navigation, sticky action bar. Tablet 768–1023 px: icon sidebar. Desktop ≥1024 px: full sidebar. Lists are cards on phones and tables on desktop; detail pages add a side panel (e.g. “Why this match?”). Checked at 360, 768, 1024 and 1440 px with no horizontal overflow. |

### Key design decisions

- **Accessibility (WCAG 2.2 AA):** zero axe-core violations on the 27 routes scanned, no contrast failures in dark or high-contrast modes; labelled icons; touch targets ≥44 px (the language selector is 32 px, above the 24 px AA minimum); skip link, visible focus, focus traps, live regions, reduced motion.
- **Language:** English, Sinhala and Tamil, 1,625 keys in each dictionary; a unit test fails if a key or placeholder is missing. Sinhala/Tamil SMS are kept short because Unicode SMS hold 70 characters, not 160.
- **Low-end phones:** low-data mode hides images and charts (tables instead) and stops animation; heavy parts load only when used; layout shift (CLS) 0 on the four pages measured; installable to the home screen.
- **Dignity:** like a dansala, which serves anyone who walks up [16] [17], recipients have no account, give no ID and are never named, ranked or photographed. Kamala’s side is the SMS her shared basic phone receives; she can reply `BATH 4` to signal anonymous demand. Impact shows “meals served at the Point”, never who ate.

## 3. AI and gamification

All AI in the prototype is **simulated with deterministic, unit-tested rules on synthetic data** (`src/lib/engine/*`): the same input always gives the same answer, every output carries a **Simulated** label and a “Why?” explanation, and `/lab` lets reviewers change inputs and watch each rule react. Numbers below are read from the code.

**Where a simple rule is better than AI**

- **Food safety:** the clock and screening must be predictable and explainable; a model’s “probably fine” is not enough [15].
- **Recipient eligibility:** anyone at a Point is served; no scoring or ranking of need, which risks bias and stigma [13].
- **Notification caps:** each volunteer’s weekly cap (3–8 in the demo data) and quiet hours (11 pm–7 am by default) are hard limits, because over-asking drives drop-out [12].

**What a production version would need**

- Speech-to-text for Sinhala, Tamil and English, and a vision model, to fill the listing draft (still confirmed by the donor).
- Real road travel times and live availability for matching; matching weights tuned on logged outcomes.
- Difficulty and forecast models trained only once several weeks of real rescue data exist per donor; rules stay as the fallback.
- Human review of flagged listings and of every rejection.

| Feature | What it does (rule in the prototype) | Data it needs | What the user sees | Limits & risks → mitigation |
|---|---|---|---|---|
| **Smart listing draft** (Simulated) | Keyword rules turn a voice note, photo or text into items, portions and allergens. Items named in the text, else the donor’s usual items; portions from a number in the text (1–200), else tonight’s forecast, else 10; allergens from a recipe table plus words. | Description, donor type, forecast | Donor “Quick list”: a draft card to edit and confirm | Can misread food → it only drafts; the donor must confirm allergens before listing. |
| **Safety Clock** (Rule, not AI) | safeUntil = cooked/off-heat time + 2 h at room temperature [15]; 4 h hot-held and 24 h refrigerated (Assumption). “Hurry” under 45 min; at 0 the listing locks. | Cooked time, storage | Countdown on donor, volunteer and host screens | Depends on an honest cooked time → host checks on arrival; locked listings cannot be matched. |
| **Matching** (Simulated) | Filters: not expired, volunteer available, capacity fits, arrives ≥15 min before safeUntil, Point open, weekly notification cap not reached. Score /100: time margin 35 (full at 90 min), detour 25 (zero at ≥30 min), capacity 15, Point demand 15, dietary fit 10; −10 after 3+ offers today. Speeds 4.5–25 km/h plus 10 min handling (Assumption). | Saved route, vehicle, capacity, availability; Point hours, SMS demand, dietary needs | Volunteer mission card; donor “Why this match?” panel with each factor’s points | Unfair or wrong matches → fairness penalty, decline is always free, host can collect; an unanswered offer lapses after 10 min; under 45 min left the host and 3 volunteers are asked at once. |
| **Difficulty prediction** (Simulated) | New donor (<3 past rescues) shown as such. Heavy if >60 portions or average handover >15 min; moderate if >25 portions, >10 min wait or hot-held food; otherwise easy. Shown with reasons, as volunteers want [11]. | Portions, storage, donor history | “Easy / Moderate / Heavy / New donor” chip on the offer | Little history → no guess for new donors. |
| **Surplus forecast** (Simulated) | Same weekday over the past 8 weeks (ordinary days only): mean ± 1 SD, ×1.3 on poya days, ×0.8 when rainy. | Past surplus, poya calendar, rain | Donor 4 pm card: “Likely 25–28 portions”, hold a volunteer | Could push over-production → shown as a range; it only books a volunteer, never asks donors to cook more. |
| **Listing screening** (Rule) | Blocks expired food and raw meat/fish at room temperature. Flags for a human check: dairy/egg at room temperature >60 min, >100 portions, allergens not confirmed. | Listing fields, time | Donor “can’t share / needs a check” card with alternatives; ⚠ for the host | Cannot judge freshness → it can only block or flag, never approve. |
| **Points & anti-gaming** (Rule) | Volunteer 20 + 10 on time; donor 10 + 5 on time; cap 100 per day. Released only after the host confirms safe receipt; rejected or cancelled = 0 for everyone. Weight (kg) is ignored. | Rescue outcome, on-time flag | Points panel and ledger with reasons | Gaming by volume → no kg reward, daily cap, QR check-in at both ends. |
| **Kept-promise streaks** | +1 per host-confirmed on-time mission; a no-show after accepting resets it. Declining never counts; up to 2 exam/holiday weeks frozen per month. | Mission outcomes | Volunteer profile | Pressure → freezes, private by default. |
| **Badges** | Safe Starter (5/5 food-safety quiz), Cold-Chain Keeper (5 full-checklist handovers), Clock Beater (5 deliveries with ≥30 min left), Zero-Waste Week (donor rescues on 5 days in a week). | Checklists, quiz, times | Badge shelf on profiles | Only from verified steps, never self-reported or kg. |
| **Neighbourhood missions** | Monthly area goal in host-confirmed safe meals (demo: Katubedda 1,000; synthetic). | Confirmed meals by area | Community page progress | No penalty for missing; never kg. |
| **Team league** | Teams ranked by on-time completion rate per active member (≥3 missions in the monthly season). | Team missions | Community league table | Big teams can’t win on numbers; no individual ranking. |
| **Impact cards** | Meals served (counted by the host); food saved = meals × 0.35 kg (Assumption); CO₂e = kg × 2.5 (Assumption). | Host-entered meals | Shareable donor card, opt-in Zero-Waste Wall | Estimates labelled with the method; no “top donor by kg”. |

## 4. Prototype and testing

**What was built.** A Next.js web app with 29 routes, 360 px to 1440 px+. **Donor:** quick list, rescue detail with Safety Clock and “Why this match?”, records with an Assurance Record, impact cards. **Volunteer:** route setup, offers, active mission with QR check-in and handover checklist, adopted slots, streak and badges. **Host:** tonight’s arrivals and arrival check, SMS broadcast, history. **Recipient:** `/sms`, what Kamala’s phone receives. Also public Points and community pages, `/lab` (the simulated AI, live), `/test` (guided demo, tester mode), `/design-system` and a demo clock. 322 unit tests cover the engine and stores.

**How to open it.** [daily-dansal.vercel.app](https://daily-dansal.vercel.app/) on any phone, tablet or laptop, with no login or install. “Start guided demo” follows one donation; Settings → Demo data loads each exception scenario.

### Testing status and test plan

**We have not yet run usability tests with external participants.** What we did instead are **internal checks, not usability testing**:

- **Team walkthroughs:** the team walked through the full journey and each exception scenario at phone and laptop widths.
- **Automated unit tests:** 322 tests in 35 files, all passing (Vitest). They include safety rules (17), matching (18), points (6) and the rescue state machine with its exception paths (52).
- **Accessibility checks:** axe-core on 27 routes, keyboard and focus checks, contrast in every theme, and overflow checks at four widths (`docs/accessibility-checklist.md`).

| Test plan | Tasks | Participants (3–5 per scenario) |
|---|---|---|
| **Scenario 1 · Normal** | List surplus → accept the match → collect and deliver → host confirms safe → find the impact card | A food-business owner, student volunteers, a Dansal Point host, and an older adult for the SMS page |
| **Scenario 2 · Exceptions** | Unsafe listing (find why it is blocked) · no volunteer (ask for help, host collects) · volunteer offline (accept, reconnect) | (same mix as Scenario 1) |

**Measures:** task completion, time on task, errors (invalid submits and wrong pages), “I’m stuck” presses and the SUS questionnaire. All of these are captured by the built-in `/test` page and its CSV export; `docs/report/compute-metrics.mjs` turns the CSVs into summary tables.

**Honest limitations.** No backend: data stays in the browser (`localStorage`) and does not sync between devices. AI is simulated with rules; matching uses grid distances, not roads. No real SMS gateway (an inbox page shows the SMS). Demo sign-in only. 1,600 Sinhala/Tamil strings await a native speaker. **No primary user research yet, and no usability testing with external participants yet.**

## 5. Feasibility and impact

| KPI | Baseline | Target (pilot, 3 months) | Source or assumption |
|---|---|---|---|
| Share of listed portions served safely (host-confirmed) | Unknown (Assumption — to be validated) | ≥70% (Assumption) | Measured in the pilot from host confirmations |
| Volunteer 30-day retention | ~30 of 100+ registered active (≈30%) | ≥50% (Assumption) | Baseline from a Colombo food-rescue group [3] |
| Median time from listing to handover at the Point | Unknown (Assumption — to be validated) | ≤60 min (Assumption) | Must stay well inside the 2 h room-temperature window [15] |
| Safety Clock breaches (food served after safeUntil) | Not recorded today (Assumption — to be validated) | 0 | Rule: expired listings lock and cannot be matched |

**Build path.** (1) **Research:** interviews with 5 food-business owners and 2 Dansal Point hosts, plus a volunteer survey. (2) **Usability testing** of both scenarios with the `/test` tool. (3) **Iterate** on what we learn. (4) **Pilot:** 3–5 donors and 1 Dansal Point in the corridor, with manual review of every rescue. (5) **Production:** a backend with real accounts, a real SMS gateway, road travel times and audit logs. (6) **Models:** train difficulty, forecast and listing-draft models only once enough real data exists; the rules stay as the safe fallback.

| Risk | Mitigation |
|---|---|
| Food safety | Rule-based clock and screening; host check on arrival; points only after safe receipt; Safe Starter food-safety quiz; unsafe food is never pushed to people. |
| Liability | The Assurance Record is evidence of care, not a legal shield; we would seek legal advice and agree terms with each Point before a pilot. |
| Volunteer no-shows | Offers time out after 10 min; escalation to the host and 3 volunteers under 45 min; adopted slots; streak freezes instead of pressure. |
| Data privacy | Recipients are never identified; volunteer location only during a mission, routes kept coarse; collect the minimum and publish only hub addresses. |

## 6. Disclosures

**Libraries (versions from `package.json`, licences from each package):** Next.js 16.4.6, React 19.3.0, shadcn/ui CLI 4.23.1, Base UI 1.9.0, Tailwind CSS 4.3.3, tw-animate-css 1.4.0, cn 0.5.2, sonner 2.0.8, zod 4.6.7, zod-formik-adapter 2.1.0, zustand 5.1.0, date-fns 4.4.0, recharts 3.8.0, motion 14.14.0, html-to-image 1.11.13 — all MIT; Formik 2.4.9 and class-variance-authority 0.7.1 — Apache-2.0; lucide-react 1.85.0 (icons) and qrcode.react 4.2.0 — ISC. Development: TypeScript 5.9.3 (Apache-2.0); Vitest 5.1.2, ESLint 9 (MIT). **Fonts:** Inter, Noto Sans Sinhala, Noto Sans Tamil (SIL Open Font License 1.1). **Datasets:** none; all people, businesses, phone numbers, addresses and figures in the app are synthetic. **AI tools:** Claude and Claude Code (Anthropic) were used for coding assistance, research support and drafting; the team reviewed all of it and can explain every part. The app itself calls no AI service.

**Team roles:** **O.P.N.Y.K Bandara** — technical lead: app architecture, simulated-AI engine and rescue state machine, unit tests. **M.T.N.S Perera** — UX/UI lead: design system, responsive layouts, accessibility, Sinhala/Tamil language support. **M.J.H Pinto** — research and product lead: problem research and references, gamification design, test plan, report and demo.

**Privacy:** no real personal data is collected or used; there is no backend; demo data stays in the browser’s `localStorage` and the demo sign-in never stores or sends a password; recipients are never identified, tracked, ranked or photographed.

---

## References

1. UNEP (2024). *Food Waste Index Report 2024.* Nairobi. https://www.unep.org/resources/publication/food-waste-index-report-2024
2. The Business Standard (2024). “A Bangladeshi wastes 82kg of food a year at home…”, reporting UNEP FWI 2024 (Sri Lanka 76 kg/capita/yr household food waste). https://www.tbsnews.net/node/817246
3. Aloysius, N. & Ananda, J. (2023). A circular economy approach to food security and poverty: a case study in food rescue in Sri Lanka. *Circular Economy and Sustainability*, 3(4), 1919–1940. https://doi.org/10.1007/s43615-023-00255-4
4. Jayathilake, N., Aheeyar, M., Wickramasinghe, N., Bucatariu, C. & Drechsel, P. (2022). *Case studies on food waste quantification, characterization, and identification of prevention and reduction options in Colombo, Sri Lanka.* FAO & IWMI. https://openknowledge.fao.org/items/f5a8d4b2-a164-43b7-b658-bf2d5aa1be52
5. RUAF / IWMI (2019). *Food Waste Management in City Region Food System — Policy brief: Colombo.* https://ruaf.org/assets/2019/12/Policy-brief-on-food-waste-Colombo.pdf
6. Reitemeier, M., Aheeyar, M. & Drechsel, P. (2021). Perceptions of food waste reduction in Sri Lanka’s commercial capital, Colombo. *Sustainability*, 13(2), 838. https://www.mdpi.com/2071-1050/13/2/838
7. Wickrama Arachchi, K. R. & Saari, A.-K. (2025). *Surplus food redistribution in Sri Lanka: bridging gaps through technology and policy reform.* Energiaa, VAMK. http://urn.fi/URN:NBN:fi-fe2025082284039
8. World Food Programme (2026). *Sri Lanka Food Security Monitoring: January 2026.* https://docs.wfp.org/api/documents/WFP-0000172571/download/
9. DataReportal / Kepios (2026). *Digital 2026: Sri Lanka.* https://datareportal.com/reports/digital-2026-sri-lanka
10. Daily Mirror (2026). “40.3 per cent of Sri Lankans still ‘offline’ in 2025.” https://www.dailymirror.lk/front-page/40-3-per-cent-of-Sri-Lankans-still-offline-in-2025/238-331925
11. Shi, Z. R. et al. (2024). Predicting and presenting task difficulty for crowdsourcing food rescue platforms. *Proc. ACM Web Conference (WWW ’24).* https://ryanzshi.github.io/assets/papers/WWW-24.pdf
12. Manshadi, V. & Rodilitz, S. (2020–22). Online policies for efficient volunteer crowdsourcing (arXiv:2002.08474); Commitment on volunteer crowdsourcing platforms (arXiv:2005.10731); summary in UCLA Anderson Review, “How nonprofits can better engage volunteers.” https://anderson-review.ucla.edu/how-nonprofits-can-better-engage-volunteers
13. Healthy Eating Research (2025). “How stigma impacts participant experiences with food security programs.” https://healthyeatingresearch.org/2025/12/how-stigma-impacts-participant-experiences-with-food-security-programs/
14. Penn State CECD. *PA Emergency Food and Poverty Research Brief No. 9.* https://aese.psu.edu/research/centers/cecd/publications/food-systems-transformation-research/pa-emergency-food-and-poverty-research-briefs/psu-cecd_policy-brief_foodsystems_-9.pdf
15. World Health Organization. *Five Keys to Safer Food.* https://www.afro.who.int/sites/default/files/2017-06/fan_5keys_en%20%282%29.pdf
16. Lakpura. “Vesak Dansal.” https://lakpura.com/pages/vesak-dansal
17. University of Bristol, Centre for Buddhist Studies. “Food for All.” https://bristol.ac.uk/religion/buddhist-centre/projects/cosmology-in-food/films/food-for-all
18. Sunday Times (2022). “Reduce at source to cut food waste.” https://www.sundaytimes.lk/220619/news/reduce-at-source-to-cut-food-waste-486338.html
