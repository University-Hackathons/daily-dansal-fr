/**
 * English dictionary: the source of truth for every user-facing string.
 * `si.ts` and `ta.ts` may omit keys; missing keys fall back to English.
 */
export const en = {
  common: {
    appName: "Daily Dansal",
    why: "Why?",
  },
  home: {
    placeholder: "Daily Dansal — prototype coming soon",
  },
  ribbon: {
    label: "Prototype · synthetic data · AI simulated",
  },
  simulated: {
    label: "AI · simulated",
    tooltip:
      "Not real AI. A fixed set of rules gives the same answer for the same input every time, so you can always see why.",
  },
  status: {
    listed: "Listed",
    matched: "Matched",
    picked_up: "Picked up",
    delivered: "Delivered",
    confirmed: "Confirmed safe",
    flagged: "Flagged",
    expired: "Expired",
    rejected: "Rejected",
  },
  stat: {
    estimate: "Estimate",
  },
  settings: {
    title: "Display",
    largeText: "Large text",
    largeTextHint: "Makes all text bigger (18px base).",
    highContrast: "High contrast",
    highContrastHint: "Darker text and stronger borders.",
    darkMode: "Dark mode",
    darkModeHint: "Light text on a dark background.",
    language: "Language",
    languages: {
      en: "English",
      si: "සිංහල",
      ta: "தமிழ்",
    },
  },
  designSystem: {
    title: "Design system",
    intro:
      "Tokens, type and components for the Daily Dansal prototype. Colour values and contrast ratios are read live from the page, so switch modes to re-check them.",
    nav: "On this page",
    colours: {
      title: "Colour",
      description:
        "Hex is converted from the OKLCH tokens in globals.css. The ratio is the text colour on its surface: 4.5:1 is the AA minimum for body text, 3:1 for large text and UI parts.",
      groups: {
        brand: "Brand and surfaces",
        status: "Status",
        lines: "Lines and focus",
        charts: "Charts",
      },
      surface: "Surface",
      text: "Text",
      onSurface: "Text on surface",
      vsBackground: "Against background",
      uiPass: "Meets 3:1 for UI",
      uiFail: "Below 3:1",
      decorative: "Decorative dividers only",
      measuring: "Measuring…",
      wcag: {
        AAA: "AAA",
        AA: "AA",
        "AA Large": "AA large",
        Fail: "Below AA",
      },
    },
    type: {
      title: "Typography",
      description:
        "Inter for Latin text, Noto Sans Sinhala and Noto Sans Tamil for local scripts, in one font stack. 16px base, 1.5 line height.",
      sample: "Fresh rice and curry, safe until 2:30 pm",
      scale: {
        display: "Display",
        h1: "Heading 1",
        h2: "Heading 2",
        h3: "Heading 3",
        bodyLarge: "Body large",
        body: "Body",
        small: "Small",
        caption: "Caption",
      },
      scripts: "Local scripts",
      sinhala: "Sinhala",
      tamil: "Tamil",
      // TODO verify: sample sentences for the type specimen.
      sinhalaSample: "සෞඛ්‍යාරක්ෂිත ආහාර, දන්සල වෙත",
      tamilSample: "பாதுகாப்பான உணவு, தன்சல் மையத்திற்கு",
    },
    buttons: {
      title: "Buttons",
      description:
        "Every size is at least 44px tall. Press Tab to move through them and see the focus ring.",
      variants: "Variants",
      sizes: "Sizes",
      icons: "Icon buttons",
      states: "States",
      variant: {
        default: "Primary",
        secondary: "Secondary",
        outline: "Outline",
        ghost: "Ghost",
        destructive: "Destructive",
        link: "Link",
      },
      size: {
        xs: "Extra small",
        sm: "Small",
        default: "Default",
        lg: "Large",
      },
      disabled: "Disabled",
      withIcon: "List food",
      add: "Add listing",
      settings: "Settings",
      next: "Next step",
    },
    forms: {
      title: "Form controls",
      description:
        "Inputs are 44px tall with 16px text, so phones don't zoom in. Checkboxes, radios and switches have a 44px tap area around them.",
      businessName: "Business name",
      businessNamePlaceholder: "e.g. Sunrise Bakery",
      businessNameError: "Enter your business name",
      notes: "Notes for the volunteer",
      notesPlaceholder: "e.g. Ask for Ruwan at the back door",
      storage: "How is the food stored?",
      storagePlaceholder: "Choose storage",
      storageOptions: {
        room: "Room temperature (2 h window)",
        hot: "Kept hot, above 63 °C",
        chilled: "Chilled, below 5 °C",
      },
      allergens: "Allergens",
      nuts: "Contains nuts",
      dairy: "Contains dairy",
      pickup: "Pickup window",
      pickupOptions: {
        now: "Now",
        thirty: "Within 30 minutes",
        hour: "Within 1 hour",
      },
      voiceReminders: "Voice-note reminders",
    },
    badges: {
      title: "Badges",
      description:
        "Status always pairs an icon with a word. Colour is never the only signal.",
      status: "Rescue status",
      ai: "AI label",
      base: "Base badge variants",
      variant: {
        default: "Default",
        secondary: "Secondary",
        outline: "Outline",
        destructive: "Destructive",
      },
    },
    toasts: {
      title: "Toasts",
      description: "Feedback for every success, warning and error goes through sonner.",
      success: "Success toast",
      warning: "Warning toast",
      error: "Error toast",
      successTitle: "Listing published",
      successBody: "Volunteers on the Moratuwa route can see it now.",
      warningTitle: "45 minutes of safe time left",
      warningBody: "Hashini is 12 minutes away. Keep the food covered.",
      errorTitle: "This listing has expired",
      errorBody: "Food past its safety window can't be matched.",
    },
    cards: {
      title: "Cards and layout",
      description: "Section headers, stat tiles, cards and empty states.",
      sectionTitle: "Today at St. Anne's Hall",
      sectionDescription: "A section header with an optional action.",
      sectionAction: "See all",
      statMeals: "Meals served at the Point",
      statOnTime: "On-time pickups",
      statCo2: "CO₂e avoided this week",
      statCo2Note: "Based on average emissions for cooked rice.",
      listingTitle: "Rice and curry, 20 portions",
      listingMeta: "Sunrise Bakery · Moratuwa",
      listingBody:
        "Suggested for Hashini: on her Katubedda → Dehiwala route, 4 minutes off course.",
      listingAction: "View details",
      emptyTitle: "No missions on your route yet",
      emptyBody: "We'll let you know when food is listed between Katubedda and Dehiwala.",
      emptyAction: "Change route",
    },
    modes: {
      title: "Accessibility modes",
      description:
        "Saved on this device. They set data-text and data-contrast on the <html> element, so the whole app responds.",
    },
  },
} as const;
