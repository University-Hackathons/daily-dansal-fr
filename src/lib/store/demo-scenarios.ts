import { useClockStore } from "./clock-store";
import { useConnectionStore } from "./connection";
import { useRescueStore, type ScenarioName } from "./rescue-store";

/** The usability-test scenarios offered in settings, in test order. */
export const TEST_SCENARIOS = [
  "happy_path",
  "unsafe_listing",
  "no_volunteer",
  "offline_volunteer",
  "rejected_at_hub",
] as const satisfies readonly ScenarioName[];

export type TestScenario = (typeof TEST_SCENARIOS)[number];

/**
 * loadScenario(name) for the whole demo: the seed state from the rescue
 * store, the demo clock back to Friday 20:00, and the connection switches
 * ("offline_volunteer" starts with Hashini's phone offline). The outbox is emptied.
 */
export function loadDemoScenario(name: ScenarioName) {
  useRescueStore.getState().loadScenario(name);
  useClockStore.getState().reset();
  useConnectionStore.setState({
    simulatedOffline: name === "offline_volunteer",
    poorConnection: false,
    slowLoading: false,
    outbox: [],
  });
}
