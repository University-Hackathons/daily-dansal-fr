// Synthetic data for prototype — not real people
import type { BadgeDefinition, Mission, Team } from "./types";

export const TEAMS: Team[] = [
  { id: "t-rotaract-uom", name: "Rotaract UoM", memberIds: ["v-hashini", "v-nuwan", "v-ayesha"] },
  { id: "t-fit-uom", name: "Faculty of IT", memberIds: ["v-kasun", "v-ishara", "v-sanduni"] },
  { id: "t-sunrise-staff", name: "Sunrise Staff", memberIds: ["v-tharindu", "v-pradeep"] },
];

/** Neighbourhood goals counted in safe, host-confirmed rescues (never kg). */
export const MISSIONS: Mission[] = [
  {
    id: "m-katubedda-fridays",
    title: "data.missions.katubeddaFridays.title",
    description: "data.missions.katubeddaFridays.description",
    area: "Katubedda",
    targetRescues: 12,
    completedRescues: 7,
    teamIds: ["t-fit-uom", "t-rotaract-uom"],
  },
  {
    id: "m-galle-road-late",
    title: "data.missions.galleRoadLate.title",
    description: "data.missions.galleRoadLate.description",
    area: "Ratmalana",
    targetRescues: 8,
    completedRescues: 3,
    teamIds: ["t-sunrise-staff", "t-rotaract-uom"],
  },
];

/** Badges reward reliability and safety only (CLAUDE.md rule 5). */
export const BADGES: BadgeDefinition[] = [
  {
    id: "safe-starter",
    name: "data.badges.safeStarter.name",
    description: "data.badges.safeStarter.description",
    roles: ["donor", "volunteer"],
    criterion: { type: "quiz", questions: 5 },
  },
  {
    id: "cold-chain-keeper",
    name: "data.badges.coldChainKeeper.name",
    description: "data.badges.coldChainKeeper.description",
    roles: ["donor", "volunteer"],
    criterion: { type: "full_checklist_handovers", count: 5 },
  },
  {
    id: "clock-beater",
    name: "data.badges.clockBeater.name",
    description: "data.badges.clockBeater.description",
    roles: ["volunteer"],
    criterion: { type: "early_deliveries", count: 5, minutesLeft: 30 },
  },
  {
    id: "zero-waste-week",
    name: "data.badges.zeroWasteWeek.name",
    description: "data.badges.zeroWasteWeek.description",
    roles: ["donor"],
    criterion: { type: "rescue_days_in_week", days: 5 },
  },
];
