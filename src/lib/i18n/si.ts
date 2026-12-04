import type { PartialDictionary } from "./types";

/**
 * Sinhala. Every string here is a first draft and must be checked by a native
 * speaker before the demo. Missing keys fall back to English.
 */
export const si: PartialDictionary = {
  common: {
    appName: "Daily Dansal",
    why: "ඇයි?", // TODO verify
  },
  home: {
    placeholder: "Daily Dansal — මූලාකෘතිය ළඟදීම", // TODO verify
  },
  ribbon: {
    label: "මූලාකෘතිය · කෘත්‍රිම දත්ත · AI අනුකරණය", // TODO verify
  },
  simulated: {
    label: "AI · අනුකරණය", // TODO verify
    tooltip:
      "සැබෑ AI නොවේ. එකම තොරතුරු සඳහා සෑම විටම එකම පිළිතුර දෙන ස්ථාවර නීති මාලාවකි.", // TODO verify
  },
  status: {
    listed: "ලැයිස්තුගතයි", // TODO verify
    matched: "ගැළපුණා", // TODO verify
    picked_up: "රැගෙන ගියා", // TODO verify
    delivered: "භාර දුන්නා", // TODO verify
    confirmed: "ආරක්ෂිත බව තහවුරුයි", // TODO verify
    flagged: "සලකුණු කළා", // TODO verify
    expired: "කල් ඉකුත් විය", // TODO verify
    rejected: "ප්‍රතික්ෂේප විය", // TODO verify
  },
  stat: {
    estimate: "ඇස්තමේන්තුව", // TODO verify
  },
  settings: {
    title: "දර්ශනය", // TODO verify
    largeText: "විශාල අකුරු", // TODO verify
    highContrast: "ඉහළ වෙනස", // TODO verify
    darkMode: "අඳුරු ප්‍රකාරය", // TODO verify
    language: "භාෂාව", // TODO verify
  },
};
