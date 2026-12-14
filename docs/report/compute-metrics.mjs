#!/usr/bin/env node
/**
 * Usability metrics for the Round 2 report (section 4).
 *
 * Input: every *.csv in docs/report-inputs/testing/, exported from the app's
 * /test/results page ("Download CSV"). One row per task attempt, columns:
 * session_id, participant, tester_role, device, scenario, task, started_at,
 * ended_at, duration_s, completed, outcome, invalid_submits, wrong_pages,
 * stuck_presses, ease_1_5, sus_score, confusing, liked.
 *
 * Method (also stated in the report):
 *  - Scenario 1 = "normal" (tasks T1–T5, one donation end to end).
 *    Scenario 2 = the exception scenarios (unsafe_listing, no_volunteer,
 *    offline_volunteer; tasks E1–E3).
 *  - Completion rate = completed attempts / attempts started or reached.
 *  - Time = duration_s of completed attempts only; mean and median, 0 dp.
 *  - Errors = invalid_submits + wrong_pages, per attempt (mean, 1 dp).
 *  - "Stuck" = presses of the "I'm stuck" button (total and per attempt).
 *  - SUS = one score per session (sessions that finished the questionnaire),
 *    mean and median, 1 dp. Ease (1–5) the same way.
 *  - Duplicate session_ids across files are counted once.
 *
 * Run: node docs/report/compute-metrics.mjs
 *      (TESTING_DIR=/other/folder node … reads CSVs from another folder)
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIR = process.env.TESTING_DIR ?? join(import.meta.dirname, "..", "report-inputs", "testing");

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const fmt = (x, dp = 0) => (x === null ? "–" : x.toFixed(dp));
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}% (${a}/${b})` : "–");

if (!existsSync(DIR) || !readdirSync(DIR).some((f) => f.endsWith(".csv"))) {
  console.log(`No CSV files in ${DIR}. Export them from /test/results and run again.`);
  process.exit(0);
}

const seen = new Set();
const rows = [];
for (const file of readdirSync(DIR).filter((f) => f.endsWith(".csv")).sort()) {
  const fileRows = parseCsv(readFileSync(join(DIR, file), "utf8"));
  const sessions = new Set(fileRows.map((r) => r.session_id));
  for (const r of fileRows) if (!seen.has(r.session_id)) rows.push(r);
  sessions.forEach((s) => seen.add(s));
}

const group = (r) => (r.scenario === "normal" ? "Scenario 1 (normal)" : "Scenario 2 (exceptions)");
const attempted = (r) => r.outcome !== "not_reached" || r.completed === "y";

function summarise(label, list) {
  const tried = list.filter(attempted);
  const done = tried.filter((r) => r.completed === "y");
  const times = done.map((r) => Number(r.duration_s)).filter(Number.isFinite);
  const errors = tried.map((r) => Number(r.invalid_submits || 0) + Number(r.wrong_pages || 0));
  const stuck = tried.map((r) => Number(r.stuck_presses || 0));
  const people = new Set(list.map((r) => r.participant));
  return `| ${label} | ${people.size} | ${pct(done.length, tried.length)} | ${fmt(mean(times))} | ${fmt(median(times))} | ${fmt(mean(errors), 1)} | ${stuck.reduce((a, b) => a + b, 0)} |`;
}

console.log("Participants (code · role · device · scenarios):");
const byParticipant = new Map();
for (const r of rows) {
  const p = byParticipant.get(r.participant) ?? { role: r.tester_role, device: r.device, scenarios: new Set() };
  p.scenarios.add(r.scenario);
  byParticipant.set(r.participant, p);
}
for (const [code, p] of byParticipant) console.log(`- ${code} · ${p.role} · ${p.device} · ${[...p.scenarios].join(", ")}`);

const header = "| Group / task | Participants | Completion | Mean time (s) | Median time (s) | Errors per attempt | Stuck presses |\n|---|---|---|---|---|---|---|";
console.log("\nBy scenario:\n" + header);
for (const g of [...new Set(rows.map(group))].sort()) console.log(summarise(g, rows.filter((r) => group(r) === g)));

console.log("\nBy task:\n" + header);
const tasks = [...new Set(rows.map((r) => `${r.scenario} ${r.task}`))].sort();
for (const t of tasks) console.log(summarise(t, rows.filter((r) => `${r.scenario} ${r.task}` === t)));

const sessions = new Map();
for (const r of rows) sessions.set(r.session_id, r);
const sus = [...sessions.values()].map((r) => Number(r.sus_score)).filter((x) => isScore(x));
const ease = [...sessions.values()].map((r) => Number(r.ease_1_5)).filter((x) => isScore(x));
function isScore(x) { return Number.isFinite(x) && x > 0; }
console.log(`\nSessions: ${sessions.size}`);
console.log(`SUS (n=${sus.length}): mean ${fmt(mean(sus), 1)}, median ${fmt(median(sus), 1)}`);
console.log(`Ease 1–5 (n=${ease.length}): mean ${fmt(mean(ease), 1)}, median ${fmt(median(ease), 1)}`);

console.log("\nWhat confused people / what they liked (verbatim, one per session):");
for (const r of sessions.values()) {
  if (r.confusing) console.log(`- [${r.participant}] confusing: ${r.confusing}`);
  if (r.liked) console.log(`- [${r.participant}] liked: ${r.liked}`);
}
