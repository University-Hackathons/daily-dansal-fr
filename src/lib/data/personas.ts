// Synthetic data for prototype — not real people

/**
 * Who the reviewer "is" in each workspace. Notifications are delivered to
 * these people; everyone else in the corridor is simulated by simple timing
 * rules (see lib/store/rescue/simulation.ts).
 */
export const DEMO_PERSONAS = {
  /** Ruwan Fernando, Sunrise Bakery. */
  donor: "d-sunrise",
  /** Hashini Perera, Katubedda ↔ Dehiwala by scooter. */
  volunteer: "v-hashini",
  /** St. Anne's Hall. */
  host: "p-st-annes",
} as const;
