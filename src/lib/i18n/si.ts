import type { PartialDictionary } from "./types";

/**
 * Sinhala. Every string here is a first draft and must be checked by a native
 * speaker before the demo. Missing keys fall back to English.
 * Personas, business names and place names stay in English on purpose, so they
 * match across languages (they are fictional proper nouns).
 */
export const si: PartialDictionary = {
  common: {
    appName: "Daily Dansal",
    why: "ඇයි?", // TODO verify
    close: "වසන්න", // TODO verify
    more: "තවත්", // TODO verify
    loading: "පූරණය වෙමින්", // TODO verify
    comingSoon: "ළඟදීම", // TODO verify
    openMenu: "මෙනුව විවෘත කරන්න", // TODO verify
    closeMenu: "මෙනුව වසන්න", // TODO verify
    skipToContent: "ප්‍රධාන අන්තර්ගතයට යන්න", // TODO verify
  },
  theme: {
    toDark: "අඳුරු තේමාවට මාරු වන්න", // TODO verify
    toLight: "ආලෝකමත් තේමාවට මාරු වන්න", // TODO verify
  },
  roles: {
    donor: "දායකයා", // TODO verify
    volunteer: "ස්වේච්ඡා සේවකයා", // TODO verify
    host: "දන්සල් ස්ථාන සත්කාරක", // TODO verify
    personas: {
      volunteerOrg: "Katubedda ↔ Dehiwala",
      hostOrg: "දන්සල් ස්ථානය, Moratuwa", // TODO verify
    },
  },
  workspace: {
    mainNav: "ප්‍රධාන සංචාලනය", // TODO verify
    toggleSidebar: "පැති තීරුව පෙන්වන්න/සඟවන්න", // TODO verify
    switchRole: "භූමිකාව මාරු කරන්න", // TODO verify
    signOut: "නික්මෙන්න", // TODO verify
    signedOut: "නික්මුණා.", // TODO verify
    viewingAs: "ලෙස බලමින්", // TODO verify
    backToLanding: "Daily Dansal ගැන", // TODO verify
    placeholderTitle: "මෙම තිරය ළඟදීම", // TODO verify
    placeholderBody:
      "පිරිසැලසුම, සංචාලනය සහ භූමිකා මාරුව ක්‍රියා කරයි. විශේෂාංගය පසු පියවරකදී ගොඩනැගේ.", // TODO verify
    nav: {
      home: "මුල් පිටුව", // TODO verify
      newListing: "නව ලැයිස්තුව", // TODO verify
      records: "වාර්තා", // TODO verify
      profile: "පැතිකඩ", // TODO verify
      missions: "මෙහෙයුම්", // TODO verify
      active: "ක්‍රියාත්මක", // TODO verify
      adopted: "භාරගත්", // TODO verify
      tonight: "අද රාත්‍රිය", // TODO verify
      broadcast: "නිවේදනය", // TODO verify
      history: "ඉතිහාසය", // TODO verify
    },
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
    title: "සැකසුම්", // TODO verify
    description: "භාෂාව, අකුරු, වෙනස, දත්ත සහ චලනය. මෙම උපාංගයේ සුරැකේ.", // TODO verify
    lowData: "අඩු දත්ත ප්‍රකාරය", // TODO verify
    lowDataHint: "රූප, ප්‍රස්ථාර සහ සජීවිකරණ සඟවයි. මන්දගාමී හෝ මිල අධික සම්බන්ධතා සඳහා හොඳයි.", // TODO verify
    reducedMotion: "චලනය අඩු කරන්න", // TODO verify
    reducedMotionHint: "සජීවිකරණ නවත්වයි. ඔබේ උපාංග සැකසුමෙන් ආරම්භ වේ.", // TODO verify
    reducedMotionLowData: "අඩු දත්ත ප්‍රකාරය ක්‍රියාත්මක විට සැමවිටම ක්‍රියාත්මකයි.", // TODO verify
    toastOn: "{setting}: ක්‍රියාත්මකයි", // TODO verify
    toastOff: "{setting}: අක්‍රියයි", // TODO verify
    toastLanguage: "භාෂාව: {language}", // TODO verify
    largeText: "විශාල අකුරු", // TODO verify
    largeTextHint: "සියලු අකුරු විශාල කරයි (18px පදනම).", // TODO verify
    highContrast: "ඉහළ වෙනස", // TODO verify
    highContrastHint: "තද අකුරු සහ ශක්තිමත් මායිම්.", // TODO verify
    darkMode: "අඳුරු ප්‍රකාරය", // TODO verify
    darkModeHint: "අඳුරු පසුබිමක ලා පැහැති අකුරු.", // TODO verify
    language: "භාෂාව", // TODO verify
  },
  notifications: {
    title: "දැනුම්දීම්", // TODO verify
    emptyTitle: "තවම දැනුම්දීම් නැත", // TODO verify
    emptyBody: "ගැළපීම්, එකතු කිරීම් සහ ආරක්ෂක ඇඟවීම් මෙහි පෙන්වයි.", // TODO verify
  },
  offline: {
    message: "ඔබ නොබැඳි ය. මූලාකෘතිය මෙම උපාංගයේ දිගටම ක්‍රියා කරයි.", // TODO verify
  },
  sms: {
    title: "SMS එන ලිපි", // TODO verify
    description: "හවුල් සාමාන්‍ය දුරකථනයකට ලැබෙන දේ. යෙදුමක් නැත, ගිණුමක් නැත, නමක් සටහන් නොවේ.", // TODO verify
    placeholderBody: "SMS එන ලිපි පසු පියවරකදී ගොඩනැගේ.", // TODO verify
    backHome: "මුල් පිටුවට", // TODO verify
  },
  landing: {
    nav: {
      about: "එය වැදගත් වන්නේ ඇයි", // TODO verify
      howItWorks: "එය ක්‍රියා කරන ආකාරය", // TODO verify
      roles: "භූමිකා", // TODO verify
      designSystem: "නිර්මාණ පද්ධතිය", // TODO verify
      startDemo: "මඟ පෙන්වන ආදර්ශනය අරඹන්න", // TODO verify
      signIn: "පිවිසෙන්න", // TODO verify
    },
    hero: {
      eyebrow: "කොළඹ–මොරටුව · ආරක්ෂිත ඉතිරි ආහාර", // TODO verify
      title: "අද රාත්‍රියේ ඉතිරිය, හෙට බෙදාගන්නා ආහාර වේල.", // TODO verify
      description: "Daily Dansal ප්‍රදේශයේ ව්‍යාපාරවල ආරක්ෂිත ඉතිරි පිසූ ආහාර, දැනටමත් ඒ මඟින් ගමන් කරන ස්වේච්ඡා සේවකයන් හරහා, සැමට විවෘත දන්සල් ස්ථාන වෙත, පැය 2ක ආරක්ෂිත කාලය තුළ ලබා දෙයි.", // TODO verify
      primary: "මඟ පෙන්වන ආදර්ශනය අරඹන්න", // TODO verify
      secondary: "එය ක්‍රියා කරන ආකාරය බලන්න", // TODO verify
      previewTitle: "එක් බේරා ගැනීමක්, මිනිත්තු 42", // TODO verify
      previewListed: "12:58 · බත් සහ කරි ලැයිස්තුගත කළා", // TODO verify
      previewMatched: "13:02 · Hashini පැමිණෙමින් සිටී", // TODO verify
      previewPicked: "13:15 · Sunrise Bakery වෙතින් රැගෙන ගියා", // TODO verify
      previewConfirmed: "13:40 · St. Anne's Hall හිදී ආරක්ෂිත බව පරීක්ෂා කළා", // TODO verify
    },
    overview: {
      title: "Daily Dansal ඇයි", // TODO verify
      description: "කොළඹ–මොරටුව මාර්ගය සඳහා නිර්මිතයි. එහි සෑම සවසකම හොඳ ආහාර, අවශ්‍ය අයට කිලෝමීටර කිහිපයක් දුරින් ඉවත දමනු ලැබේ. මේවා නිර්මාණ නීති මිස භාවිත සංඛ්‍යා නොවේ.", // TODO verify
      safetyUnit: "පැය", // TODO verify
      safetyLabel: "කාමර උෂ්ණත්වයේ පිසූ ආහාර සඳහා ආරක්ෂිත කාලය", // TODO verify
      languagesLabel: "භාෂා: ඉංග්‍රීසි, සිංහල සහ දෙමළ", // TODO verify
      accountsLabel: "ආහාර ලබා ගැනීමට අවශ්‍ය ගිණුම් හෝ පෝරම", // TODO verify
      rolesLabel: "එක් බේරා ගැනීමක වැඩ කරන භූමිකා", // TODO verify
    },
    howItWorks: {
      title: "එය ක්‍රියා කරන ආකාරය", // TODO verify
      description: "එක් පරිත්‍යාගයක්, ලැයිස්තුගත කිරීමේ සිට බලපෑම දක්වා, පියවර හතරකින්. උත්සාහ කිරීමට ඕනෑම පියවරක් විවෘත කරන්න.", // TODO verify
      step: "පියවර {n}", // TODO verify
      listTitle: "ලැයිස්තුගත කරන්න", // TODO verify
      listDescription: "දායකයා ඉතිරි ආහාර සහ ඒවා ගින්නෙන් ඉවත් කළ වේලාව හඬ පණිවිඩයකින් හෝ පෙළකින් ලැයිස්තුගත කරයි.", // TODO verify
      listLink: "ආහාර ලැයිස්තුගත කර බලන්න", // TODO verify
      clockTitle: "ආරක්ෂිත ඔරලෝසුව", // TODO verify
      clockDescription: "ස්ථාවර නීතියක් පැය 2ක ගණන් කිරීමක් අරඹයි. කල් ඉකුත් වූ ආහාර අගුළු දමා ඇති අතර කිසිදා ගැළපිය නොහැක.", // TODO verify
      clockLink: "ආරක්ෂිත ඔරලෝසුව බලන්න", // TODO verify
      matchTitle: "ගැළපීම", // TODO verify
      matchDescription: "සරල, පැහැදිලි කළ හැකි නීති දැනටමත් ඒ මඟින් යන ස්වේච්ඡා සේවකයෙකු යෝජනා කර හේතුව පෙන්වයි.", // TODO verify
      matchLink: "ස්වේච්ඡා මෙහෙයුම් බලන්න", // TODO verify
      servedTitle: "සේවය කළා සහ දුටුවා", // TODO verify
      servedDescription: "දන්සල් ස්ථානය ආහාර ආරක්ෂිත බව තහවුරු කර ඕනෑම කෙනෙකුට සේවය කරයි. සැමට පෙනෙන්නේ සැපයූ ආහාර වේල් මිස ඒවා කෑවේ කවුද යන්න නොවේ.", // TODO verify
      servedLink: "සැපයූ ආහාර වේල් බලන්න", // TODO verify
    },
    roles: {
      title: "එක් බේරා ගැනීමක්, භූමිකා හතරක්", // TODO verify
      description: "එකම පරිත්‍යාගය එක් එක් පැත්තෙන් අනුගමනය කරන්න. මෙහි සිටින සියලු පුද්ගලයන්, ව්‍යාපාර සහ අංක ප්‍රබන්ධයකි.", // TODO verify
      donorTitle: "දායකයා · Ruwan", // TODO verify
      donorDescription: "මොරටුවේ Sunrise Bakery හිමිකරු. අද රාත්‍රියේ ඉතිරිය විනාඩියකටත් අඩු කාලයකින් හඬ පණිවිඩයකින් හෝ පෙළකින් ලැයිස්තුගත කරයි.", // TODO verify
      donorLink: "දායක වැඩබිම විවෘත කරන්න", // TODO verify
      volunteerTitle: "ස්වේච්ඡා සේවිකාව · Hashini", // TODO verify
      volunteerDescription: "උපාධි අපේක්ෂිකාවක් සහ රොටරැක්ට් සාමාජිකාවක්. කටුබැද්ද → දෙහිවල ස්කූටර් ගමනේදී ආහාර රැගෙන යයි.", // TODO verify
      volunteerLink: "ස්වේච්ඡා වැඩබිම විවෘත කරන්න", // TODO verify
      hostTitle: "දන්සල් ස්ථාන සත්කාරක · St. Anne's Hall", // TODO verify
      hostDescription: "පැමිණි විට QR කේතයකින් ආහාර පරීක්ෂා කර, පැමිණෙන ඕනෑම කෙනෙකුට සේවය කරයි. ප්‍රශ්න නැත.", // TODO verify
      hostLink: "සත්කාරක වැඩබිම විවෘත කරන්න", // TODO verify
      recipientTitle: "ලබන්නා · සාමාන්‍ය දුරකථන SMS", // TODO verify
      recipientDescription: "හවුලේ භාවිත කරන සාමාන්‍ය දුරකථනයකින් SMS හරහා අද ආහාර සොයා ගනී. යෙදුමක් නැත, ගිණුමක් නැත, නමක් සටහන් නොවේ.", // TODO verify
      recipientLink: "SMS එන ලිපි බලන්න", // TODO verify
    },
    footer: {
      copyright: "© 2026 Team Blind Bandits · NEXUS 2026 මූලාකෘතිය · සියලු දත්ත කෘත්‍රිමයි", // TODO verify
      platform: "වේදිකාව", // TODO verify
      workspaces: "වැඩබිම්", // TODO verify
      resources: "සම්පත්", // TODO verify
    },
  },
  demo: {
    title: "මඟ පෙන්වන ආදර්ශනය", // TODO verify
    description: "එක් පරිත්‍යාගයක් ලැයිස්තුගත කිරීමේ සිට ගැළපීම, රැගෙන යාම සහ බලපෑම දක්වා අනුගමනය කරන්න. මඟ පෙන්වන ගමන පසු පියවරකදී ගොඩනැගේ.", // TODO verify
    backHome: "මුල් පිටුවට ආපසු", // TODO verify
  },
  auth: {
    backHome: "මුල් පිටුවට ආපසු", // TODO verify
    demoNotice: "ආදර්ශනය පමණි: කිසිවක් කොතැනකටවත් යවන්නේ නැත, ඔබේ මුරපදය කිසිදා සුරැකෙන්නේ නැත.", // TODO verify
    fields: {
      name: "සම්පූර්ණ නම", // TODO verify
      phone: "ජංගම දුරකථන අංකය", // TODO verify
      phonePlaceholder: "07X XXX XXXX", // TODO verify
      emailOptional: "ඊමේල් (අත්‍යවශ්‍ය නැත)", // TODO verify
      password: "මුරපදය", // TODO verify
      passwordHint: "අවම වශයෙන් අක්ෂර 8ක්.", // TODO verify
      showPassword: "මුරපදය පෙන්වන්න", // TODO verify
      hidePassword: "මුරපදය සඟවන්න", // TODO verify
      roleSignIn: "මෙලෙස පිවිසෙන්න", // TODO verify
      roleRegister: "මම එක්වීමට කැමති", // TODO verify
    },
    login: {
      title: "පිවිසෙන්න", // TODO verify
      description: "නැවත සාදරයෙන් පිළිගනිමු. ඔබේ වැඩබිම විවෘත කිරීමට පිවිසෙන්න.", // TODO verify
      submit: "පිවිසෙන්න", // TODO verify
      success: "පිවිසුණා. ඔබේ වැඩබිම විවෘත වෙමින්.", // TODO verify
      noAccount: "Daily Dansal වෙත අලුත්ද?", // TODO verify
      switch: "ගිණුමක් සාදන්න", // TODO verify
    },
    register: {
      title: "ගිණුමක් සාදන්න", // TODO verify
      description: "ආහාර ව්‍යාපාර, ස්වේච්ඡා සේවකයන් සහ දන්සල් ස්ථාන සඳහා. ආහාර ලබා ගැනීමට කිසිදා ගිණුමක් අවශ්‍ය නැත.", // TODO verify
      submit: "ගිණුම සාදන්න", // TODO verify
      success: "ගිණුම සෑදුණා. ඔබේ වැඩබිම විවෘත වෙමින්.", // TODO verify
      haveAccount: "දැනටමත් ගිණුමක් තිබේද?", // TODO verify
      switch: "පිවිසෙන්න", // TODO verify
    },
    panel: {
      registerTitle: "Daily Dansal වෙත අලුත්ද?", // TODO verify
      registerBody: "දායකයෙකු, ස්වේච්ඡා සේවකයෙකු හෝ දන්සල් ස්ථාන සත්කාරකයෙකු ලෙස එක්වී ආරක්ෂිත ඉතිරි ආහාර අද රාත්‍රියේම අවශ්‍ය අයට ලබා දීමට උදව් කරන්න.", // TODO verify
      loginTitle: "දැනටමත් අප සමඟද?", // TODO verify
      loginBody: "ඔබ නතර කළ තැනින් ඉදිරියට යාමට පිවිසෙන්න: ලැයිස්තු, මෙහෙයුම් හෝ පැමිණෙන ආහාර.", // TODO verify
    },
    demo: {
      title: "ඉක්මන් ආදර්ශන ප්‍රවේශය", // TODO verify
      description: "මූලාකෘතිය සමාලෝචනය කරනවාද? ගිණුමක් නොමැතිව ඕනෑම භූමිකාවක් විවෘත කරන්න.", // TODO verify
      continueAs: "{role} ලෙස ඉදිරියට", // TODO verify
      recipientNote: "ආහාර ලබා ගන්නවාද? ගිණුමක් අවශ්‍ය නැත. දන්සල් ස්ථාන ඕනෑම කෙනෙකුට සේවය කරන අතර යාවත්කාලීන SMS මගින් ලැබේ.", // TODO verify
    },
    errors: {
      phoneRequired: "ඔබේ ජංගම අංකය ඇතුළත් කරන්න.", // TODO verify
      phone: "077 123 4567 වැනි ශ්‍රී ලංකා ජංගම අංකයක් ඇතුළත් කරන්න.", // TODO verify
      passwordRequired: "ඔබේ මුරපදය ඇතුළත් කරන්න.", // TODO verify
      passwordShort: "අවම වශයෙන් අක්ෂර 8ක් භාවිත කරන්න.", // TODO verify
      name: "ඔබේ නම ඇතුළත් කරන්න.", // TODO verify
      email: "වලංගු ඊමේල් එකක් ඇතුළත් කරන්න, නැතහොත් හිස්ව තබන්න.", // TODO verify
      role: "භූමිකාවක් තෝරන්න.", // TODO verify
    },
  },
};
