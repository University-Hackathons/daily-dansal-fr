DAILY DANSAL - NEXUS 2026 UI/UX, Round 2 - Team Blind Bandits
=================================================================

Daily Dansal helps food businesses in Colombo-Moratuwa hand over safe surplus
cooked food within its 2-hour safety window. Volunteers already travelling that
way carry it to open-to-all community hubs ("Dansal Points"), where anyone can
receive a meal with dignity, with no account needed.

LIVE PROTOTYPE:  https://daily-dansal.vercel.app/

No login needed. It works on a phone, tablet or laptop. Nothing to install.


FOLLOW ONE DONATION (about 5 minutes)
-------------------------------------
Fastest: on the home page press "Start guided demo", then "Play guided demo".
It walks through every step and moves the demo clock for you.

By hand (switch roles from the sidebar, or "More" on a phone):
 1. Donor (Ruwan, Sunrise Bakery): New listing. Speak, snap or type the food.
 2. See the Safety Clock: cooked time + 2 hours at room temperature (WHO).
 3. "Why this match?" explains which volunteer was chosen and why.
 4. Volunteer (Hashini): accept the offer on her commute.
 5. Volunteer: check in with the code, collect, deliver to the Point.
 6. Host (St. Anne's Hall) > Tonight: check the food, press "Accept & serve".
    Points are released only after this safe-receipt check.
 7. Recipient: /sms shows the plain SMS that Kamala's basic phone receives.
 8. Donor > Impact: meals served and waste avoided, never who ate them.


EXCEPTION SCENARIOS
-------------------
Settings (gear icon, or More > Settings on a phone) > Demo data >
Test scenario > Load scenario:
 2a Unsafe listing        - a food-safety rule blocks a raw-fish listing
 2b No volunteer accepts  - move the clock past 20:08 to see the escalation
 2c Volunteer offline     - accept the offer, then turn "Simulate offline" off
 2d Rejected at the Point - food not accepted: 0 points, notes for everyone


ALSO WORTH A LOOK
-----------------
 /lab            How the simulated AI works (rules you can play with)
 /test           Guided demo and usability testing (tasks, SUS, results)
 /design-system  Tokens, components and contrast ratios
 Settings        English / Sinhala / Tamil, dark mode, high contrast,
                 large text, low-data mode


IMPORTANT
---------
 - All data is synthetic. Every person, business, number and address is
   fictional.
 - The AI is simulated with clear, deterministic rules (no AI service is
   called). Every AI output is labelled "Simulated" and has a "Why?".
 - Food safety is decided by rules, never by AI or points.
 - Frontend only: no backend, no real login, data stays in your browser.


AI TOOLS USED
-------------
Claude Code (Anthropic) for coding assistance. The team reviewed and tested
all changes.

Full details, tech stack and licences: README.md in the code repository.
