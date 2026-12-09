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
    demo: {
      title: "ආදර්ශන දත්ත", // TODO verify
      hint: "සියලු ලැයිස්තු, බේරාගැනීම්, දැනුම්දීම් සහ ආදර්ශන ඔරලෝසුව සිකුරාදා රාත්‍රී 8:00 ට නැවත සකසයි.", // TODO verify
      reset: "ආදර්ශනය යළි සකසන්න", // TODO verify
      confirmTitle: "ආදර්ශනය යළි සකසන්නද?", // TODO verify
      confirmBody: "මෙම උපාංගයේ කළ සියල්ල මකා නියැදි සන්ධ්‍යාව නැවත පූරණය කරයි. ඔබේ භාෂා සහ දර්ශන සැකසුම් එලෙසම පවතී.", // TODO verify
      confirm: "ඔව්, යළි සකසන්න", // TODO verify
      cancel: "අවලංගු කරන්න", // TODO verify
      done: "ආදර්ශනය සිකුරාදා රාත්‍රී 8:00 ට යළි සකසන ලදී", // TODO verify
    },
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
    unread: "නොකියවූ {count}", // TODO verify
    openWithCount: "දැනුම්දීම්, නොකියවූ {count}", // TODO verify
    newBadge: "නව", // TODO verify
  },
  demoClock: {
    title: "ආදර්ශන ඔරලෝසුව", // TODO verify
    open: "ආදර්ශන ඔරලෝසුව විවෘත කරන්න", // TODO verify
    collapse: "ආදර්ශන ඔරලෝසු පාලක සඟවන්න", // TODO verify
    pill: "ආදර්ශනය {time}", // TODO verify
    running: "සැබෑ වේගයෙන් ධාවනය වේ", // TODO verify
    paused: "විරාම කර ඇත", // TODO verify
    play: "ධාවනය", // TODO verify
    pause: "විරාමය", // TODO verify
    plus15: "+විනාඩි 15", // TODO verify
    plus1h: "+පැය 1", // TODO verify
    reset: "රාත්‍රී 8:00 ට ආපසු", // TODO verify
    hint: "මුළු ආදර්ශනයේම වේලාව ගෙන යයි. ආරක්ෂක ඔරලෝසු එය අනුගමනය කරයි.", // TODO verify
    jumped: "ආදර්ශන වේලාව දැන් {time}", // TODO verify
  },
  rescue: {
    listing: {
      defaultTitle: "අතිරික්ත ආහාර", // TODO verify
    },
    status: {
      draft: "කෙටුම්පත", // TODO verify
      listed: "ලැයිස්තුගත", // TODO verify
      flagged: "නිවැරදි කළ යුතුය", // TODO verify
      matched: "ගැළපිණි", // TODO verify
      picked_up: "එකතු කරන ලදී", // TODO verify
      delivered: "භාර දෙන ලදී", // TODO verify
      confirmed: "ආරක්ෂිත බව තහවුරුයි", // TODO verify
      no_volunteer: "තවම ස්වේච්ඡා සේවකයෙක් නැත", // TODO verify
      escalated: "ඉහළට යොමු කළා", // TODO verify
      expired: "කල් ඉකුත් විය", // TODO verify
      rejected_at_hub: "පිළිගත්තේ නැත", // TODO verify
      cancelled: "අවලංගු කළා", // TODO verify
    },
    notify: {
      offer: {
        title: "නව බේරාගැනීමේ යෝජනාවක්", // TODO verify
        body: "{donor} වෙතින් {dish} කොටස් {portions}ක් {point} සඳහා. එකතු කිරීම {time} පමණ.", // TODO verify
      },
      noVolunteer: {
        title: "තවම නිදහස් ස්වේච්ඡා සේවකයෙක් නැත", // TODO verify
        body: "දැන් {dish} ගෙන යාමට අවට කිසිවෙක් නැත. ඔබට එය ඉහළට යොමු කළ හැක.", // TODO verify
      },
      escalated: {
        title: "හදිසි: ආහාරයට ස්වේච්ඡා සේවකයෙක් අවශ්‍යයි", // TODO verify
        body: "{donor} වෙතින් {dish} කොටස් {portions}ක්, {safeUntil} දක්වා ආරක්ෂිතයි. මඟ යන ඕනෑම අයෙකුට ගත හැක.", // TODO verify
      },
      matched: {
        title: "ගැළපිණි", // TODO verify
        body: "{volunteer} {eta} පමණ {dish} එකතු කර {point} වෙත ගෙන යයි.", // TODO verify
      },
      incoming: {
        title: "ආහාර පැමිණෙමින්", // TODO verify
        body: "{volunteer} සමඟ {dish} කොටස් {portions}ක්, {eta} පමණ පැමිණේ.", // TODO verify
      },
      pickedUp: {
        title: "එකතු කළා", // TODO verify
        body: "{volunteer} {time} ට {dish} එකතු කළා.", // TODO verify
      },
      delivered: {
        title: "පැමිණියා: කරුණාකර පරීක්ෂා කරන්න", // TODO verify
        body: "{volunteer} {time} ට {dish} භාර දුන්නා. අද රාත්‍රී කොටසේ පරීක්ෂා කර තහවුරු කරන්න.", // TODO verify
      },
      confirmed: {
        title: "ආහාර වේල් {meals}ක් බෙදුවා", // TODO verify
        body: "{dish} ආරක්ෂිත බව {point} තහවුරු කළා. ඔබට ලකුණු {points}ක් ලැබුණා.", // TODO verify
      },
      pointsEarned: {
        title: "+ලකුණු {points}", // TODO verify
        body: "{dish} ආරක්ෂිත බව {point} තහවුරු කළා: ආහාර වේල් {meals}ක් බෙදුවා.", // TODO verify
      },
      rejected: {
        title: "{point} හි පිළිගත්තේ නැත", // TODO verify
        temperature: "{dish} ආරක්ෂිත උෂ්ණත්වයක නොතිබුණා. මෙම බේරාගැනීමට ලකුණු නැත.", // TODO verify
        packaging: "{dish} හානි වූ හෝ විවෘත ඇසුරුමකින් පැමිණියා. මෙම බේරාගැනීමට ලකුණු නැත.", // TODO verify
        time: "{dish} ආරක්ෂිතව බෙදීමට ප්‍රමාද වී පැමිණියා. මෙම බේරාගැනීමට ලකුණු නැත.", // TODO verify
        other: "සත්කාරකට {dish} ගැන ආරක්ෂක ගැටලුවක් තිබුණා. මෙම බේරාගැනීමට ලකුණු නැත.", // TODO verify
      },
      expired: {
        title: "ආරක්ෂක ඔරලෝසුව අවසන් විය", // TODO verify
        body: "{dish} එහි ආරක්ෂිත වේලාව ({time}) ඉක්මවූ නිසා අගුළු දැමුණා.", // TODO verify
      },
      flagged: {
        title: "ලැයිස්තුව නිවැරදි කළ යුතුය", // TODO verify
        body: "{dish} තවම ලැයිස්තුගත කළ නොහැක. හේතුව බැලීමට එය විවෘත කරන්න.", // TODO verify
      },
    },
    reject: {
      temperature: "ප්‍රමාණවත් ලෙස උණු හෝ සීතල නැත", // TODO verify
      packaging: "ඇසුරුම හානි වී හෝ විවෘතයි", // TODO verify
      time: "ප්‍රමාද වී පැමිණියා", // TODO verify
      other: "වෙනත් ආරක්ෂක ගැටලුවක්", // TODO verify
    },
    sms: {
      mealsReady: "Daily Dansal: {point} හි දැන් ආහාර වේල් {meals}ක් සූදානම්. {until} දක්වා සැමට විවෘතයි.", // TODO verify
      openTonight: "Daily Dansal: {point} අද රාත්‍රී {until} දක්වා විවෘතයි. ඕනෑම අයෙකුට නොමිලේ ආහාර.", // TODO verify
    },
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
  engine: {
    safety: {
      explain: {
        room_temp: "{cookedAt} ට පිසූ අතර කාමර උෂ්ණත්වයේ තබා ඇත: පැය {hours} ක් ආරක්ෂිතයි (WHO Five Keys), එබැවින් {safeUntil} දක්වා.", // TODO verify
        hot_held: "{cookedAt} ට පිසූ අතර 60 °C ට වඩා උණුසුම්ව තබා ඇත: පැය {hours} ක් ආරක්ෂිතයි, එබැවින් {safeUntil} දක්වා.", // TODO verify
        refrigerated: "{cookedAt} ට පිසූ අතර ශීතකරණයේ තබා ඇත: පැය {hours} ක් ආරක්ෂිතයි, එබැවින් {safeUntil} දක්වා.", // TODO verify
      },
    },
    match: {
      exclude: {
        expired: "ලැයිස්තුව කල් ඉකුත් වී ඇත, එබැවින් එය අගුළු දමා ඇති අතර ගැළපිය නොහැක.", // TODO verify
        unavailable: "{name} දැන් ලබා ගත නොහැක.", // TODO verify
        capacity: "{name} ට කොටස් {capacity} ක් ගෙන යා හැකි නමුත් මෙම ලැයිස්තුවේ {portions} ක් ඇත.", // TODO verify
        tooSlow: "{name} {arrival} ට පැමිණෙනු ඇත, එය අවසන් ආරක්ෂිත පැමිණීමට ({latest}) පසුවය.", // TODO verify
        pointClosed: "පැමිණෙන වේලාවේදී ({arrival}) {point} වසා ඇත.", // TODO verify
        notificationCap: "{name} ට මෙම සතියේ දැනුම්දීම් {cap} ක් (සීමාව) දැනටමත් ලැබී ඇත.", // TODO verify
      },
      reason: {
        timeMargin: "ආරක්ෂක ඔරලෝසුව අවසන් වීමට මිනිත්තු {minutes} කට පෙර පැමිණේ.", // TODO verify
        timeLate: "ආරක්ෂක සීමාවට ඉතා ආසන්නව පැමිණෙනු ඇත.", // TODO verify
        onRoute: "නැවතුම් දෙකම {name} ගේ සුපුරුදු මාර්ගයේ ඇත.", // TODO verify
        detour: "{name} ගේ සුපුරුදු මාර්ගයෙන් මිනිත්තු {minutes} ක අපගමනයක්.", // TODO verify
        capacity: "කොටස් {capacity} න් {portions} ක් ගෙන යයි.", // TODO verify
        demandAll: "{point} ට අද රාත්‍රියේ තවමත් ආහාර වේල් {meals} ක් පමණ අවශ්‍යයි.", // TODO verify
        demandPart: "{point} ට අද රාත්‍රියේ තවත් ආහාර වේල් {meals} ක් පමණක් ගත හැක.", // TODO verify
        dietaryNone: "{point} හි ආහාර සීමා නැත.", // TODO verify
        dietaryMet: "{point} හි ආහාර අවශ්‍යතා සපුරයි.", // TODO verify
        dietaryMissed: "{point} හි ආහාර අවශ්‍යතා සපුරන්නේ නැත.", // TODO verify
        fairness: "{name} ට අද දැනටමත් බේරා ගැනීම් {offers} ක් පිරිනමා ඇත, එබැවින් අනෙක් අයට අවස්ථාව (−{penalty}).", // TODO verify
      },
    },
    difficulty: {
      reason: {
        newDonor: "මෙම පරිත්‍යාගශීලියා සමඟ පෙර බේරා ගැනීම් {count} ක් පමණි: පළපුරුදු ස්වේච්ඡා සේවකයෙකු යෝජනා කෙරේ.", // TODO verify
        manyPortions: "කොටස් {portions} ක් විශාල බරකි.", // TODO verify
        somePortions: "කොටස් {portions} සඳහා විශාල බෑගයක් අවශ්‍යයි.", // TODO verify
        slowHandover: "මෙහි භාර දීම සාමාන්‍යයෙන් මිනිත්තු {minutes} ක් පමණ ගතවේ.", // TODO verify
        someWait: "භාර දීමේදී කෙටි රැඳීමක් අපේක්ෂා කරන්න (මිනිත්තු {minutes} ක් පමණ).", // TODO verify
        hotHeld: "උණු ආහාර සඳහා පරිවරණය කළ බඳුනක් අවශ්‍යයි.", // TODO verify
        easy: "කුඩා බරක් (කොටස් {portions}) සහ ඉක්මන් භාර දීම් (මිනිත්තු {minutes} ක් පමණ).", // TODO verify
      },
    },
    forecast: {
      method: "පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), පොහොය සහ වැසි දින හැර.", // TODO verify
      methodPoya: "පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), පොහොය දිනයක් නිසා ×1.3.", // TODO verify
      methodRain: "පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), වැස්ස නිසා ×0.8.", // TODO verify
      methodPoyaRain: "පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), පොහොයට ×1.3 සහ වැස්සට ×0.8.", // TODO verify
      methodNoData: "අනාවැකි කීමට තවම ප්‍රමාණවත් ඉතිහාසයක් නැත.", // TODO verify
    },
    screening: {
      block: {
        expired: "ආරක්ෂක ඔරලෝසු සීමාව ඉක්මවා ඇත.", // TODO verify
        rawAtRoomTemp: "අමු මස් හෝ මාළු කාමර උෂ්ණත්වයේ තබා ඇත.", // TODO verify
      },
      check: {
        dairyEgg: "කිරි හෝ බිත්තර ආහාරයක් මිනිත්තු {minutes} ක් කාමර උෂ්ණත්වයේ.", // TODO verify
        large: "කොටස් {portions} ක් අසාමාන්‍ය ලෙස විශාලයි: ගණන තහවුරු කරන්න.", // TODO verify
        allergens: "පරිත්‍යාගශීලියා ආසාත්මිකතා තහවුරු කර නැත.", // TODO verify
      },
      ok: "කිසිදු නීතියක් මෙම ලැයිස්තුව සලකුණු කළේ නැත. පැමිණි විට සත්කාරකයා තවමත් එය පරීක්ෂා කරයි.", // TODO verify
    },
    points: {
      rejected: "ආහාර ස්ථානයේදී ප්‍රතික්ෂේප විය: සැමට ලකුණු 0 යි.", // TODO verify
      cancelled: "අවලංගු කළ බේරා ගැනීම් සඳහා ලකුණු නැත.", // TODO verify
      pending: "සත්කාරකයා ආරක්ෂිතව ලැබුණු බව තහවුරු කළ පසු පමණක් ලකුණු ලැබේ.", // TODO verify
      confirmed: "සත්කාරකයා ආරක්ෂිතව ලැබුණු බව තහවුරු කළේය: +{points}.", // TODO verify
      onTime: "නියමිත වේලාවට: +{points}.", // TODO verify
      capped: "දෛනික ලකුණු සීමාව {cap} ළඟා විය.", // TODO verify
    },
  },
  data: {
    listings: {
      buns: "මාළු බනිස් සහ තේ බනිස්", // TODO verify
      rice: "එළවළු බත් සහ කරි", // TODO verify
      kottu: "චිකන් කොත්තු", // TODO verify
      biryani: "බිත්තර සමඟ චිකන් බුරියානි", // TODO verify
      rawFish: "අමු මාළු (නොපිසූ)", // TODO verify
      stringHoppers: "ඉඳිආප්ප සහ පරිප්පු කරි", // TODO verify
    },
    missions: {
      katubeddaFridays: {
        title: "කටුබැද්ද සිකුරාදා වසා දැමීම්", // TODO verify
        description: "සිකුරාදා සවස වසා දමන විට කැම්පස් ආශ්‍රිත කුස්සිවලින් එකතු කරන්න.", // TODO verify
      },
      galleRoadLate: {
        title: "ගාලු පාර රාත්‍රී මුර", // TODO verify
        description: "රත්මලාන සහ ගල්කිස්ස අතර රාත්‍රී කොත්තු කඩ ආවරණය කරන්න.", // TODO verify
      },
    },
    badges: {
      onTime5: {
        name: "නියම වෙලාවට", // TODO verify
        description: "ආරක්ෂක සීමාවට පෙර පිළිවෙළින් එකතු කිරීම් පහක්.", // TODO verify
      },
      safeHands10: {
        name: "ආරක්ෂිත අත්", // TODO verify
        description: "සත්කාරකයා ආරක්ෂිත බව තහවුරු කළ භාර දීම් දහයක්.", // TODO verify
      },
      steady4w: {
        name: "ස්ථාවර", // TODO verify
        description: "සති හතරක් බේරා ගැනීමක් අවලංගු නොකර.", // TODO verify
      },
      katubeddaFridays: {
        name: "සිකුරාදා නිත්‍ය", // TODO verify
        description: "කටුබැද්ද සිකුරාදා වසා දැමීම් මෙහෙයුමට උදව් විය.", // TODO verify
      },
    },
  },
  lab: {
    title: "අනුකරණය කළ AI ක්‍රියා කරන ආකාරය", // TODO verify
    intro: "නියැදි ලැයිස්තුවක් තෝරා ඔරලෝසුව චලනය කර සෑම නීතියක්ම ප්‍රතිචාර දක්වන ආකාරය බලන්න. එකම ආදානය සැමවිටම එකම පිළිතුර දෙයි.", // TODO verify
    note: "මේවා කෘත්‍රිම දත්ත මත නිශ්චිත නීති වේ. නිෂ්පාදනයේදී ලැයිස්තු හඳුනාගැනීම සහ අනාවැකි පුහුණු කළ ආකෘති වනු ඇත; ආහාර ආරක්ෂාව නීති මත පදනම්ව පවතී.", // TODO verify
    backHome: "මුල් පිටුවට", // TODO verify
    controls: {
      title: "ආදාන", // TODO verify
      listing: "නියැදි ලැයිස්තුව", // TODO verify
      time: "වත්මන් වේලාව", // TODO verify
      timeHint: "2026 දෙසැම්බර් 11 සිකුරාදා, ශ්‍රී ලංකා වේලාව", // TODO verify
      storage: "ගබඩා කිරීම", // TODO verify
      reset: "ආදාන යළි සකසන්න", // TODO verify
    },
    storage: {
      room_temp: "කාමර උෂ්ණත්වය", // TODO verify
      hot_held: "උණුසුම්ව (60 °C ට වැඩි)", // TODO verify
      refrigerated: "ශීතකරණයේ", // TODO verify
    },
    listingMeta: "{donor} · කොටස් {portions} · {time} ට පිසූ", // TODO verify
    rule: "නීතියක්, AI නොවේ", // TODO verify
    why: "ඇයි?", // TODO verify
    safety: {
      title: "ආරක්ෂක ඔරලෝසුව", // TODO verify
      safeUntil: "{time} දක්වා ආරක්ෂිතයි", // TODO verify
      minutesLeft: "මිනිත්තු {minutes} ක් ඉතිරියි", // TODO verify
      expiredAgo: "මිනිත්තු {minutes} කට පෙර කල් ඉකුත් විය", // TODO verify
      locked: "අගුළු දමා ඇත: ගැළපිය නොහැක.", // TODO verify
    },
    safetyStatus: {
      safe: "ආරක්ෂිතයි", // TODO verify
      hurry: "ඉක්මන් කරන්න", // TODO verify
      expired: "කල් ඉකුත්", // TODO verify
    },
    matches: {
      blocked: "පරීක්ෂාව මෙම ලැයිස්තුව අවහිර කළ බැවින් එය කිසි විටෙක ස්වේච්ඡා සේවකයින්ට පිරිනමන්නේ නැත.", // TODO verify
      title: "ශ්‍රේණිගත ගැළපීම්", // TODO verify
      description: "සෑම ස්වේච්ඡා සේවක සහ දන්සල් ස්ථාන යුගලයක්ම 100 න් ලකුණු කර ඇත.", // TODO verify
      rank: "ශ්‍රේණිය", // TODO verify
      volunteer: "ස්වේච්ඡා සේවකයා", // TODO verify
      point: "දන්සල් ස්ථානය", // TODO verify
      score: "ලකුණු", // TODO verify
      breakdown: "ලකුණු විස්තරය", // TODO verify
      trip: "මිනිත්තු {minutes} ගමන · {time} ට පැමිණේ", // TODO verify
      showing: "සුදුසු විකල්ප {total} න් ඉහළම {count}", // TODO verify
      none: "දැන් සුදුසු ස්වේච්ඡා සේවකයෙකු නැත", // TODO verify
      noneBody: "සෑම විකල්පයක්ම අවම වශයෙන් එක් දැඩි නීතියක් කඩයි. පහත පෙරූ ලැයිස්තුව බලන්න.", // TODO verify
      excludedTitle: "දැඩි නීති මගින් විකල්ප {count} ක් පෙරා ඇත", // TODO verify
      excludedHint: "දැඩි නීති: දැන් ලබා ගත හැකි, ප්‍රමාණවත් ඉඩ, ආරක්ෂක ඔරලෝසුව අවසන් වීමට මිනිත්තු 15 කට පෙර පැමිණීම, ස්ථානය විවෘතයි, සතිපතා දැනුම්දීම් සීමාවට අඩුයි.", // TODO verify
      fairness: "සාධාරණත්වය −{points}", // TODO verify
      scoreLabel: "ලකුණු 100 න් {score}", // TODO verify
    },
    factor: {
      timeMargin: "කාල ඉඩ", // TODO verify
      detour: "අපගමනය", // TODO verify
      capacity: "ධාරිතා ගැළපීම", // TODO verify
      demand: "ස්ථාන ඉල්ලුම", // TODO verify
      dietary: "ආහාර ගැළපීම", // TODO verify
    },
    factorValue: "{label}: {weight} න් {points}", // TODO verify
    vehicle: {
      walk: "පයින්", // TODO verify
      bicycle: "බයිසිකලය", // TODO verify
      scooter: "ස්කූටරය", // TODO verify
      three_wheeler: "ත්‍රීරෝද රථය", // TODO verify
      car: "මෝටර් රථය", // TODO verify
    },
    difficulty: {
      title: "එකතු කිරීමේ අපහසුව", // TODO verify
      easy: "පහසු", // TODO verify
      moderate: "මධ්‍යම", // TODO verify
      heavy: "බර", // TODO verify
      new_donor: "නව පරිත්‍යාගශීලී", // TODO verify
    },
    forecast: {
      title: "අතිරික්ත අනාවැකිය", // TODO verify
      description: "{donor}, මෙම සිකුරාදා", // TODO verify
      range: "කොටස් {low}–{high}", // TODO verify
      poya: "පොහොය දිනය", // TODO verify
      rainy: "වැසි සහිත සවස", // TODO verify
    },
    screening: {
      title: "ලැයිස්තු පරීක්ෂාව", // TODO verify
      ok: "සලකුණු නැත", // TODO verify
      check: "පරීක්ෂාවක් අවශ්‍යයි", // TODO verify
      block: "අවහිර කර ඇත", // TODO verify
      never: "පරීක්ෂාවට අවහිර කිරීමට හෝ සලකුණු කිරීමට පමණක් හැක. එය කිසි විටෙක ආහාර අනුමත නොකරයි.", // TODO verify
    },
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
