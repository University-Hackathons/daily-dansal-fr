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
    id: "b-on-time-5",
    name: "data.badges.onTime5.name",
    description: "data.badges.onTime5.description",
    criterion: { type: "on_time_streak", count: 5 },
  },
  {
    id: "b-safe-hands-10",
    name: "data.badges.safeHands10.name",
    description: "data.badges.safeHands10.description",
    criterion: { type: "safe_handovers", count: 10 },
  },
  {
    id: "b-steady-4w",
    name: "data.badges.steady4w.name",
    description: "data.badges.steady4w.description",
    criterion: { type: "zero_cancellations", weeks: 4 },
  },
  {
    id: "b-katubedda-fridays",
    name: "data.badges.katubeddaFridays.name",
    description: "data.badges.katubeddaFridays.description",
    criterion: { type: "mission_member", missionId: "m-katubedda-fridays" },
  },
];
