import type { PartialDictionary } from "./types";

/**
 * Tamil. Every string here is a first draft and must be checked by a native
 * speaker before the demo. Missing keys fall back to English.
 */
export const ta: PartialDictionary = {
  common: {
    appName: "Daily Dansal",
    why: "ஏன்?", // TODO verify
  },
  home: {
    placeholder: "Daily Dansal — முன்மாதிரி விரைவில்", // TODO verify
  },
  ribbon: {
    label: "முன்மாதிரி · செயற்கை தரவு · AI உருவகப்படுத்தப்பட்டது", // TODO verify
  },
  simulated: {
    label: "AI · உருவகப்படுத்தப்பட்டது", // TODO verify
    tooltip:
      "இது உண்மையான AI அல்ல. ஒரே உள்ளீட்டிற்கு எப்போதும் ஒரே பதிலைத் தரும் நிலையான விதிகள்.", // TODO verify
  },
  status: {
    listed: "பட்டியலிடப்பட்டது", // TODO verify
    matched: "பொருத்தப்பட்டது", // TODO verify
    picked_up: "எடுக்கப்பட்டது", // TODO verify
    delivered: "வழங்கப்பட்டது", // TODO verify
    confirmed: "பாதுகாப்பானது என உறுதி", // TODO verify
    flagged: "குறிக்கப்பட்டது", // TODO verify
    expired: "காலாவதியானது", // TODO verify
    rejected: "நிராகரிக்கப்பட்டது", // TODO verify
  },
  stat: {
    estimate: "மதிப்பீடு", // TODO verify
  },
  settings: {
    title: "காட்சி", // TODO verify
    largeText: "பெரிய எழுத்து", // TODO verify
    highContrast: "உயர் மாறுபாடு", // TODO verify
    darkMode: "இருண்ட பயன்முறை", // TODO verify
    language: "மொழி", // TODO verify
  },
};
