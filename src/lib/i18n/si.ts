import type { PartialDictionary } from "./types";

/**
 * Sinhala. Every string here is a first draft and must be checked by a native
 * speaker before the demo. Missing keys fall back to English.
 * Personas, business names and place names stay in English on purpose, so they
 * match across languages (they are fictional proper nouns).
 */
export const si: PartialDictionary = {
  designSystem: {
    layout: {
      stickyPrimary: "ලැයිස්තුව ප්‍රකාශ කරන්න", // TODO verify
      stickySecondary: "කෙටුම්පත සුරකින්න", // TODO verify
      stickyFiller: "පෝරම ක්ෂේත්‍ර මෙහි තිබෙනු ඇත. දුරකථනයක අනුචලනය කරන්න, ක්‍රියා ළඟා විය හැකිව පවතී.", // TODO verify
      stickyBody: "පිටුවේ ප්‍රධාන ක්‍රියාව. ජංගමයේ එය තිරයේ පහළට, පහළ සංචාලනයට ඉහළින්, සම්පූර්ණ පළල බොත්තම් සමඟ ඇලී පවතී. 768px සිට එය දකුණට පෙළගැසී පේළියේ පවතී.", // TODO verify
      stickyTitle: "StickyActionBar",
      dialogConfirmed: "එකතු කිරීම තහවුරුයි (උදාහරණයක් පමණි).", // TODO verify
      dialogConfirm: "එකතු කිරීම තහවුරු කරන්න", // TODO verify
      dialogCancel: "අවලංගු කරන්න", // TODO verify
      dialogExampleBody: "තාප පරිවාරක බෑගයක් ගෙනෙන්න. සත්කාරකයා පැමිණි විට ආහාර පරීක්ෂා කරයි.", // TODO verify
      dialogExampleDescription: "Sunrise Bakery · බත් සහ කරි, කොටස් 40. රාත්‍රී 9:30 දක්වා ආරක්ෂිතයි.", // TODO verify
      dialogExampleTitle: "එකතු කිරීම තහවුරු කරන්න", // TODO verify
      dialogOpen: "උදාහරණය විවෘත කරන්න", // TODO verify
      dialogBody: "එක් සංරචකයක්, එකම props: 768px ට අඩු පහළ පත්‍රයක් (Drawer) සහ 768px සිට මැද Dialog එකක්.", // TODO verify
      dialogTitle: "ResponsiveDialog",
      sampleKottu: "එළවළු කොත්තු · කොටස් 18", // TODO verify
      sampleBread: "පාන් සහ බනිස් · කොටස් 25", // TODO verify
      sampleRice: "බත් සහ කරි · කොටස් 40", // TODO verify
      colStatus: "තත්ත්වය", // TODO verify
      colSafeUntil: "ආරක්ෂිත වේලාව", // TODO verify
      colDonor: "පරිත්‍යාගශීලියා", // TODO verify
      colFood: "ආහාර", // TODO verify
      tableCaption: "උදාහරණ බේරා ගැනීම් (කෘත්‍රිම)", // TODO verify
      tableBody: "වාර්තා ලැයිස්තු ජංගමයේ කාඩ්පත් ලෙසද, තීරු පරිලෝකනය උදව් වන 768px සිට වගුවක් ලෙසද පෙන්වයි. පළල් වගු පිටුව නොව ඒවායේම ප්‍රදේශය තුළ අනුචලනය වේ.", // TODO verify
      tableTitle: "කාඩ්පත් → වගුව", // TODO verify
      pageContainerWide: "wide · ඝන උපකරණ පුවරු", // TODO verify
      pageContainerDefault: "default · බොහෝ පිටු", // TODO verify
      pageContainerNarrow: "narrow · පෝරම සහ කියවීම", // TODO verify
      pageContainerBody: "පිටු අන්තර්ගතය මැදට ගෙන සම්මත මායිම් එක් කරයි (16px, 640px සිට 24px, 1024px සිට 32px). පළල: narrow (max-w-3xl), default (max-w-6xl), wide (max-w-7xl).", // TODO verify
      pageContainerTitle: "PageContainer",
      appShellLive: "සජීවී වැඩ අවකාශයක් විවෘත කරන්න", // TODO verify
      breakpointDesktop: "ඩෙස්ක්ටොප්", // TODO verify
      breakpointTablet: "ටැබ්ලට්", // TODO verify
      breakpointMobile: "ජංගම", // TODO verify
      appShellDesktop: "1024px සහ ඉහළ: ලේබල සහිත සම්පූර්ණ පැති තීරුව සහ ඉහළ තීරුව.", // TODO verify
      appShellTablet: "768–1023px: පැති තීරුව අයිකන තීරුවකට හකුළා ඇත, ලේබල ඉඟි ලෙස. එය විහිදුවිය හැක.", // TODO verify
      appShellMobile: "768px ට අඩු: ඉහළ තීරුව සහ පහළ සංචාලනය. \"තවත්\" සම්පූර්ණ මෙනුව පත්‍රයක් ලෙස විවෘත කරයි.", // TODO verify
      appShellBody: "සෑම භූමිකා වැඩ අවකාශයක්ම AppShell තුළ පෙන්වයි. සෑම භූමිකාවක්ම තමන්ගේම සංචාලන අයිතම props ලෙස ලබා දෙයි.", // TODO verify
      appShellTitle: "AppShell",
      description: "සැබෑ ප්‍රතිචාරාත්මක වෙබ් යෙදුමක්, කිසිවිටෙක දුරකථන අනුරුවක් නොවේ. මුලින්ම 360px සඳහා මෝස්තර ලියන්න, ඉන්පසු md (768px) සහ lg (1024px) වෙනස්කම් එක් කරන්න. එක් එක් රටාව මාරු වන ආකාරය දැකීමට මෙම කවුළුවේ ප්‍රමාණය වෙනස් කරන්න.", // TODO verify
      title: "පිරිසැලසුම සහ ප්‍රතිචාරාත්මක රටා", // TODO verify
    },
    modes: {
      description: "මෙම උපාංගයේ සුරැකේ. ඒවා <html> මූලද්‍රව්‍යයේ data-text සහ data-contrast සකසන නිසා සම්පූර්ණ යෙදුම ප්‍රතිචාර දක්වයි.", // TODO verify
      title: "ප්‍රවේශ්‍යතා ප්‍රකාර", // TODO verify
    },
    cards: {
      emptyAction: "මාර්ගය වෙනස් කරන්න", // TODO verify
      emptyBody: "Katubedda සහ Dehiwala අතර ආහාර ලැයිස්තුගත කළ විට අපි ඔබට දන්වන්නෙමු.", // TODO verify
      emptyTitle: "ඔබේ මාර්ගයේ තවම මෙහෙයුම් නැත", // TODO verify
      listingAction: "විස්තර බලන්න", // TODO verify
      listingBody: "Hashini සඳහා යෝජිතයි: ඇයගේ Katubedda → Dehiwala මාර්ගයේ, මිනිත්තු 4 ක අමතර ගමනක්.", // TODO verify
      listingMeta: "Sunrise Bakery · Moratuwa",
      listingTitle: "බත් සහ කරි, කොටස් 20", // TODO verify
      statCo2Note: "පිසූ බත් සඳහා සාමාන්‍ය විමෝචන මත පදනම්ව.", // TODO verify
      statCo2: "මෙම සතියේ වළක්වාගත් CO₂e", // TODO verify
      statOnTime: "වෙලාවට කළ එකතු කිරීම්", // TODO verify
      statMeals: "ස්ථානයේ බෙදූ ආහාර වේල්", // TODO verify
      sectionAction: "සියල්ල බලන්න", // TODO verify
      sectionDescription: "විකල්ප ක්‍රියාවක් සහිත කොටස් ශීර්ෂයක්.", // TODO verify
      sectionTitle: "අද St. Anne's Hall හි", // TODO verify
      description: "කොටස් ශීර්ෂ, සංඛ්‍යා ටයිල්, කාඩ්පත් සහ හිස් තත්ත්ව.", // TODO verify
      title: "කාඩ්පත් සහ පිරිසැලසුම", // TODO verify
    },
    toasts: {
      errorBody: "ආරක්ෂිත කාලය ඉක්මවූ ආහාර ගැළපිය නොහැක.", // TODO verify
      errorTitle: "මෙම ලැයිස්තුව කල් ඉකුත් වී ඇත", // TODO verify
      warningBody: "Hashini මිනිත්තු 12 ක් දුරින්. ආහාර වසා තබන්න.", // TODO verify
      warningTitle: "ආරක්ෂිත කාලය මිනිත්තු 45 ක් ඉතිරියි", // TODO verify
      successBody: "Moratuwa මාර්ගයේ ස්වේච්ඡා සේවකයින්ට දැන් එය පෙනේ.", // TODO verify
      successTitle: "ලැයිස්තුව ප්‍රකාශයට පත් කළා", // TODO verify
      error: "දෝෂ පණිවිඩය", // TODO verify
      warning: "අනතුරු ඇඟවීමේ පණිවිඩය", // TODO verify
      success: "සාර්ථක පණිවිඩය", // TODO verify
      description: "සෑම සාර්ථකත්වයක්, අනතුරු ඇඟවීමක් සහ දෝෂයක් සඳහා ප්‍රතිචාරය sonner හරහා යයි.", // TODO verify
      title: "දැනුම්දීම් පණිවිඩ", // TODO verify
    },
    badges: {
      variant: {
        destructive: "විනාශකාරී", // TODO verify
        outline: "දාර සහිත", // TODO verify
        secondary: "ද්විතීයික", // TODO verify
        default: "සාමාන්‍ය", // TODO verify
      },
      base: "මූලික ලාංඡන ප්‍රභේද", // TODO verify
      ai: "AI ලේබලය", // TODO verify
      status: "බේරා ගැනීමේ තත්ත්වය", // TODO verify
      description: "තත්ත්වය සැමවිටම අයිකනයක් වචනයක් සමඟ යුගල කරයි. වර්ණය කිසිවිටෙක එකම සංඥාව නොවේ.", // TODO verify
      title: "ලාංඡන", // TODO verify
    },
    forms: {
      voiceReminders: "හඬ සටහන් සිහිකැඳවීම්", // TODO verify
      pickupOptions: {
        hour: "පැයක් ඇතුළත", // TODO verify
        thirty: "මිනිත්තු 30 ක් ඇතුළත", // TODO verify
        now: "දැන්", // TODO verify
      },
      pickup: "එකතු කිරීමේ කාලය", // TODO verify
      dairy: "කිරි නිෂ්පාදන අඩංගුයි", // TODO verify
      nuts: "ඇට වර්ග අඩංගුයි", // TODO verify
      allergens: "අසාත්මිකතා", // TODO verify
      storageOptions: {
        chilled: "සිසිල්ව, 5 °C ට අඩු", // TODO verify
        hot: "උණුසුම්ව, 63 °C ට වැඩි", // TODO verify
        room: "කාමර උෂ්ණත්වය (පැය 2 කාලය)", // TODO verify
      },
      storagePlaceholder: "ගබඩා කිරීම තෝරන්න", // TODO verify
      storage: "ආහාර ගබඩා කර ඇත්තේ කෙසේද?", // TODO verify
      notesPlaceholder: "උදා. පිටුපස දොරෙන් Ruwan ගැන අසන්න", // TODO verify
      notes: "ස්වේච්ඡා සේවකයාට සටහන්", // TODO verify
      businessNameError: "ඔබේ ව්‍යාපාරයේ නම ඇතුළත් කරන්න", // TODO verify
      businessNamePlaceholder: "උදා. Sunrise Bakery", // TODO verify
      businessName: "ව්‍යාපාරයේ නම", // TODO verify
      description: "ආදාන 44px උස සහ 16px පෙළ ඇති නිසා දුරකථන විශාලනය නොකරයි. පිරික්සුම් කොටු, රේඩියෝ සහ ස්විච වටා 44px තට්ටු ප්‍රදේශයක් ඇත.", // TODO verify
      title: "පෝරම පාලන", // TODO verify
    },
    buttons: {
      iconLast: "ලේබලය + අයිකනය", // TODO verify
      iconFirst: "අයිකනය + ලේබලය", // TODO verify
      next: "ඊළඟ පියවර", // TODO verify
      settings: "සැකසුම්", // TODO verify
      add: "ලැයිස්තුවක් එක් කරන්න", // TODO verify
      withIcon: "ආහාර ලැයිස්තුගත කරන්න", // TODO verify
      disabled: "අක්‍රිය", // TODO verify
      size: {
        lg: "විශාල", // TODO verify
        default: "සාමාන්‍ය", // TODO verify
        sm: "කුඩා", // TODO verify
        xs: "ඉතා කුඩා", // TODO verify
      },
      variant: {
        link: "සබැඳිය", // TODO verify
        destructive: "විනාශකාරී", // TODO verify
        ghost: "විනිවිද", // TODO verify
        outline: "දාර සහිත", // TODO verify
        secondary: "ද්විතීයික", // TODO verify
        default: "ප්‍රධාන", // TODO verify
      },
      states: "තත්ත්ව", // TODO verify
      icons: "අයිකන බොත්තම්", // TODO verify
      sizes: "ප්‍රමාණ", // TODO verify
      variants: "ප්‍රභේද", // TODO verify
      description: "සෑම ප්‍රමාණයක්ම අවම වශයෙන් 44px උසයි. ඒවා හරහා යාමට සහ නාභිගත වළල්ල දැකීමට Tab ඔබන්න.", // TODO verify
      title: "බොත්තම්", // TODO verify
    },
    type: {
      tamilSample: "பாதுகாப்பான உணவு, தன்சல் மையத்திற்கு",
      sinhalaSample: "සෞඛ්‍යාරක්ෂිත ආහාර, දන්සල වෙත",
      tamil: "දෙමළ", // TODO verify
      sinhala: "සිංහල", // TODO verify
      scripts: "දේශීය අකුරු", // TODO verify
      scale: {
        caption: "සිරස්තලය", // TODO verify
        small: "කුඩා", // TODO verify
        body: "ප්‍රධාන පෙළ", // TODO verify
        bodyLarge: "විශාල ප්‍රධාන පෙළ", // TODO verify
        h3: "ශීර්ෂය 3", // TODO verify
        h2: "ශීර්ෂය 2", // TODO verify
        h1: "ශීර්ෂය 1", // TODO verify
        display: "ප්‍රදර්ශන", // TODO verify
      },
      sample: "නැවුම් බත් සහ කරි, ප.ව. 2:30 දක්වා ආරක්ෂිතයි", // TODO verify
      description: "ලතින් පෙළට Inter, දේශීය අකුරු සඳහා Noto Sans Sinhala සහ Noto Sans Tamil, එක් අකුරු පෙළක. මූලික 16px, පේළි උස 1.5.", // TODO verify
      title: "අකුරු සැකසුම", // TODO verify
    },
    colours: {
      wcag: {
        Fail: "AA ට අඩුයි", // TODO verify
        AA: "AA",
        "AA Large": "AA විශාල", // TODO verify
        AAA: "AAA",
      },
      measuring: "මනිමින්…", // TODO verify
      decorative: "අලංකාර බෙදුම් රේඛා පමණි", // TODO verify
      uiFail: "3:1 ට අඩුයි", // TODO verify
      uiPass: "UI සඳහා 3:1 සපුරයි", // TODO verify
      vsBackground: "පසුබිමට එරෙහිව", // TODO verify
      onSurface: "පෘෂ්ඨය මත පෙළ", // TODO verify
      text: "පෙළ", // TODO verify
      surface: "පෘෂ්ඨය", // TODO verify
      groups: {
        charts: "ප්‍රස්තාර", // TODO verify
        lines: "රේඛා සහ නාභිගත කිරීම", // TODO verify
        status: "තත්ත්වය", // TODO verify
        brand: "සන්නාමය සහ පෘෂ්ඨ", // TODO verify
      },
      description: "Hex අගය globals.css හි OKLCH ටෝකන වලින් පරිවර්තනය කර ඇත. අනුපාතය යනු එහි පෘෂ්ඨය මත පෙළ වර්ණයයි: ප්‍රධාන පෙළ සඳහා AA අවම 4.5:1, විශාල පෙළ සහ UI කොටස් සඳහා 3:1.", // TODO verify
      title: "වර්ණ", // TODO verify
    },
    nav: "මෙම පිටුවේ", // TODO verify
    intro: "Daily Dansal මූලාකෘතිය සඳහා ටෝකන, අකුරු සහ සංරචක. වර්ණ අගයන් සහ වෙනස අනුපාත පිටුවෙන් සජීවීව කියවේ, එබැවින් නැවත පරීක්ෂා කිරීමට ප්‍රකාර මාරු කරන්න.", // TODO verify
    title: "නිර්මාණ පද්ධතිය", // TODO verify
  },
  guidedDemo: {
    steps: {
      end: {
        body: "ලැයිස්තුව → ගැළපීම → එකතු කිරීම → බලපෑම, ආදර්ශන කාලයෙන් මිනිත්තු 30 ක් පමණ තුළ. අවසන් කිරීමට අවසන් කරන්න ඔබන්න.", // TODO verify
        title: "එක් පරිත්‍යාගයක්, මුල සිට අග දක්වා", // TODO verify
      },
      sms: {
        body: "ස්ථානය විවෘත වූ විට Kamala ගේ බෙදාගත් සරල දුරකථනයට සරල SMS එකක් ලැබේ. යෙදුමක්, ගිණුමක් හෝ ප්‍රශ්න නැහැ.", // TODO verify
        title: "ඕනෑම කෙනෙකුට ආහාර ලැබිය හැකියි", // TODO verify
      },
      impact: {
        body: "ස්ථානයේ සේවය කළ ආහාර වේල් සහ වළක්වාගත් අපතේ යාම, ස්තූතියක් සමඟ, බෙදාගැනීමට සූදානම්. කවුරු කෑවාදැයි කිසිවිටෙක නොවේ.", // TODO verify
        title: "Ruwan බලපෑම දකී", // TODO verify
      },
      hostCheck: {
        body: "බනිස් පැමිණ ඇත. සත්කාරකයා කාලය, ඇසුරුම සහ පෙනුම පරීක්ෂා කරයි. ලකුණු නිකුත් වන්නේ මෙම පරීක්ෂාවෙන් පසුව පමණි.", // TODO verify
        title: "St. Anne's පැමිණි විට පරීක්ෂා කරයි", // TODO verify
      },
      mission: {
        body: "ඇය පිළිගත්තා. එක් එක් කෙළවරේ කේත පිවිසුමක් සහ කෙටි පිරික්සුම් ලැයිස්තුවක් භාරදීම ආරක්ෂිතව වාර්තාගත කරයි.", // TODO verify
        title: "එකතු කර භාර දෙන්න", // TODO verify
      },
      offer: {
        body: "ඇගේ ගමනේ කෙටි අතුරු මාර්ගයක්, රැගෙන යාමේ වේලාව සහ එය කොතරම් අපහසුද යන්න සමඟ.", // TODO verify
        title: "Hashini ට ඉල්ලීම ලැබේ", // TODO verify
      },
      whyMatch: {
        body: "ඉල්ලීම දැනටමත් මෙම මාර්ගයේ යන Hashini වෙත යයි. සෑම අනුකරණ ලකුණක්ම එහි හේතු පෙන්වයි.", // TODO verify
        title: "මෙම ගැළපීම ඇයි?", // TODO verify
      },
      safetyClock: {
        body: "කාමර උෂ්ණත්වයේ පිසූ ආහාර පැය 2 ක් ආරක්ෂිතයි (WHO Five Keys). ඔරලෝසුව අවසන් වූ විට ලැයිස්තුව අගුළු වැටේ.", // TODO verify
        title: "ආරක්ෂිත ඔරලෝසුව", // TODO verify
      },
      quickList: {
        body: "හඬ සටහනක් හෝ ඡායාරූපයක් කෙටුම්පතක් බවට පත්වේ (AI අනුකරණය). ආරක්ෂාව තීරණය කරන්නේ නීති මඟින් මිස AI මඟින් නොවේ.", // TODO verify
        title: "කතා කරන්න, ඡායාරූපයක් ගන්න හෝ ටයිප් කරන්න", // TODO verify
      },
      donorHome: {
        body: "Ruwan ළඟ බනිස් ඉතිරි වී ඇත. ඒවා ලැයිස්තු කිරීමට ඔහුගේ දුරකථනයෙන් මිනිත්තුවකට අඩු කාලයක් ගතවේ.", // TODO verify
        title: "Sunrise Bakery හි වසන වේලාව", // TODO verify
      },
    },
    end: "ආදර්ශනය අවසන් කරන්න", // TODO verify
    finish: "අවසන් කරන්න", // TODO verify
    next: "ඊළඟ", // TODO verify
    back: "ආපසු", // TODO verify
    progress: "පියවර {total} න් {n}", // TODO verify
  },
  usability: {
    demo: {
      play: "මඟපෙන්වන ආදර්ශනය වාදනය කරන්න", // TODO verify
      hint: "වීඩියෝව සඳහා, පැති හතරම හරහා එක් පරිත්‍යාගයක් පියවරෙන් පියවර පෙන්වයි. ආදර්ශන දත්ත යළි සකසයි.", // TODO verify
      title: "මඟපෙන්වන ආදර්ශනය", // TODO verify
    },
    results: {
      phase: {
        done: "සම්පූර්ණයි", // TODO verify
        feedback: "ප්‍රතිචාර බලාපොරොත්තුවෙන්", // TODO verify
        intro2: "ක්‍රියාත්මකයි", // TODO verify
        running: "ක්‍රියාත්මකයි", // TODO verify
        intro1: "ආරම්භ කර නැත", // TODO verify
      },
      outcome: {
        not_reached: "– ළඟා නොවුණා", // TODO verify
        skipped: "✗ මඟහැරියා", // TODO verify
        self: "✓ (අවසන් යැයි කීවා)", // TODO verify
        auto: "✓", // TODO verify
      },
      cols: {
        sus: "SUS",
        status: "තත්ත්වය", // TODO verify
        ease: "පහසුව", // TODO verify
        stuck: "හිරවීම්", // TODO verify
        errors: "දෝෂ", // TODO verify
        time: "කාලය (මිනි.)", // TODO verify
        tasks: "කාර්ය", // TODO verify
        scenario: "අවස්ථාව 2", // TODO verify
        device: "උපාංගය", // TODO verify
        role: "භූමිකාව", // TODO verify
        date: "දිනය", // TODO verify
        participant: "කේතය", // TODO verify
      },
      summary: "කාර්ය {done}/{total} · මිනිත්තු {time} · දෝෂ {errors} · හිරවීම් {stuck}", // TODO verify
      emptyBody: "සැසියක් ආරම්භ වූ විගස මෙහි පෙනේ.", // TODO verify
      empty: "තවම සැසි නැහැ", // TODO verify
      cleared: "ප්‍රතිඵල මැකිණි", // TODO verify
      clearConfirm: "ස්ථිරවම මකන්න", // TODO verify
      clearBody: "මෙය මෙම උපාංගයෙන් සැසි {count} ක් ස්ථිරවම මකයි. අවශ්‍ය නම් පළමුව CSV අපනයනය කරන්න.", // TODO verify
      clearTitle: "සියලු ප්‍රතිඵල මකන්නද?", // TODO verify
      clear: "ප්‍රතිඵල මකන්න", // TODO verify
      exported: "සැසි {count} ක් අපනයනය කළා", // TODO verify
      export: "CSV අපනයනය", // TODO verify
      label: "සැබෑ පරීක්ෂණ දත්ත — කැමැත්ත සහිතව එකතු කළ, නම් නැත.", // TODO verify
      hint: "මෙම උපාංගයේ ධාවනය කළ සෑම සැසියක්ම. CSV හි කාර්යයකට එක් පේළියක් ඇත.", // TODO verify
      title: "පරීක්ෂණ ප්‍රතිඵල", // TODO verify
      link: "ප්‍රතිඵල බලන්න", // TODO verify
    },
    sus: {
      items: {
        q10: "මෙම යෙදුම සමඟ ඉදිරියට යාමට පෙර මට බොහෝ දේ ඉගෙන ගැනීමට සිදු විය.", // TODO verify
        q9: "යෙදුම භාවිතයේදී මට ඉතා විශ්වාසයක් දැනුණි.", // TODO verify
        q8: "මට යෙදුම භාවිතය ඉතා අපහසු බව පෙනුණි.", // TODO verify
        q7: "බොහෝ දෙනා මෙම යෙදුම ඉතා ඉක්මනින් භාවිතයට ඉගෙන ගනු ඇතැයි මම සිතමි.", // TODO verify
        q6: "මෙම යෙදුමේ නොගැළපීම් වැඩිපුර ඇතැයි මම සිතුවෙමි.", // TODO verify
        q5: "මෙම යෙදුමේ විවිධ කාර්යයන් හොඳින් ඒකාබද්ධ වී ඇති බව මට පෙනුණි.", // TODO verify
        q4: "මෙම යෙදුම භාවිතයට මට තාක්ෂණික පුද්ගලයෙකුගේ සහාය අවශ්‍ය වනු ඇතැයි සිතමි.", // TODO verify
        q3: "යෙදුම භාවිතයට පහසු යැයි මම සිතුවෙමි.", // TODO verify
        q2: "මට යෙදුම අනවශ්‍ය ලෙස සංකීර්ණ බව පෙනුණි.", // TODO verify
        q1: "මම මෙම යෙදුම නිතර භාවිත කිරීමට කැමති යැයි සිතමි.", // TODO verify
      },
      agree: "දැඩි ලෙස එකඟයි", // TODO verify
      disagree: "දැඩි ලෙස එකඟ නොවේ", // TODO verify
      toggleHint: "විකල්ප, මිනිත්තු 2 ක් පමණ.", // TODO verify
      toggle: "පද්ධති භාවිත පහසුව පරිමාණය එක් කරන්න (ප්‍රශ්න 10)", // TODO verify
    },
    feedback: {
      errors: {
        susItem: "කරුණාකර මෙයට පිළිතුරු දෙන්න.", // TODO verify
        sus: "කරුණාකර ප්‍රශ්න 10 ටම පිළිතුරු දෙන්න, නැතහොත් ප්‍රශ්නාවලියේ සලකුණ ඉවත් කරන්න.", // TODO verify
        long: "කරුණාකර අකුරු 1000 ට අඩුවෙන් තබන්න.", // TODO verify
        ease: "1 සිට 5 දක්වා අංකයක් තෝරන්න.", // TODO verify
      },
      backToTest: "පරීක්ෂණ පිටුවට ආපසු", // TODO verify
      notYetBody: "පරීක්ෂණ පිටුවේ සැසියක් අරඹා පළමුව එහි කාර්ය අවසන් කරන්න.", // TODO verify
      notYet: "ප්‍රතිචාර බලාපොරොත්තු වන සැසියක් නැහැ", // TODO verify
      thanksBody: "ඔබේ පිළිතුරු ඔබේ කේතය සමඟ පමණක් මෙම උපාංගයේ සුරැකිණි.", // TODO verify
      thanks: "ඔබේ කාලයට ස්තූතියි", // TODO verify
      submit: "ප්‍රතිචාර යවන්න", // TODO verify
      noNames: "කරුණාකර නම් හෝ දුරකථන අංක ලියන්න එපා.", // TODO verify
      liked: "ඔබ කැමති වූයේ කුමකටද?", // TODO verify
      confusing: "ව්‍යාකූල වූයේ කුමක්ද?", // TODO verify
      easeHigh: "ඉතා පහසු", // TODO verify
      easeLow: "ඉතා අපහසු", // TODO verify
      ease: "සමස්තයක් ලෙස, එය කොතරම් පහසු වුණාද?", // TODO verify
      hint: "වැරදි පිළිතුරු නැහැ: අපි පරීක්ෂා කරන්නේ යෙදුම මිස ඔබ නොවේ.", // TODO verify
      title: "ඔබේ ප්‍රතිචාර", // TODO verify
    },
    panel: {
      expand: "කාර්යය පෙන්වන්න", // TODO verify
      collapse: "කාර්යය සඟවන්න", // TODO verify
      toFeedback: "ප්‍රතිචාර දෙන්න", // TODO verify
      allDoneBody: "ස්තූතියි! අවසාන පියවර: ඉක්මන් ප්‍රශ්න කිහිපයක්.", // TODO verify
      allDone: "සියලු කාර්ය අවසන්", // TODO verify
      autoDone: "{task} අවසන්", // TODO verify
      skip: "කාර්යය මඟහරින්න", // TODO verify
      stuck: "මට හිරවුණා", // TODO verify
      done: "අවසන්", // TODO verify
      start: "කාර්යය අරඹන්න", // TODO verify
      notStarted: "සූදානම්", // TODO verify
      progress: "අවස්ථාව {n} · කාර්යය {total} න් {i}", // TODO verify
      startScenario: "අවස්ථාව {n} අරඹන්න", // TODO verify
      scenario: "අවස්ථාව {n}", // TODO verify
      label: "භාවිත පරීක්ෂාව {code}", // TODO verify
    },
    tasks: {
      offline_volunteer: {
        E2: {
          hint: "සැකසුම් (ගියර් අයිකනය) → \"නොබැඳි බව අනුකරණය\" අක්‍රිය කරන්න.", // TODO verify
          title: "නැවත සබැඳි වී පිළිගැනීම සාර්ථක වූ බව පරීක්ෂා කරන්න.", // TODO verify
        },
        E1: {
          hint: "ඉල්ලීම මෙහෙයුම් පිටුවේ ඇත. යෙදුම එය දුරකථනයේ සුරකියි.", // TODO verify
          title: "දත්ත නොමැතිව Hashini ලෙස, කොත්තු ඉල්ලීම පිළිගන්න.", // TODO verify
        },
      },
      no_volunteer: {
        E3: {
          hint: "සත්කාරකයාගේ අද රෑ පිටුවේ \"ඔබට එකතු කළ හැකිද?\" සොයන්න.", // TODO verify
          title: "St. Anne's Hall ලෙස, බනිස් ඔබම එකතු කිරීමට එකඟ වන්න.", // TODO verify
        },
        E2: {
          hint: "\"තවමත් සොයමින්…\" කාඩ්පතේ විකල්ප ඇත.", // TODO verify
          title: "බලා නොසිට දැන්ම තවත් උදව් ඉල්ලන්න.", // TODO verify
        },
        E1: {
          hint: "පරිත්‍යාගශීලී මුල් පිටුවෙන් බනිස් 90 ලැයිස්තුව විවෘත කරන්න.", // TODO verify
          title: "Sunrise හි බනිස් 90 ට සිදුවන්නේ කුමක්දැයි සොයන්න.", // TODO verify
        },
      },
      unsafe_listing: {
        E2: {
          hint: "සලකුණු කළ බනිස් විවෘත කර ආරක්ෂණ පරීක්ෂාව අසන එක් එක් කරුණ තහවුරු කරන්න.", // TODO verify
          title: "කස්ටඩ් බනිස් ප්‍රකාශ කරන්න.", // TODO verify
        },
        E1: {
          hint: "පරිත්‍යාගශීලී මුල් පිටුවෙන් සලකුණු කළ අමු මාළු ලැයිස්තුව විවෘත කරන්න.", // TODO verify
          title: "අමු මාළු බෙදාගත නොහැක්කේ ඇයිදැයි සහ ඒ වෙනුවට කොහෙට යා හැකිදැයි සොයන්න.", // TODO verify
        },
      },
      normal: {
        T5: {
          hint: "දැනුම්දීම, හෝ පරිත්‍යාගශීලී මෙනුවේ බලපෑම උත්සාහ කරන්න.", // TODO verify
          title: "Sunrise Bakery ලෙස, මෙම පරිත්‍යාගයේ බලපෑම් කාඩ්පත සොයන්න.", // TODO verify
        },
        T4: {
          hint: "සත්කාරකයාගේ අද රෑ පිටුවේ පැමිණීමේ පරීක්ෂාව සොයන්න.", // TODO verify
          title: "St. Anne's Hall ලෙස, පැමිණි ආහාර පරීක්ෂා කර තහවුරු කරන්න.", // TODO verify
        },
        T3: {
          hint: "\"සක්‍රිය\" යටතේ මෙහෙයුම විවෘත කරන්න. එක් එක් පිවිසුම සඳහා ආදර්ශන කේතය තිරයේ පෙන්වයි.", // TODO verify
          title: "Sunrise වෙතින් බනිස් රැගෙන St. Anne's Hall වෙත භාර දෙන්න.", // TODO verify
        },
        T2: {
          hint: "ඉල්ලීම් ස්වේච්ඡා සේවකයාගේ මෙහෙයුම් පිටුවේ ඇත.", // TODO verify
          title: "Hashini ලෙස, එම බනිස් එකතු කිරීමේ ඉල්ලීම පිළිගන්න.", // TODO verify
        },
        T1: {
          hint: "පරිත්‍යාගශීලී මුල් පිටුවේ \"ඉතිරි ආහාර ලැයිස්තු කරන්න\" වෙතින් අරඹන්න.", // TODO verify
          title: "Sunrise Bakery ලෙස, අද රෑ ඉතිරි බනිස් ලැයිස්තු කරන්න.", // TODO verify
        },
      },
    },
    scenarios: {
      offline_volunteer: {
        description: "Hashini ට දත්ත නැහැ. කෙසේ හෝ කොත්තු ඉල්ලීම පිළිගෙන එය යැවෙන බව තහවුරු කරන්න.", // TODO verify
        title: "ස්වේච්ඡා සේවකයා නොබැඳිව", // TODO verify
      },
      no_volunteer: {
        description: "Sunrise හි බනිස් 90 කිසිවෙකුට ගත නොහැකියි. කාලය අවසන් වීමට පෙර දන්සල් ස්ථානයකට යවන්න.", // TODO verify
        title: "ස්වේච්ඡා සේවකයෙකු එකඟ නොවේ", // TODO verify
      },
      unsafe_listing: {
        description: "Sunrise හි ලැයිස්තු දෙකක් ආරක්ෂණ නීති මඟින් නතර කළා. ඇයිදැයි සොයා ඒවා විසඳන්න.", // TODO verify
        title: "අනාරක්ෂිත ලැයිස්තුව", // TODO verify
      },
      normal: {
        description: "අද රෑ ඉතිරි ආහාර ලැයිස්තු කර, එකතු කරවා, බලපෑම බලන්න.", // TODO verify
        title: "අවස්ථාව 1 · සාමාන්‍ය", // TODO verify
      },
    },
    devices: {
      laptop: "ලැප්ටොප්", // TODO verify
      tablet: "ටැබ්ලටය", // TODO verify
      phone: "දුරකථනය", // TODO verify
    },
    roles: {
      public: "සාමාන්‍ය ජනතාව", // TODO verify
      host: "දන්සල් ස්ථාන සත්කාරක", // TODO verify
      volunteer: "ස්වේච්ඡා සේවක", // TODO verify
      donor: "පරිත්‍යාගශීලී", // TODO verify
    },
    setup: {
      errors: {
        consent: "සහභාගිවන්නා එකඟ වූ බව තහවුරු කරන්න.", // TODO verify
        scenario: "අවස්ථාව 2 තෝරන්න.", // TODO verify
        device: "උපාංගය තෝරන්න.", // TODO verify
        role: "පරීක්ෂකයාගේ භූමිකාව තෝරන්න.", // TODO verify
        code: "P01 වැනි කේතයක් භාවිත කරන්න (P සහ ඉලක්කම් 3ක් දක්වා).", // TODO verify
      },
      startedHint: "කාර්ය කාඩ්පතේ \"අවස්ථාව 1 අරඹන්න\" ඔබන්න.", // TODO verify
      started: "{code} සැසිය ආරම්භ විය", // TODO verify
      submit: "සැසිය අරඹන්න", // TODO verify
      consent: "සහභාගිවන්නා සහභාගී වීමට එකඟ විය. කේතය, භූමිකාව, උපාංගය, කාල සහ ඔවුන්ගේ පිළිතුරු පමණක් සුරැකේ.", // TODO verify
      scenario: "අවස්ථාව 2 (ව්‍යතිරේකය)", // TODO verify
      device: "උපාංගය", // TODO verify
      role: "පරීක්ෂකයාගේ භූමිකාව", // TODO verify
      codeHint: "උදා: P01. කිසිවිටෙක නමක් නොවේ.", // TODO verify
      code: "සහභාගිවන්නාගේ කේතය", // TODO verify
      hint: "සහභාගිවන්නා සමඟ මෙය පුරවා, පසුව උපාංගය භාර දෙන්න.", // TODO verify
      title: "නව සැසියක්", // TODO verify
    },
    end: "සැසිය අවසන් කරන්න", // TODO verify
    active: "{code} සැසිය ක්‍රියාත්මකයි. කාර්ය කාඩ්පත තිරයේ පහළින් ඇත.", // TODO verify
    description: "මෙහෙයවන ලද සැසියක් ධාවනය කරන්න හෝ මඟපෙන්වන ආදර්ශනය වාදනය කරන්න. ප්‍රතිඵල මෙම උපාංගයේ පමණක් රැඳේ.", // TODO verify
    title: "භාවිතයේ පහසුව පරීක්ෂාව", // TODO verify
  },
  network: {
    settings: {
      offlineHint: "මෙය අක්‍රිය කරන තුරු ස්වේච්ඡා ක්‍රියා පිටතට යන පෙට්ටියේ රැඳේ.", // TODO verify
      offline: "නොබැඳි බව අනුකරණය කරන්න", // TODO verify
      poorHint: "ක්‍රියා තත්පර 3 ක් ගන්නා අතර පිටු සෙමින් පූරණය වේ.", // TODO verify
      poor: "දුර්වල සම්බන්ධතාවයක් අනුකරණය කරන්න", // TODO verify
      title: "සම්බන්ධතාවය", // TODO verify
    },
    smsHint: "දත්ත නැද්ද? පිළිගැනීමට SMS ඉල්ලීමට YES ලෙස පිළිතුරු දෙන්න.", // TODO verify
    simulatedOffline: "ඔබ නොබැඳිව සිටී (අනුකරණය). ක්‍රියා සුරැක පසුව යවනු ලැබේ.", // TODO verify
    waiting: {
      other: "යාවත්කාලීන {count} ක් රැඳී ඇත", // TODO verify
      one: "යාවත්කාලීන 1 ක් රැඳී ඇත", // TODO verify
    },
    syncFailed: {
      other: "යාවත්කාලීන {count} ක් යැවිය නොහැකි විය: ප්‍රමාද වැඩියි (ඉල්ලීම හෝ ආරක්ෂිත කාලය ඉක්මවා ඇත).", // TODO verify
      one: "යාවත්කාලීන 1 ක් යැවිය නොහැකි විය: ප්‍රමාද වැඩියි (ඉල්ලීම හෝ ආරක්ෂිත කාලය ඉක්මවා ඇත).", // TODO verify
    },
    synced: {
      other: "යාවත්කාලීන {count} ක් සමමුහුර්ත කළා", // TODO verify
      one: "යාවත්කාලීන 1 ක් සමමුහුර්ත කළා", // TODO verify
    },
    sending: "යවමින්…", // TODO verify
    queued: {
      later: "ඔබ නැවත සබැඳි වූ විට යවනු ලැබේ.", // TODO verify
      body: "මෙම දුරකථනයේ සුරැකිණි. ඔබ නැවත සබැඳි වූ විට යවනු ලැබේ.", // TODO verify
      title: "මෙම දුරකථනයේ සුරැකිණි", // TODO verify
    },
  },
  exceptions: {
    collect: {
      backDone: "පැමිණි ලෙස සලකුණු කළා. කරුණාකර පැමිණීමේ පරීක්ෂාව කරන්න.", // TODO verify
      back: "එය අප ළඟ ඇත", // TODO verify
      noDone: "ගැටලුවක් නැහැ. ඇසූ ස්වේච්ඡා සේවකයන්ට තවමත් එකඟ විය හැකියි.", // TODO verify
      yesDone: "ස්තූතියි. ඔබ එන බව {donor} දනී.", // TODO verify
      no: "අද රෑ නැහැ", // TODO verify
      yes: "ඔව්, අපි එකතු කරමු", // TODO verify
      hint: "ඔබේ කණ්ඩායමට එය ගෙනා හැකි නම්, ඔව් කියන්න. සුපුරුදු පරිදි පැමිණි විට පරීක්ෂා කරන්න.", // TODO verify
      ask: "{donor} හි {dish} කොටස් {portions}: කිසිදු ස්වේච්ඡා සේවකයෙකුට කලට ගත නොහැකියි.", // TODO verify
      title: "ඔබට එකතු කළ හැකිද?", // TODO verify
    },
    zeroPoints: "මෙම ගලවාගැනීම සඳහා ලකුණු ලබා දෙන්නේ නැහැ.", // TODO verify
    rejected: {
      title: "ස්ථානයේදී පිළිගත්තේ නැහැ", // TODO verify
    },
    expired: {
      body: "{time} ට පෙර කිසිවෙකුට එය වෙත ළඟා විය නොහැකි වූ නිසා එය අගුළු දමා ඇති අතර මිනිසුන්ට නොයයි. එය ඔබේ වරදක් නොවේ: උත්සාහයට ස්තූතියි. එය තවමත් කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යා හැකියි.", // TODO verify
      title: "ආරක්ෂිත කාලය අවසන්", // TODO verify
    },
    widened: {
      left: "ආරක්ෂිත ඔරලෝසුවේ මිනිත්තු {minutes} ක් ඉතිරියි.", // TODO verify
      volunteersOnly: "අපි ස්වේච්ඡා සේවකයන් {count} දෙනෙකුගෙන් එකවර ඇසුවා. පළමු එකඟතාවය ලැබෙන අය එය ගනී.", // TODO verify
      body: "අපි {point} ගෙන් (\"ඔබට එකතු කළ හැකිද?\") සහ ස්වේච්ඡා සේවකයන් {count} දෙනෙකුගෙන් එකවර ඇසුවා. පළමු එකඟතාවය ලැබෙන අය එය ගනී.", // TODO verify
      title: "අපි සෙවීම පුළුල් කළා", // TODO verify
    },
    looking: {
      waiting: "හරි. අපි දිගටම සොයා ඔබට දන්වන්නෙමු.", // TODO verify
      keepWaiting: "දිගටම රැඳී සිටින්න", // TODO verify
      askedNow: "ළඟම ස්ථානයෙන් සහ තවත් ස්වේච්ඡා සේවකයන්ගෙන් ඇසුවා.", // TODO verify
      askNow: "දැන්ම ස්ථානයෙන් සහ තවත් ස්වේච්ඡා සේවකයන්ගෙන් අසන්න", // TODO verify
      auto: "{time} ට (මිනිත්තු {minutes} ට අඩු කාලයක් ඉතිරි විට) අපි ළඟම දන්සල් ස්ථානයෙන් සහ ස්වේච්ඡා සේවකයන් 3 දෙනෙකුගෙන් එකවර අසමු.", // TODO verify
      noYes: "තවම කිසිවෙකු එකඟ වී නැහැ. අපි ඊළඟ ස්වේච්ඡා සේවකයන්ගෙන් අසමින් සිටිමු.", // TODO verify
      noneFit: "දැන් ඔබේ පැත්තට යන කිසිවෙකුට මෙපමණ ප්‍රමාණයක් ගෙනයා නොහැකියි.", // TODO verify
      title: "තවමත් සොයමින්…", // TODO verify
    },
    failed: "එය සාර්ථක වුණේ නැහැ. කරුණාකර නැවත උත්සාහ කරන්න.", // TODO verify
    withdrawn: "ලැයිස්තුව ඉවත් කළා. එකතු කරන්නැයි කිසිවෙකුගෙන් ඉල්ලන්නේ නැහැ.", // TODO verify
    withdraw: "ලැයිස්තුව ඉවත් කරන්න", // TODO verify
    check: {
      publish: "තහවුරු කර ප්‍රකාශ කරන්න", // TODO verify
      onHold: "සුරැකිණි නමුත් රඳවා ඇත: ගලවාගැනීමේ පිටුවේ එක් එක් කරුණ තහවුරු කරන්න හෝ නිවැරදි කරන්න.", // TODO verify
      liveHost: "ඔබ තහවුරු කළ කරුණු සත්කාරකයා පැමිණි විට පරීක්ෂා කරයි.", // TODO verify
      hostIntro: "{donor} මේවා තහවුරු කළා. කරුණාකර පළමුව මේවා බලන්න:", // TODO verify
      host: "සත්කාරකයාට මෙම කරුණු සමඟ \"⚠ පැමිණි විට පරීක්ෂා කරන්න\" පෙනේ.", // TODO verify
      confirm: {
        allergens: "මම ඇලර්ජන පරීක්ෂා කර ලේබලයේ සඳහන් කළෙමි", // TODO verify
        large: "කොටස් ගණන නිවැරදි බවත් ගෙනයාමට ඇසුරුම් කර ඇති බවත් මම තහවුරු කරමි", // TODO verify
        dairyEgg: "එය ආවරණය කර සිසිල්ව තබා ඇති බවත් තවමත් කෑමට සුදුසු බවත් මම තහවුරු කරමි", // TODO verify
      },
      legend: "තහවුරු කළ යුතු දේ", // TODO verify
      intro: "මේවා පෝරමයේ නිවැරදි කරන්න, නැතහොත් තහවුරු කිරීමට එකින් එක සලකුණු කරන්න. සියල්ල අවසන් වන තුරු කිසිවෙකුගෙන් එකතු කරන්නැයි ඉල්ලන්නේ නැහැ.", // TODO verify
      title: "කරුණාකර පළමුව කරුණු කිහිපයක් පරීක්ෂා කරන්න", // TODO verify
    },
    block: {
      notYou: "අන් අය ගැන සිතීමට ස්තූතියි. මෙය ආහාර ආරක්ෂණ නීතියක් මිස ඔබේ කුස්සිය ගැන තීරණයක් නොවේ.", // TODO verify
      why: {
        expired: "එහි පැය 2 ආරක්ෂිත කාලය දැනටමත් ඉක්මවා ඇති නිසා දැන් කෑමට ආරක්ෂිත නැහැ.", // TODO verify
        rawAtRoomTemp: "අමු මාළු, මස් හෝ බිත්තර කාමර උෂ්ණත්වයේ බෙදාගත නොහැකියි: පැය කිහිපයකින් අසනීප විය හැකියි.", // TODO verify
      },
      title: "මෙම ආහාර මිනිසුන් සමඟ බෙදාගත නොහැකියි", // TODO verify
    },
    alternatives: {
      fictional: "මූලාකෘතිය සඳහා කල්පිත හවුල්කරුවන්.", // TODO verify
      kinds: {
        animalFeed: "සත්ව ආහාර", // TODO verify
        compost: "කොම්පෝස්ට්", // TODO verify
      },
      body: "මිනිසුන්ට දිය නොහැකි ආහාර කුණු බඳුනට දමනවා වෙනුවට කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යැවිය හැකියි. මෙම හවුල්කරුවන් ප්‍රදේශයෙන් එකතු කරයි.", // TODO verify
      title: "එයට තවමත් යහපතක් කළ හැකියි", // TODO verify
    },
  },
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
    recipient: "ලබන්නා", // TODO verify
    donor: "දායකයා", // TODO verify
    volunteer: "ස්වේච්ඡා සේවකයා", // TODO verify
    host: "දන්සල් ස්ථාන සත්කාරක", // TODO verify
    personas: {
      host: "St. Anne's Hall",
      volunteer: "Hashini Perera",
      donorOrg: "Sunrise Bakery, Moratuwa",
      donor: "Ruwan Fernando",
      volunteerOrg: "Katubedda ↔ Dehiwala",
      hostOrg: "දන්සල් ස්ථානය, Moratuwa", // TODO verify
      recipient: "SMS පමණි · ගිණුමක් නැත", // TODO verify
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
      impact: "බලපෑම", // TODO verify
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
    draft: "කෙටුම්පත", // TODO verify
    no_volunteer: "තවම ස්වේච්ඡා සේවකයෙක් නැත", // TODO verify
    escalated: "ඉහළට යොමු කළා", // TODO verify
    cancelled: "අවලංගු කළා", // TODO verify
    rejected_at_hub: "පිළිගත්තේ නැත", // TODO verify
  },
  stat: {
    estimate: "ඇස්තමේන්තුව", // TODO verify
  },
  settings: {
    languages: {
      ta: "தமிழ்",
      si: "සිංහල",
      en: "English",
    },
    scenario: {
      hints: {
        rejected_at_hub: "St. Anne's හට Sunrise හි බනිස් පිළිගත නොහැකි විය. පරිත්‍යාගශීලියාට සහ Hashini ට ලැබුණු සටහන් සහ සහතික වාර්තාව බලන්න.", // TODO verify
        offline_volunteer: "Hashini ගේ දුරකථනය නොබැඳිව ඇත. කොත්තු ඉල්ලීම පිළිගෙන \"නොබැඳි බව අනුකරණය\" අක්‍රිය කරන්න.", // TODO verify
        no_volunteer: "කිසිවෙකුට ගෙනයා නොහැකි බනිස් 90. ඉහළ නැංවීම බැලීමට ඔරලෝසුව 20:08 පසු කරන්න.", // TODO verify
        unsafe_listing: "Sunrise හි අවහිර කළ අමු මාළු ලැයිස්තුවක් සහ පරීක්ෂා බලාපොරොත්තු වන බනිස් ඇත. පරිත්‍යාගශීලී → මුල් පිටුව විවෘත කරන්න.", // TODO verify
        happy_path: "සිකුරාදා 20:00. එක් පරිත්‍යාගයක් ලැයිස්තුවේ සිට බලපෑම දක්වා අනුගමනය කරන්න.", // TODO verify
      },
      names: {
        rejected_at_hub: "2d · ස්ථානයේදී ප්‍රතික්ෂේප විය", // TODO verify
        offline_volunteer: "2c · ස්වේච්ඡා සේවකයා නොබැඳිව", // TODO verify
        no_volunteer: "2b · ස්වේච්ඡා සේවකයෙකු නැත", // TODO verify
        unsafe_listing: "2a · අනාරක්ෂිත ලැයිස්තුව", // TODO verify
        happy_path: "1 · සාමාන්‍ය ගමන", // TODO verify
      },
      loaded: "පූරණය විය: {name}", // TODO verify
      load: "අවස්ථාව පූරණය කරන්න", // TODO verify
      label: "පරීක්ෂණ අවස්ථාව", // TODO verify
    },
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
    notify: {
      volunteerWithdrew: {
        body: "{volunteer} ට {dish} සඳහා වෙලාවට එන්න බැහැ. අපි දැන් වෙනත් ස්වේච්ඡා සේවකයින්ගෙන් අසමින් සිටිමු.", // TODO verify
        title: "වෙනත් ස්වේච්ඡා සේවකයෙකු සොයමින්", // TODO verify
      },
      rejectedDonor: {
        temperature: "{dish} {point} හිදී ආරක්ෂිත උෂ්ණත්වයක නොතිබූ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ.", // TODO verify
        other: "{point} හට {dish} ගැන ආරක්ෂක ගැටලුවක් තිබූ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. අපේ කණ්ඩායම කාරුණිකව ඔබව සම්බන්ධ කරගනීවි. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ.", // TODO verify
        not_as_listed: "{dish} {point} හිදී ලැයිස්තුවට නොගැළපුණු නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. අපේ කණ්ඩායම කාරුණිකව ඔබව සම්බන්ධ කරගනීවි. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ.", // TODO verify
        packaging: "{dish} {point} වෙත පැමිණියේ හානි වූ ඇසුරුමක් සමඟ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. ඊළඟ වතාවේ මුද්‍රා තැබූ බඳුන් උදව් වේ. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ.", // TODO verify
        time: "{dish} {point} වෙත ළඟා වන විට ආරක්ෂිත කාලය ඉක්මවා තිබූ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි: දැන් එය මිනිසුන්ට දෙන්න එපා. ඒ වෙනුවට කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ.", // TODO verify
      },
      flaggedCheck: {
        body: "කිසිවෙකුගෙන් රැගෙන යාමට ඉල්ලීමට පෙර {dish} ඔබේ පරීක්ෂාව බලාපොරොත්තුවෙන් සිටී.", // TODO verify
        title: "කරුණාකර කරුණු කිහිපයක් තහවුරු කරන්න", // TODO verify
      },
      expiredDonor: {
        body: "ආරක්ෂිත කාලය ({time}) ට පෙර කිසිවෙකුට {dish} වෙත ළඟා විය නොහැකි විය, එබැවින් එය අගුළු දමා ඇති අතර මිනිසුන්ට නොයයි. එය තවමත් කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යා හැක.", // TODO verify
        title: "අද රාත්‍රියේ උත්සාහ කළාට ස්තුතියි", // TODO verify
      },
      hostCollecting: {
        body: "{point} කණ්ඩායම {eta} පමණ {dish} රැගෙන යනු ඇත.", // TODO verify
        title: "{point} එය රැගෙන යයි", // TODO verify
      },
      collectRequest: {
        body: "{donor} වෙතින් {dish} කොටස් {portions}කට ස්වේච්ඡා සේවකයෙකු නැත. {safeUntil} දක්වා ආරක්ෂිතයි.", // TODO verify
        title: "ඔබට රැගෙන යා හැකිද?", // TODO verify
      },
      widened: {
        hostOnly: "{dish} සඳහා මිනිත්තු 45කට අඩු කාලයක් ඉතිරියි. ගැළපෙන ස්වේච්ඡා සේවකයෙකු නැති නිසා {point} හට එය රැගෙන යා හැකිදැයි ඇසුවෙමු.", // TODO verify
        body: "{dish} සඳහා මිනිත්තු 45කට අඩු කාලයක් ඉතිරිව ඇති නිසා අපි {point} සහ ස්වේච්ඡා සේවකයන් {count} දෙනෙකුගෙන් එකවර ඇසුවෙමු.", // TODO verify
        title: "සෙවීම පුළුල් කරමින්", // TODO verify
      },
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
      checkedIn: {
        title: "ස්වේච්ඡා සේවකයා පැමිණියා", // TODO verify
        body: "{volunteer} {dish} සඳහා ඔබේ දොරකඩ සිටී. භාරදීම විවෘත කරන්න.", // TODO verify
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
        not_as_listed: "{dish} ලැයිස්තුවට ගැළපුණේ නැහැ. මෙම බේරා ගැනීමට ලකුණු නැහැ.", // TODO verify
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
      not_as_listed: "ලැයිස්තුවට අනුව නොවේ", // TODO verify
      temperature: "ප්‍රමාණවත් ලෙස උණු හෝ සීතල නැත", // TODO verify
      packaging: "ඇසුරුම හානි වී හෝ විවෘතයි", // TODO verify
      time: "ප්‍රමාද වී පැමිණියා", // TODO verify
      other: "වෙනත් ආරක්ෂක ගැටලුවක්", // TODO verify
    },
    sms: {
      mealsReady: "Daily Dansal: {point} හි දැන් ආහාර වේල් {meals}ක් සූදානම්. {until} දක්වා සැමට විවෘතයි.", // TODO verify
      openTonight: "Daily Dansal: {point} අද රාත්‍රී {until} දක්වා විවෘතයි. ඕනෑම අයෙකුට නොමිලේ ආහාර.", // TODO verify
      broadcast: "Daily Dansal: {from}-{until} {point}, {address} හි නොමිලේ ආහාර. {food}. සැමට සාදරයෙන් පිළිගනිමු. BATH <සංඛ්‍යාව>, SI හෝ TA ලෙස පිළිතුරු දෙන්න.", // TODO verify
    },
    phone: {
      reply: {
        welcome: "Daily Dansal: නොමිලේ ආහාර සූදානම් වූ විට {point} වෙතින් SMS ලැබේ. සැමට සාදරයෙන් පිළිගනිමු. HELP = උදව්, STOP = නවත්වන්න.", // TODO verify
        bath: "ස්තුතියි. {point} ඔබව බලාපොරොත්තු වේ (පිඟාන {plates}). {from}-{until} සැමට නොමිලේ. කිසිදු ප්‍රශ්නයක් නැත.", // TODO verify
        bathInvalid: "කරුණාකර BATH සහ 1 සිට {max} දක්වා අංකයක් යවන්න, උදා: BATH 2.", // TODO verify
        language: "ඔබට දැන් සිංහලෙන් පණිවිඩ ලැබේ. ඉංග්‍රීසි සඳහා EN, දෙමළ සඳහා TA.", // TODO verify
        stop: "{point} වෙතින් තවදුරටත් SMS නොලැබේ. නැවත එක්වීමට START යවන්න. ආහාර සැමට නොමිලේ.", // TODO verify
        start: "නැවත සාදරයෙන් පිළිගනිමු. නොමිලේ ආහාර ඇති විට {point} වෙතින් SMS ලැබේ. HELP = උදව්.", // TODO verify
        help: "Daily Dansal: BATH <අංකය> = අද රෑ පිඟාන. SI = සිංහල. TA = දෙමළ. EN = English. STOP = SMS නවත්වන්න. START = නැවත එක්වන්න.", // TODO verify
        unknown: "සමාවන්න, තේරුණේ නැත. මූල පද සඳහා HELP යවන්න.", // TODO verify
        unsubscribed: "ඔබ දායක වී නැත. නැවත SMS ලබා ගැනීමට START යවන්න.", // TODO verify
      },
    },
  },
  donor: {
    dashboard: {
      cta: {
        title: "මට අතිරික්තයක් තිබේ", // TODO verify
        body: "අද රාත්‍රී ඉතිරි ආහාර විනාඩියකට අඩු කාලයකින් ලැයිස්තුගත කරන්න. ඔබ දෙසට දැනටමත් එන ස්වේච්ඡා සේවකයෙක් ඒවා එකතු කරයි.", // TODO verify
        button: "අතිරික්ත ආහාර ලැයිස්තුගත කරන්න", // TODO verify
      },
      forecast: {
        title: "අද රාත්‍රී පුරෝකථනය", // TODO verify
        range: "අද රාත්‍රී කොටස් {low}–{high}ක් විය හැක", // TODO verify
        none: "අද රාත්‍රිය පුරෝකථනයට තවම ප්‍රමාණවත් ඉතිහාසයක් නැත.", // TODO verify
        how: "මෙය ගණනය කරන්නේ කෙසේද?", // TODO verify
        howTitle: "පුරෝකථනය ක්‍රියා කරන ආකාරය", // TODO verify
        poya: "අද පෝය දිනයක් නිසා පුරෝකථනය ×1.3 කි.", // TODO verify
        rainy: "අද රාත්‍රී වැසි අපේක්ෂිත නිසා පුරෝකථනය ×0.8 කි.", // TODO verify
        disclaimer: "පසුගිය සන්ධ්‍යාවල සරල සාමාන්‍යයක් මිස පොරොන්දුවක් නොවේ. ඔබ සතුව ඇති දේ පමණක් ලැයිස්තුගත කරන්න.", // TODO verify
      },
      hold: {
        button: "අද රාත්‍රියට ස්වේච්ඡා සේවකයෙක් රඳවන්න", // TODO verify
        hint: "ඔබේ මාර්ගයේ ස්වේච්ඡා සේවකයෙකුගෙන් කොටස් {portions}ක් පමණ සඳහා {time} පමණ නිදහස්ව තබන්නැයි ඉල්ලයි.", // TODO verify
        held: "අද රාත්‍රියට ස්වේච්ඡා සේවකයෙක් රඳවා ඇත", // TODO verify
        heldHint: "ඔබේ මාර්ගයේ කෙනෙක් කොටස් {portions}ක් පමණ සඳහා {time} පමණ නිදහස්ව සිටී.", // TODO verify
        toast: "අද රාත්‍රී {time} පමණ සඳහා ස්වේච්ඡා සේවකයෙක් රඳවා ඇත", // TODO verify
        already: "අද රාත්‍රියට ඔබට දැනටමත් ස්වේච්ඡා සේවකයෙක් රඳවා ඇත.", // TODO verify
      },
      active: {
        title: "සක්‍රිය බේරාගැනීම්", // TODO verify
        empty: "සක්‍රිය බේරාගැනීම් නැත", // TODO verify
        emptyBody: "ඔබ අතිරික්ත ආහාර ලැයිස්තුගත කළ විට, ඒවා බෙදන තුරු මෙහි අනුගමනය කළ හැක.", // TODO verify
        status: "තත්ත්වය", // TODO verify
        items: "ආහාර", // TODO verify
        portions: "කොටස්", // TODO verify
        safeUntil: "ආරක්ෂිත දක්වා", // TODO verify
        details: "විස්තර", // TODO verify
        view: "බලන්න", // TODO verify
        viewLabel: "බේරාගැනීම බලන්න: {items}", // TODO verify
        portionsCount: "කොටස් {count}", // TODO verify
        minutesLeft: "විනාඩි {minutes}ක් ඉතිරියි", // TODO verify
        expired: "කල් ඉකුත්", // TODO verify
      },
      stats: {
        title: "ඔබේ බලපෑම", // TODO verify
        active: "දැන් සක්‍රිය", // TODO verify
        meals: "බෙදූ ආහාර වේල්", // TODO verify
        points: "විශ්වසනීයත්ව ලකුණු", // TODO verify
        rescues: "සම්පූර්ණ කළ බේරාගැනීම්", // TODO verify
      },
    },
    new: {
      title: "අතිරික්ත ආහාර ලැයිස්තුගත කරන්න", // TODO verify
      description: "ඉක්මන් පියවර තුනක්. ඔබ ලැයිස්තුගත කරන්න ඔබන තුරු කිසිවක් සජීවී නොවේ.", // TODO verify
      steps: {
        capture: "ග්‍රහණය", // TODO verify
        draft: "කෙටුම්පත පරීක්ෂා කරන්න", // TODO verify
        safety: "ආරක්ෂාව", // TODO verify
        label: "ලැයිස්තුගත කිරීමේ පියවර", // TODO verify
        stepOf: "පියවර {current} / {total}", // TODO verify
        done: "නිමයි", // TODO verify
        current: "වත්මන් පියවර", // TODO verify
      },
      back: "ආපසු", // TODO verify
      next: "ඊළඟ", // TODO verify
      submit: "ලැයිස්තුගත කරන්න", // TODO verify
      submitting: "ලැයිස්තුගත කරමින්…", // TODO verify
      capture: {
        title: "ඉතිරි වී ඇත්තේ කුමක්ද?", // TODO verify
        hint: "ඡායාරූපයක්, හඬ සටහනක් හෝ වචන කිහිපයක් එක් කරන්න. එකක් ප්‍රමාණවත්.", // TODO verify
        photo: "ඡායාරූපයක් ගන්න", // TODO verify
        photoRetake: "නැවත ඡායාරූපයක් ගන්න", // TODO verify
        photoRemove: "ඡායාරූපය ඉවත් කරන්න", // TODO verify
        photoAlt: "අතිරික්ත ආහාරවල ඔබේ ඡායාරූපය", // TODO verify
        photoLocal: "මෙම උපාංගයේම පවතී. කිසිවක් උඩුගත නොකෙරේ.", // TODO verify
        photoLowData: "අඩු දත්ත ප්‍රකාරයේ ඡායාරූප අක්‍රියයි. හඬ සටහනක් පටිගත කරන්න හෝ ටයිප් කරන්න.", // TODO verify
        voice: "හඬ සටහනක් පටිගත කරන්න", // TODO verify
        voiceRecording: "පටිගත කරමින්… {time}", // TODO verify
        voiceStop: "නවත්වන්න", // TODO verify
        voiceDone: "හඬ සටහන {time}", // TODO verify
        voiceRemove: "හඬ සටහන මකන්න", // TODO verify
        voiceSimulated: "අනුකරණයකි: ශබ්දයක් පටිගත නොවේ.", // TODO verify
        orText: "හෝ", // TODO verify
        description: "විස්තර කරන්න", // TODO verify
        descriptionPlaceholder: "උදා: බනිස් 18ක් සහ බත් පැකට් 6ක්", // TODO verify
      },
      draft: {
        title: "කෙටුම්පත පරීක්ෂා කරන්න", // TODO verify
        analysing: "ඔබේ ලැයිස්තුව විශ්ලේෂණය කරමින්…", // TODO verify
        checkTitle: "මෙය AI කෙටුම්පත් කළා — කරුණාකර පරීක්ෂා කරන්න", // TODO verify
        checkBody: "මෙය නීති මත පදනම් වූ අනුමානයකි. වැරදි ඕනෑම දෙයක් නිවැරදි කරන්න.", // TODO verify
        why: "ඇයි මේවා?", // TODO verify
        items: "ආහාර වර්ග", // TODO verify
        removeItem: "{item} ඉවත් කරන්න", // TODO verify
        addItem: "ආහාරයක් එක් කරන්න", // TODO verify
        addItemPlaceholder: "උදා: මාළු බනිස්", // TODO verify
        add: "එක් කරන්න", // TODO verify
        portions: "කොටස්", // TODO verify
        portionsHint: "1 සිට 200 දක්වා පූර්ණ සංඛ්‍යාවක්.", // TODO verify
        diet: "ආහාර රටාව", // TODO verify
        allergens: "විය හැකි අසාත්මිකතා", // TODO verify
        allergensHint: "ආහාරයේ තිබිය හැකි සෑම අසාත්මිකතාවක්ම සලකුණු කරන්න.", // TODO verify
        confirm: "අසාත්මිකතා නිවැරදි බව මම තහවුරු කරමි", // TODO verify
        redraft: "නැවත කෙටුම්පත් කරන්න", // TODO verify
      },
      safety: {
        title: "ආහාර ආරක්ෂාව", // TODO verify
        cooked: "පිසූ හෝ ගින්නෙන් ඉවත් කළ වේලාව", // TODO verify
        cookedHint: "දැන් ආදර්ශන වේලාව: {time}", // TODO verify
        storage: "එය තබා ඇත්තේ කෙසේද?", // TODO verify
        notes: "එකතු කිරීමේ සටහන් (විකල්ප)", // TODO verify
        notesPlaceholder: "උදා: පිටුපස දොරෙන් රුවන්ගෙන් අහන්න", // TODO verify
        preview: "ආරක්ෂක ඔරලෝසු පෙරදසුන", // TODO verify
        safeUntil: "{time} දක්වා ආරක්ෂිතයි", // TODO verify
        minutesLeft: "විනාඩි {minutes}ක් ඉතිරියි", // TODO verify
        expired: "දැනටමත් ආරක්ෂිත වේලාව ඉක්මවා ඇත", // TODO verify
      },
      errors: {
        capture: "ඡායාරූපයක්, හඬ සටහනක් හෝ කෙටි විස්තරයක් එක් කරන්න.", // TODO verify
        descriptionLong: "විස්තරය අකුරු 300ට අඩුවෙන් තබන්න.", // TODO verify
        items: "අවම වශයෙන් එක් ආහාරයක් එක් කරන්න.", // TODO verify
        itemLong: "ආහාර නම් අකුරු 40ට අඩුවෙන් තබන්න.", // TODO verify
        portions: "කොටස් 1 සිට 200 දක්වා පූර්ණ සංඛ්‍යාවක් විය යුතුය.", // TODO verify
        allergensConfirm: "කරුණාකර අසාත්මිකතා නිවැරදි බව තහවුරු කරන්න.", // TODO verify
        cookedTime: "පිසූ හෝ ගින්නෙන් ඉවත් කළ වේලාව ඇතුළත් කරන්න.", // TODO verify
        cookedFuture: "එම වේලාව අනාගතයේය. සැබවින්ම පිසූ වේලාව යොදන්න.", // TODO verify
        cookedExpired: "එම ආහාරය දැනටමත් ආරක්ෂිත වේලාව ඉක්මවා ඇති නිසා ලැයිස්තුගත කළ නොහැක.", // TODO verify
        notesLong: "එකතු කිරීමේ සටහන් අකුරු 200ට අඩුවෙන් තබන්න.", // TODO verify
        summary: "කරුණාකර සලකුණු කළ ක්ෂේත්‍ර නිවැරදි කරන්න ({count}).", // TODO verify
      },
      screen: {
        title: "මෙම ලැයිස්තුව තවම සජීවී කළ නොහැක", // TODO verify
        check: "ලැයිස්තුගත කිරීමට පෙර සත්කාරකයෙකු මෙය පරීක්ෂා කළ යුතුය:", // TODO verify
        block: "ආහාර ආරක්ෂක නීතියක් මෙම ලැයිස්තුව නැවැත්වුවා:", // TODO verify
      },
      live: "ලැයිස්තුව සජීවීයි. බේරාගන්නෙකු සොයමින්…", // TODO verify
    },
    rescue: {
      notFound: "බේරාගැනීම හමු නොවීය", // TODO verify
      notFoundBody: "ආදර්ශන යළි සැකසීමකින් එය මැකී ගොස් ඇති විය හැක.", // TODO verify
      back: "මුල් පිටුවට", // TODO verify
      loading: "බේරාගැනීම පූරණය වෙමින්…", // TODO verify
      listedAt: "{time} ට ලැයිස්තුගත කළා · කොටස් {portions}", // TODO verify
      headline: {
        draft: "කෙටුම්පතකි, තවම ලැයිස්තුගත කර නැත.", // TODO verify
        listed: "බේරාගන්නෙකු සොයමින්…", // TODO verify
        offered: "{volunteer} වෙත යෝජනා කළා. පිළිතුර බලාපොරොත්තුවෙන්.", // TODO verify
        matched: "{volunteer} {eta} පමණ එය එකතු කරයි.", // TODO verify
        picked_up: "{volunteer} {time} ට එය එකතු කළා.", // TODO verify
        delivered: "{point} වෙත භාර දුන්නා. සත්කාරක එය පරීක්ෂා කරමින්.", // TODO verify
        confirmed: "{point} ආහාර වේල් {meals}ක් බෙදුවා. ස්තූතියි!", // TODO verify
        flagged: "ආරක්ෂක නීතියක් මෙම ලැයිස්තුව සලකුණු කළා.", // TODO verify
        no_volunteer: "තවම නිදහස් ස්වේච්ඡා සේවකයෙක් නැත.", // TODO verify
        escalated: "ඉහළට යොමු කළා: අවට ඕනෑම ස්වේච්ඡා සේවකයෙකුට එය ගත හැක.", // TODO verify
        expired: "ආරක්ෂක ඔරලෝසුව අවසන් වූ නිසා එය එකතු කළ නොහැක.", // TODO verify
        rejected_at_hub: "{point} හට එය පිළිගත නොහැකි විය.", // TODO verify
        cancelled: "අවලංගු කළා.", // TODO verify
      },
      details: "ඔබ ලැයිස්තුගත කළ දේ", // TODO verify
      none: "නැත", // TODO verify
      match: {
        title: "මෙම ගැළපීම ඇයි?", // TODO verify
        score: "ගැළපීමේ ලකුණු {score}/100", // TODO verify
        volunteer: "ස්වේච්ඡා සේවකයා", // TODO verify
        point: "දන්සල් ස්ථානය", // TODO verify
        waiting: "ලැයිස්තුව සජීවී වූ විගස ගැළපීම ආරම්භ වේ.", // TODO verify
        factors: "ලකුණු විස්තරය", // TODO verify
        panel: "ගැළපීමේ විස්තර", // TODO verify
      },
      timeline: {
        title: "ප්‍රගතිය", // TODO verify
        pending: "තවම නැත", // TODO verify
        checkin: "{volunteer} {time} ට පැමිණියා", // TODO verify
        handover: "ඔබ {time} ට භාරදීම තහවුරු කළා", // TODO verify
        scanned: "{volunteer} ඔබේ භාරදීමේ කේතය ස්කෑන් කළා", // TODO verify
        state: {
          done: "අවසන්", // TODO verify
          current: "දැන්", // TODO verify
          upcoming: "තවම නැත", // TODO verify
          stopped: "මෙතැනින් නතර විය", // TODO verify
        },
      },
      volunteer: {
        title: "ඔබේ ස්වේච්ඡා සේවකයා", // TODO verify
        offeredTitle: "යෝජනා කළේ", // TODO verify
        eta: "{time} පමණ පැමිණේ", // TODO verify
        collected: "{time} ට එකතු කළා", // TODO verify
        offered: "පිළිගත්තොත් {time} පමණ එකතු කළ හැක", // TODO verify
      },
      point: {
        title: "ගමනාන්තය", // TODO verify
        arrives: "{time} පමණ පැමිණේ", // TODO verify
        delivered: "{time} ට භාර දුන්නා", // TODO verify
        openToAll: "සැමට විවෘතයි. ප්‍රශ්න නොඅසා ඕනෑම කෙනෙකුට මෙහි ආහාර ලබාගත හැක.", // TODO verify
      },
      chat: {
        open: "{name} ට පණිවිඩයක්", // TODO verify
        title: "{name} ට පණිවිඩයක්", // TODO verify
        description: "අනුකරණය කළ කතාබහ: කිසිවක් යවන්නේ නැත.", // TODO verify
        log: "පණිවිඩ", // TODO verify
        empty: "තවම පණිවිඩ නැත. ඉක්මන් පිළිතුරක් තෝරන්න.", // TODO verify
        quick: "ඉක්මන් පිළිතුරු", // TODO verify
        you: "ඔබ", // TODO verify
        sent: "පණිවිඩය යැව්වා (අනුකරණය)", // TODO verify
        replies: {
          ready: "ආහාර ඇසුරුම් කර සූදානම්.", // TODO verify
          backDoor: "කරුණාකර පිටුපස දොරට එන්න.", // TODO verify
          late: "කරුණාකර තව විනාඩි 5ක් දෙන්න.", // TODO verify
        },
        answers: {
          ready: "හොඳයි, ඉක්මනින් හමුවෙමු!", // TODO verify
          backDoor: "හරි, පිටුපස දොරට එන්නම්.", // TODO verify
          late: "කමක් නැහැ, මම ඉන්නම්.", // TODO verify
        },
      },
      handover: {
        bannerTitle: "{name} පැමිණියා", // TODO verify
        bannerBody: "ආහාර පරීක්ෂා කර භාර දෙන්න.", // TODO verify
        open: "භාරදීම අරඹන්න", // TODO verify
        showCode: "කේතය පෙන්වන්න", // TODO verify
        close: "වසන්න", // TODO verify
        title: "{name} ට භාර දෙන්න", // TODO verify
        description: "සෑම අයිතමයක්ම සලකුණු කර තහවුරු කරන්න. {name} ද කේතය ස්කෑන් කර තහවුරු කරයි.", // TODO verify
        checklist: "භාරදීමේ පිරික්සුම් ලැයිස්තුව", // TODO verify
        items: {
          sealed: "මුද්‍රා තබා වසා ඇත", // TODO verify
          withinSafeTime: "තවමත් ආරක්ෂිත කාලය තුළ", // TODO verify
          allergenLabel: "ආසාත්මිකතා ලේබලය අලවා ඇත", // TODO verify
          photo: "එකතු කිරීමේදී ඡායාරූපය (විකල්ප)", // TODO verify
        },
        withinHint: "ආරක්ෂිත ඔරලෝසුවෙන් පරීක්ෂා කළා: විනාඩි {minutes}ක් ඉතිරියි.", // TODO verify
        expiredHint: "ආරක්ෂිත ඔරලෝසුව ඉක්මවා ඇත. මෙය භාර නොදෙන්න.", // TODO verify
        requiredHint: "තහවුරු කිරීමට අවශ්‍ය අයිතම සලකුණු කරන්න.", // TODO verify
        readyHint: "සියල්ල සූදානම්. භාර දීමට තහවුරු කරන්න.", // TODO verify
        qr: "තහවුරු කිරීමට {name} මෙම කේතය ස්කෑන් කරයි", // TODO verify
        qrAlt: "මෙම ගලවා ගැනීමේ භාරදීමේ QR කේතය", // TODO verify
        confirm: "භාරදීම තහවුරු කරන්න", // TODO verify
        done: "භාරදීම තහවුරුයි. {name} කේතය ස්කෑන් කරයි.", // TODO verify
        failed: "භාරදීම තහවුරු කළ නොහැකි විය. ලැයිස්තුව සහ ආරක්ෂිත ඔරලෝසුව පරීක්ෂා කරන්න.", // TODO verify
        waiting: "{name} කේතය ස්කෑන් කරන තෙක් රැඳී සිටී", // TODO verify
        waitingBody: "ඔබ තහවුරු කළා. ස්වේච්ඡා සේවකයාටද තහවුරු කිරීමට කේතය පෙන්වන්න.", // TODO verify
      },
    },
    records: {
      title: "සහතික වාර්තාව", // TODO verify
      description: "සෑම භාරදීමක්ම පරීක්ෂා කර වේලාව සටහන් කර ඇත.", // TODO verify
      note: "සැලකිල්ලේ වාර්තාවකි, නීතිමය සහතිකයක් නොවේ.", // TODO verify
      emptyTitle: "තවම වාර්තා නැත", // TODO verify
      emptyBody: "ඔබ කරන සෑම ලැයිස්තුවක්ම එහි භාරදීමේ පරීක්ෂා සමඟ මෙහි දිස්වේ.", // TODO verify
      columns: {
        time: "ලැයිස්තු කළේ", // TODO verify
        items: "ආහාර", // TODO verify
        portions: "කොටස්", // TODO verify
        storage: "ගබඩා කිරීම", // TODO verify
        safeUntil: "ආරක්ෂිත වේලාව", // TODO verify
        donor: "ඔබේ තහවුරුව", // TODO verify
        volunteer: "ස්වේච්ඡා සේවක තහවුරුව", // TODO verify
        host: "සත්කාරක පරීක්ෂාව", // TODO verify
        open: "වාර්තාව විවෘත කරන්න", // TODO verify
      },
      cardMeta: "{time} · කොටස් {portions} · {storage} · {safeUntil} දක්වා ආරක්ෂිතයි", // TODO verify
      confirmedAt: "{time} ට තහවුරු කළා", // TODO verify
      notYet: "තවම නැත", // TODO verify
      host: {
        confirmed: "ආරක්ෂිතයි · ආහාර වේල් {meals}ක් බෙදුවා", // TODO verify
        rejected: "පිළිගත්තේ නැත: {reason}", // TODO verify
        waiting: "සත්කාරක පරීක්ෂාව බලාපොරොත්තුවෙන්", // TODO verify
      },
      view: "බලන්න", // TODO verify
      viewOne: "{item} සඳහා වාර්තාව බලන්න", // TODO verify
      back: "සියලු වාර්තා", // TODO verify
      print: "මුද්‍රණය / PDF ලෙස සුරකින්න", // TODO verify
      detailMeta: "{donor} · {date} · {time} ට ලැයිස්තු කළා", // TODO verify
      food: "ආහාර", // TODO verify
      cookedAt: "පිසූ හෝ ගින්නෙන් ඉවත් කළ වේලාව", // TODO verify
      confirmations: "තහවුරු කිරීම්", // TODO verify
      volunteerNamed: "ස්වේච්ඡා සේවකයා ({name})", // TODO verify
      hostNamed: "සත්කාරක ({point})", // TODO verify
      noChecklist: "තවම භාරදීමක් නැත.", // TODO verify
      yes: "ඔව්", // TODO verify
      no: "නැත", // TODO verify
      trail: "භාරදීමේ සටහන", // TODO verify
      kind: {
        point_checkin: "ස්වේච්ඡා සේවකයා ස්ථානයේදී පිවිසුම සලකුණු කළා", // TODO verify
        checkin: "ස්වේච්ඡා සේවකයා පැමිණියා", // TODO verify
        donor_handover: "දායකයා භාරදීම තහවුරු කළා", // TODO verify
        pickup: "ස්වේච්ඡා සේවකයා එකතු කිරීම තහවුරු කළා", // TODO verify
        delivery: "ස්ථානයට භාර දුන්නා", // TODO verify
        host_confirm: "සත්කාරක ආරක්ෂිත බව තහවුරු කළා", // TODO verify
        host_reject: "සත්කාරක පිළිගත්තේ නැත", // TODO verify
      },
      printFooter: "Daily Dansal මූලාකෘතිය · කෘත්‍රිම දත්ත · සහතික වාර්තාවෙන් මුද්‍රණය කළා.", // TODO verify
    },
  },
  safetyClock: {
    min: "මිනි.", // TODO verify
    announce: {
      left: "විනාඩි {minutes}ක් ඉතිරියි. {time} දක්වා ආරක්ෂිතයි.", // TODO verify
      expired: "ආරක්ෂිත ඔරලෝසුව ඉකුත් විය. මෙම ආහාර තවදුරටත් භාර දිය නොහැක.", // TODO verify
    },
    title: "ආරක්ෂක ඔරලෝසුව", // TODO verify
    safeUntil: "{time} දක්වා ආරක්ෂිතයි", // TODO verify
    minutesLeft: "මිනිත්තු {minutes} ක් ඉතිරියි", // TODO verify
    expiredAgo: "මිනිත්තු {minutes} කට පෙර කල් ඉකුත් විය", // TODO verify
    locked: "අගුළු දමා ඇත: ගැළපිය නොහැක.", // TODO verify
    status: {
      safe: "ආරක්ෂිතයි", // TODO verify
      hurry: "ඉක්මන් කරන්න", // TODO verify
      expired: "කල් ඉකුත්", // TODO verify
    },
  },
  host: {
    diet: {
      no_pork: "ඌරු මස් නැත", // TODO verify
    },
    privacy: "අපි ලබන්නන්ගේ නම්, ඡායාරූප හෝ හැඳුනුම්පත් කිසිදා එකතු නොකරමු.", // TODO verify
    tonight: {
      eta: "පැමිණීම {time}", // TODO verify
      arrived: "{time} ට පැමිණියා", // TODO verify
      none: "නැත", // TODO verify
      cols: {
        action: "ක්‍රියාව", // TODO verify
        safety: "ආරක්ෂිත ඔරලෝසුව", // TODO verify
        allergens: "අසාත්මිකතා", // TODO verify
        diet: "ආහාර වර්ගය", // TODO verify
        portions: "කොටස්", // TODO verify
        items: "අයිතම", // TODO verify
        donor: "පරිත්‍යාගශීලියා", // TODO verify
        when: "පැමිණීමේ වේලාව", // TODO verify
      },
      emptyBody: "අසල පරිත්‍යාගශීලියෙකු ආහාර ලැයිස්තුගත කර ස්වේච්ඡා සේවකයෙකු පිළිගත් විට එය මෙහි පෙනේ.", // TODO verify
      empty: "තවම කිසිවක් එමින් නැහැ", // TODO verify
      stats: {
        served: "අද රාත්‍රියේ බෙදූ ආහාර වේල්", // TODO verify
        peopleHow: "නිර්නාමික SMS පිළිතුරු වලින් (සංඛ්‍යාවක් පමණි)", // TODO verify
        people: "SMS පිළිතුරු අනුව අපේක්ෂිත පිරිස", // TODO verify
        portions: "එමින් පවතින කොටස්", // TODO verify
        arrivals: "අපේක්ෂිත පැමිණීම්", // TODO verify
      },
      loading: "අද රාත්‍රියේ බේරා ගැනීම් පූරණය වෙමින්…", // TODO verify
      summary: "අද රාත්‍රිය සංඛ්‍යා වලින්", // TODO verify
      description: "ඔබ වෙත එමින් පවතින ආහාර. {until} දක්වා සැමට විවෘතයි.", // TODO verify
      title: "අද රෑ {point}", // TODO verify
      incoming: "එන ආහාර", // TODO verify
      checkOnArrival: "⚠ පැමිණි විට පරීක්ෂා කරන්න", // TODO verify
    },
    check: {
      errors: {
        servingsMax: "ලැයිස්තුගත කොටස් වලට වඩා වැඩි විය නොහැක.", // TODO verify
        servings: "සම්පූර්ණ සංඛ්‍යාවක් ඇතුළත් කරන්න.", // TODO verify
      },
      failed: "එය සාර්ථක වුණේ නැහැ. ලැයිස්තුව සහ ආරක්ෂිත ඔරලෝසුව පරීක්ෂා කරන්න.", // TODO verify
      rejectedBody: "{donor} හට ආහාර සමඟ කළ යුතු දේ ගැන කාරුණික සටහනක් ලැබේ.", // TODO verify
      rejected: "පිළිගත්තේ නැහැ. ප්‍රතික්ෂේප කළ ආහාර සඳහා ලකුණු නැහැ.", // TODO verify
      confirmReject: "තහවුරු කරන්න: පිළිගන්න බැහැ", // TODO verify
      rejectExplain: "ප්‍රතික්ෂේප කළ ආහාර සඳහා ලකුණු නැහැ. පරිත්‍යාගශීලියාට ආහාර සඳහා අදහස් (කොම්පෝස්ට් හෝ සත්ව ආහාර) සමඟ කාරුණික සටහනක් ලැබේ, අපේ කණ්ඩායම සිදු වූ දේ සමාලෝචනය කරයි. කිසිවෙකුට දොස් නොකියයි.", // TODO verify
      reasons: {
        temperature: "ආරක්ෂිත උෂ්ණත්වයක නැත", // TODO verify
        other: "වෙනත්", // TODO verify
        not_as_listed: "ලැයිස්තුවට අනුව නොවේ", // TODO verify
        packaging: "ඇසුරුම හානි වී ඇත", // TODO verify
        time: "කල් ඉකුත් වී ඇත (ආරක්ෂිත ඔරලෝසුව ඉක්මවා)", // TODO verify
      },
      reason: "හේතුව", // TODO verify
      rejectTitle: "මෙම ආහාර පිළිගන්න බැහැ", // TODO verify
      acceptedBody: "{donor} සහ {volunteer} වෙත ලකුණු නිකුත් කළා. බලපෑම වාර්තා කළා.", // TODO verify
      accepted: "පිළිගත්තා: බෙදීමට ආහාර වේල් {meals}", // TODO verify
      back: "පරීක්ෂා වෙත ආපසු", // TODO verify
      servingsHint: "ලැයිස්තුගත කොටස් {portions} දක්වා.", // TODO verify
      servings: "බෙදිය යුතු ප්‍රමාණය", // TODO verify
      readyHint: "සියලු පරීක්ෂා සමත්. බෙදන ප්‍රමාණය ගණන් කර පිළිගන්න.", // TODO verify
      requiredHint: "පිළිගැනීමට සියලු පරීක්ෂා සලකුණු කරන්න.", // TODO verify
      expiredHint: "ආරක්ෂිත ඔරලෝසුව ඉක්මවා ඇත. මෙම ආහාර බෙදන්න එපා.", // TODO verify
      items: {
        matchesListing: "ලැයිස්තුවට ගැළපේ", // TODO verify
        looksNormal: "පෙනුම සහ සුවඳ සාමාන්‍යයි", // TODO verify
        packagingIntact: "ඇසුරුම හොඳ තත්ත්වයේ", // TODO verify
        withinSafeTime: "තවමත් ආරක්ෂිත කාලය තුළ", // TODO verify
      },
      checks: "පැමිණීමේ පරීක්ෂා", // TODO verify
      description: "{donor} ගෙන් කොටස් {portions} ක්, {volunteer} විසින් ගෙනාවා. බෙදීමට පෙර පරීක්ෂා කරන්න.", // TODO verify
      title: "පැමිණීමේ පරීක්ෂාව: {dish}", // TODO verify
      open: "පැමිණීම පරීක්ෂා කරන්න", // TODO verify
      accept: "පිළිගෙන බෙදන්න", // TODO verify
      cantAccept: "පිළිගත නොහැක", // TODO verify
      noPoints: "ප්‍රතික්ෂේප කළ ආහාර සඳහා ලකුණු නොලැබේ.", // TODO verify
    },
    broadcast: {
      errors: {
        summary: "ඉස්මතු කළ ක්ෂේත්‍ර පරීක්ෂා කරන්න.", // TODO verify
        foods: "අවම වශයෙන් එක් ආහාර වර්ගයක් තෝරන්න.", // TODO verify
        sameTime: "ආරම්භය සහ අවසානය වෙනස් විය යුතුයි.", // TODO verify
        time: "18:00 වැනි වේලාවක් ඇතුළත් කරන්න.", // TODO verify
      },
      sentRow: "{time} · දුරකථන {count} වෙත යැව්වා", // TODO verify
      history: "අද රාත්‍රියේ යැවූ", // TODO verify
      unicodeNote: "සිංහල සහ දෙමළ අකුරු SMS එකකට අක්ෂර 160 නොව 70 ක් පමණි.", // TODO verify
      counter: "{length}/{limit} · SMS {messages}", // TODO verify
      previewHint: "සෑම දුරකථනයකටම එක් භාෂාවක් ලැබේ. SI හෝ TA ලෙස පිළිතුරු දීමෙන් එය මාරු වේ.", // TODO verify
      preview: "සරල දුරකථනයකට ලැබෙන දේ", // TODO verify
      failed: "යැවීමට නොහැකි වුණා. කාල පරාසය සහ ආහාර වර්ගය පරීක්ෂා කරන්න.", // TODO verify
      sent: "දායක වූ දුරකථන {count} වෙත යැව්වා.", // TODO verify
      subscribers: "දායක වූ දුරකථන {count}", // TODO verify
      fixedParts: "සෑම පණිවිඩයකම “සැමට සාදරයෙන් පිළිගනිමු” සහ පිළිතුරු මූලපද ඇත: BATH <අංකය>, SI, TA.", // TODO verify
      foods: "ආහාර වර්ගය", // TODO verify
      place: "ස්ථානය", // TODO verify
      until: "දක්වා", // TODO verify
      from: "සිට", // TODO verify
      compose: "පණිවිඩය", // TODO verify
      description: "ආහාර සූදානම් බව දායක වූ සරල දුරකථන වලට කියන්න. සරල SMS, යෙදුමක් අවශ්‍ය නැහැ.", // TODO verify
      title: "SMS යවන්න", // TODO verify
      send: "දායකයින්ට යවන්න", // TODO verify
    },
    history: {
      countsOnly: "ගණන් පමණි. කවුරු කෑවාදැයි අපි වාර්තා නොකරමු, ලබන්නන්ට කිසිවිටෙක ගිණුමක් අවශ්‍ය නැහැ.", // TODO verify
      lowData: "අඩු දත්ත ප්‍රකාරය: ප්‍රස්තාරය සඟවා ඇත, එම සංඛ්‍යා පහතින්.", // TODO verify
      showTable: "වගුවක් ලෙස පෙන්වන්න", // TODO verify
      tonight: "අද රාත්‍රිය", // TODO verify
      night: "රාත්‍රිය", // TODO verify
      servings: "බෙදූ ප්‍රමාණය", // TODO verify
      chartTitle: "රාත්‍රියකට බෙදූ ප්‍රමාණය", // TODO verify
      average: "රාත්‍රියකට සාමාන්‍යය (අද රාත්‍රියට පෙර)", // TODO verify
      total: "පසුගිය රාත්‍රී {nights} තුළ බෙදූ ආහාර වේල්", // TODO verify
      summary: "එකතුව", // TODO verify
      description: "ස්ථානයේ රාත්‍රියකට බෙදූ ආහාර වේල්.", // TODO verify
      title: "ඉතිහාසය", // TODO verify
    },
  },
  volunteer: {
    setup: {
      skipped: "මඟ හැරියා. ඔබට ඕනෑම වේලාවක පැතිකඩෙන් මෙය සැකසිය හැක.", // TODO verify
      quietRange: "නිශ්ශබ්ද පැය", // TODO verify
      quietHint: "මෙම පැය තුළ යෝජනා හෝ දැනුම්දීම් නැත.", // TODO verify
      capHint: "සතියකට මීට වඩා යෝජනා අපි කිසිවිටෙක නොයවමු. එපා කීම ඔබට එරෙහිව ගණන් නොගැනේ.", // TODO verify
      between: "නිදහස් වේලාව", // TODO verify
      freeHint: "ඔබ සාමාන්‍යයෙන් පාරේ සිටින සහ උදව් කිරීමට කැමති වේලාව.", // TODO verify
      routeHint: "ආරම්භ කරන සහ අවසන් කරන තැන තෝරන්න. අතර නැවතුම් හරහා අපි ඔබේ මාර්ගය සකසමු.", // TODO verify
      capacityHint: "පෙට්ටියක් සහිත ස්කූටරයක සාමාන්‍යයෙන් 30 ක් පමණ රැගෙන යා හැක.", // TODO verify
      description: "ඔබ ගමන් කරන ආකාරය සහ නිදහස් වේලාවන් අපට කියන්න. අපි ඔබේ මාර්ගයේ ඇති බේරා ගැනීම් පමණක් ලබා දෙන්නෙමු, ඔබේ සතිපතා සීමාවට වඩා කිසිවිටෙක නොවේ.", // TODO verify
      title: "ඔබ සිටින වේලාවන්", // TODO verify
      welcomeTitle: "ආයුබෝවන් හෂිනි — ඔබේ මාර්ගය සකසන්න", // TODO verify
      vehicle: "ඔබ ගමන් කරන්නේ කෙසේද?", // TODO verify
      capacity: "ඔබට ගෙන යා හැකි කොටස් කීයද?", // TODO verify
      route: "සාමාන්‍ය මාර්ගය", // TODO verify
      routeStart: "ආරම්භය", // TODO verify
      routeEnd: "අවසානය", // TODO verify
      free: "නිදහස් වේලාවන්", // TODO verify
      days: "දින", // TODO verify
      from: "සිට", // TODO verify
      to: "දක්වා", // TODO verify
      cap: "සතියකට ලැබෙන ඉල්ලීම් සීමාව", // TODO verify
      capValue: "සතියකට {count}", // TODO verify
      quiet: "නිහඬ වේලාවන්", // TODO verify
      save: "සුරකින්න", // TODO verify
      cancel: "අවලංගු කරන්න", // TODO verify
      skip: "දැනට මඟ හරින්න", // TODO verify
      saved: "සුරැකිණි. දැන් ඉල්ලීම් ඔබේ මාර්ගය හා වේලාවන් අනුව එයි.", // TODO verify
      errors: {
        summary: "ඉස්මතු කළ ක්ෂේත්‍ර පරීක්ෂා කරන්න ({count}).", // TODO verify
        cap: "සතියකට යෝජනා 1 සිට 10 දක්වා තෝරන්න.", // TODO verify
        sameTime: "ආරම්භක සහ අවසන් වේලාවන් වෙනස් විය යුතුයි.", // TODO verify
        time: "18:30 වැනි වේලාවක් ඇතුළත් කරන්න.", // TODO verify
        area: "නැවතුමක් තෝරන්න.", // TODO verify
        capacity: "1 සිට 200 දක්වා අංකයක් ඇතුළත් කරන්න.", // TODO verify
        vehicle: "ඔබ ගමන් කරන ආකාරය තෝරන්න.", // TODO verify
        days: "අවම වශයෙන් එක් දිනයක් තෝරන්න.", // TODO verify
        sameArea: "ආරම්භය හා අවසානය වෙනස් විය යුතුය.", // TODO verify
      },
    },
    missions: {
      change: "වෙනස් කරන්න", // TODO verify
      declineFailed: "මෙම යෝජනාව දැනටමත් වසා ඇත.", // TODO verify
      acceptFailed: "මෙම යෝජනාව තවදුරටත් ලබා ගත නොහැක.", // TODO verify
      accepted: "මෙහෙයුම පිළිගත්තා. ඔබ එමින් සිටින බව පරිත්‍යාගශීලියාට පෙනේ.", // TODO verify
      pickup: "{time} පමණ එකතු කරන්න", // TODO verify
      deliverByLabel: "භාර දිය යුතු වේලාව", // TODO verify
      portionsLabel: "කොටස්", // TODO verify
      detourLabel: "අමතර ගමන", // TODO verify
      to: "වෙත", // TODO verify
      listLabel: "ඔබට යෝජනා", // TODO verify
      loading: "මෙහෙයුම් පූරණය වෙමින්…", // TODO verify
      description: "අද රාත්‍රියේ ඔබේ මාර්ගයට ගැළපෙන බේරා ගැනීම්. ඔබට සුදුසු ඒවා ගන්න.", // TODO verify
      title: "ඔබේ මඟේ ඇති මෙහෙයුම්", // TODO verify
      detour: "+මිනි. {minutes} අමතර ගමන", // TODO verify
      portions: "කොටස් {count}", // TODO verify
      deliverBy: "{time} ට පෙර භාර දෙන්න", // TODO verify
      accept: "පිළිගන්න", // TODO verify
      decline: "අද රෑ නොවේ", // TODO verify
      declined: "කමක් නැහැ — ප්‍රතික්ෂේප කිරීම ඔබේ අඛණ්ඩතාවයට කිසිසේත් බල නොපායි", // TODO verify
      offersUsed: "සතියේ ඉල්ලීම් {cap} න් {used} ක් භාවිතා විය", // TODO verify
      quiet: "නිහඬ වේලාවන් {start}–{end}", // TODO verify
      changeAvailability: "වේලාවන් වෙනස් කරන්න", // TODO verify
      empty: {
        body: "ඔබේ මාර්ගයට සහ නිදහස් වේලාවට ගැළපෙන ආහාර අසල පරිත්‍යාගශීලියෙකු ලැයිස්තුගත කළ විට නව යෝජනා මෙහි පෙනේ.", // TODO verify
        title: "දැනට ඔබේ මඟේ මෙහෙයුම් නැත", // TODO verify
      },
      panel: {
        offersHint: "ගණන් කරන්නේ යෝජනා පමණි. එපා කීම කිසිවිටෙක ඔබේ අඛණ්ඩතාවට බලපාන්නේ නැහැ.", // TODO verify
        offersValue: "{cap} න් {used}", // TODO verify
        title: "ඔබේ මාර්ගය", // TODO verify
        offers: "මෙම සතියේ ඉල්ලීම්", // TODO verify
      },
    },
    adopt: {
      failed: "ඔබ දැනටමත් මෙම කාල සීමාව භාර ගෙන ඇත.", // TODO verify
      view: "බලන්න", // TODO verify
      done: "කාල සීමාව භාර ගත්තා. එය භාර ගත් යටතේ ඔබට හමුවේ.", // TODO verify
      why: "මෙම යෝජනාව ඇයි?", // TODO verify
      body: "සතිපතා ස්ථාවර එකතු කිරීමක්. කවුරුහරි එන බව පරිත්‍යාගශීලියා දනී, ආහාර බලා සිටින බව ඔබ දන්නවා.", // TODO verify
      question: "{donor} හි {days} {time} භාර ගන්නවාද?", // TODO verify
      accept: "මෙම වේලාව භාර ගන්න", // TODO verify
      notNow: "දැන් නොවේ", // TODO verify
    },
    adopted: {
      released: "ඔබ {when} භාර ගැනීම නැවැත්තුවා. ලකුණු අහිමි නොවේ.", // TODO verify
      howItWorks: "සෑම සතියකම බේරා ගැනීම මුලින්ම ඔබට ලබා දෙයි.", // TODO verify
      usualPoint: "සාමාන්‍යයෙන් {point} වෙත භාර දෙයි.", // TODO verify
      emptyBody: "මෙහෙයුම් ඔබේ මාර්ගයේ සතිපතා කාල සීමාවක් යෝජනා කළ විට, එය භාර ගන්න, එය මෙහි පෙනේ.", // TODO verify
      empty: "තවම භාර ගත් කාල සීමා නැත", // TODO verify
      description: "ඔබේ සතිපතා ස්ථාවර එකතු කිරීම්.", // TODO verify
      title: "භාර ගත් බේරාගැනීම්", // TODO verify
      when: "{days} {time} ට", // TODO verify
      release: "භාර ගැනීම නවත්වන්න", // TODO verify
    },
    active: {
      notFound: "මෙම මෙහෙයුම ඔබේ නොවේ හෝ තවදුරටත් නැත.", // TODO verify
      findMissions: "මෙහෙයුම් සොයන්න", // TODO verify
      empty: "සක්‍රිය මෙහෙයුම් නැත", // TODO verify
      description: "ඔබ පිළිගත් බේරා ගැනීම්.", // TODO verify
      deliveredAt: "{time} ට භාර දුන්නා", // TODO verify
      waitingHost: "භාර දුන්නා, සත්කාරකයා බලා සිටිමින්", // TODO verify
      emptyBody: "ඔබේ මාර්ගයේ මෙහෙයුමක් පිළිගන්න, එය මෙහි පෙනේ.", // TODO verify
      current: "වත්මන් මෙහෙයුම", // TODO verify
      backList: "සක්‍රිය මෙහෙයුම් වෙත ආපසු", // TODO verify
      title: "සක්‍රිය මෙහෙයුම්", // TODO verify
      back: "මෙහෙයුම් වෙත ආපසු", // TODO verify
    },
    mission: {
      summary: {
        dropoff: "භාර දෙන තැන", // TODO verify
        pickup: "එකතු කරන තැන", // TODO verify
        food: "ආහාර", // TODO verify
        title: "මෙහෙයුමේ සාරාංශය", // TODO verify
      },
      handedBackBody: "වෙලාවට කීවාට ස්තූතියි. එය දැන් වෙනත් ස්වේච්ඡා සේවකයින් සමඟ.", // TODO verify
      handedBack: "ඔබ මෙම බේරා ගැනීම ආපසු දුන්නා", // TODO verify
      withdraw: {
        done: "ආපසු දුන්නා. වෙනත් ස්වේච්ඡා සේවකයින්ගෙන් අසමින් සිටී.", // TODO verify
        confirm: "ආපසු දෙන්න", // TODO verify
        keep: "තබා ගන්න", // TODO verify
        noPenalty: "නියමිත වේලාවට පෙර අපට කීම කිසිවිටෙක ඔබේ අඛණ්ඩතාවට හෝ ලකුණු වලට බලපාන්නේ නැහැ.", // TODO verify
        body: "අපි වහාම වෙනත් ස්වේච්ඡා සේවකයින්ගෙන් අසමු.", // TODO verify
        title: "මෙම බේරා ගැනීම ආපසු දෙන්නද?", // TODO verify
      },
      failed: "එය සාර්ථක වුණේ නැහැ. පියවර සහ ආරක්ෂිත ඔරලෝසුව පරීක්ෂා කරන්න.", // TODO verify
      address: "ලිපිනය", // TODO verify
      steps: {
        label: "මෙහෙයුම් පියවර", // TODO verify
        toDonor: "දායකයා වෙත යන්න", // TODO verify
        handover: "පැමිණීම සහ භාරදීම", // TODO verify
        toPoint: "දන්සල් ස්ථානයට ගෙන යන්න", // TODO verify
        done: "අවසන්", // TODO verify
      },
      toDonor: {
        arrived: "ඔබ {donor} හි සිටී. භාරදීම ආරම්භ කිරීමට පිවිසුම සලකුණු කරන්න.", // TODO verify
        noNotes: "පරිත්‍යාගශීලියාගෙන් සටහන් නැත.", // TODO verify
        notes: "එකතු කිරීමේ සටහන්", // TODO verify
        etaValue: "{time} පමණ (මිනිත්තු {minutes} කින්)", // TODO verify
        eta: "එකතු කිරීම", // TODO verify
        arrive: "මම පැමිණියා", // TODO verify
      },
      handover: {
        pickedUp: "එකතු කළා. {point} වෙත යන්න.", // TODO verify
        ready: "සියල්ල සූදානම්. එකතු කිරීමට තහවුරු කරන්න.", // TODO verify
        checkIntro: "{donor} තහවුරු කළා. ගැනීමට පෙර ආහාර ඔබම පරීක්ෂා කරන්න.", // TODO verify
        openAsDonor: "පරිත්‍යාගශීලියාගේ තිරය විවෘත කරන්න", // TODO verify
        waitingDonorBody: "පරිත්‍යාගශීලියා මුලින්ම ඔවුන්ගේ පිරික්සුම් ලැයිස්තුව සලකුණු කරයි. මෙය ස්වයංක්‍රීයව යාවත්කාලීන වේ.", // TODO verify
        waitingDonor: "{donor} භාරදීම තහවුරු කරන තුරු රැඳී සිටිමින්", // TODO verify
        checkinIntro: "{donor} ගේ තිරයේ කේතය ස්කෑන් කරන්න, නැතහොත් ඉලක්කම් 4 කේතය ටයිප් කරන්න.", // TODO verify
        confirm: "ලබා ගැනීම තහවුරු කරන්න", // TODO verify
      },
      toPoint: {
        delivered: "{point} වෙත භාර දුන්නා. ස්තූතියි!", // TODO verify
        handoverIntro: "{point} හි සත්කාරකයාට ආහාර භාර දෙන්න. බෙදීමට පෙර ඔවුන් එය පරීක්ෂා කරයි.", // TODO verify
        checkinIntro: "{point} හි කේතය ස්කෑන් කරන්න, නැතහොත් ඉලක්කම් 4 කේතය ටයිප් කරන්න.", // TODO verify
        arrived: "ඔබ {point} හි සිටී. සත්කාරකයා සමඟ පිවිසුම සලකුණු කරන්න.", // TODO verify
        arrive: "ස්ථානයට පැමිණියා", // TODO verify
        handover: "සත්කාරකයාට භාර දෙන්න", // TODO verify
      },
      checkin: {
        done: {
          point: "{name} හි පිවිසුම සලකුණු කළා.", // TODO verify
          donor: "{name} හි පිවිසුම සලකුණු කළා.", // TODO verify
        },
        failed: "පිවිසුම සාර්ථක වුණේ නැහැ. නැවත උත්සාහ කරන්න.", // TODO verify
        wrongCode: "එම කේතය නොගැළපේ. පරීක්ෂා කර නැවත උත්සාහ කරන්න.", // TODO verify
        codeFormat: "ඉලක්කම් 4 ඇතුළත් කරන්න.", // TODO verify
        demoCode: "ආදර්ශනය: ඔවුන්ගේ තිරයේ කේතය {code}.", // TODO verify
        codeTitle: "නැතහොත් ඉලක්කම් 4 කේතය ඇතුළත් කරන්න", // TODO verify
        cameraHint: "අනුකරණය කළ කැමරාව · ඡායාරූප ගන්නේ නැහැ", // TODO verify
        cameraAlt: "අනුකරණය කළ කැමරා දර්ශනය", // TODO verify
        scannerBody: "කැමරාව {name} ගේ කේතය දෙසට යොමු කරන්න. මෙම මූලාකෘතියේ, ස්කෑන් කිරීම අනුකරණය කරන්න ඔබන්න.", // TODO verify
        scannerTitle: "QR කේතය ස්කෑන් කරන්න", // TODO verify
        scanBody: {
          point: "{name} හි සත්කාරකයා QR කේතයක් පෙන්වයි.", // TODO verify
          donor: "{name} ඔවුන්ගේ තිරයේ QR කේතයක් පෙන්වයි.", // TODO verify
        },
        scanTitle: "QR කේතය ස්කෑන් කරන්න", // TODO verify
        scan: "QR ස්කෑන් කරන්න", // TODO verify
        simulate: "ස්කෑන් කිරීම අනුකරණය කරන්න", // TODO verify
        submitCode: "පැමිණීම සටහන් කරන්න", // TODO verify
      },
      hurry: {
        calling: "{host} වෙත අනුකරණය කළ ඇමතුමක් ({phone}).", // TODO verify
        body: "ඔබට {host} වෙත වෙලාවට ළඟා විය නොහැකි නම්, දැන්ම කියන්න.", // TODO verify
        title: "ඉක්මන් කරන්න: ආරක්ෂිත ඔරලෝසුවේ මිනිත්තු {minutes} ක් ඉතිරියි", // TODO verify
        call: "සත්කාරකයා අමතන්න", // TODO verify
        cantMakeIt: "එන්න බැහැ", // TODO verify
      },
      done: {
        next: "තවත් මෙහෙයුමක් සොයන්න", // TODO verify
        streakValue: "වෙලාවට කළ බේරා ගැනීම් {count}", // TODO verify
        streak: "වත්මන් අඛණ්ඩතාව", // TODO verify
        earned: "+ලකුණු {points}", // TODO verify
        points: "ලකුණු", // TODO verify
        rejected: "{point} හට මෙම ආහාර පිළිගත නොහැකි වුණා.", // TODO verify
        confirmed: "ආහාර ආරක්ෂිතව පැමිණි බව {point} තහවුරු කළා.", // TODO verify
        waiting: "භාර දුන්නා! {point} තහවුරු කරන තෙක් රැඳී සිටී.", // TODO verify
        release: "සත්කාරකයා ආහාර ආරක්ෂිතව ලැබුණු බව තහවුරු කළ විට ලකුණු නිදහස් වේ.", // TODO verify
        pending: "සත්කාරක පරීක්ෂාව සඳහා ලකුණු +{points} ක් රැඳී ඇත", // TODO verify
      },
    },
    profile: {
      notSet: "මේවා ඔබේ ආරම්භක විස්තර. ඕනෑම වේලාවක වෙනස් කරන්න.", // TODO verify
      setupTitle: "ඔබේ සැකසුම", // TODO verify
      description: "ඔබේ යෝජනා තෝරා ගැනීමට ගැළපීම භාවිත කරන දේ.", // TODO verify
      edit: "සැකසුම් වෙනස් කරන්න", // TODO verify
    },
  },
  map: {
    title: "මාර්ගය", // TODO verify
    summary: "{from} සිට {to} දක්වා, කි.මී. {km} පමණ.", // TODO verify
    trip: "ගමන, කි.මී. {km} පමණ", // TODO verify
    route: "ස්වේච්ඡා සේවකයාගේ සාමාන්‍ය මාර්ගය", // TODO verify
    routeSummary: "{from} සිට {to} දක්වා සාමාන්‍ය මාර්ගය, කි.මී. {km} පමණ.", // TODO verify
    routeLength: "ඔබේ මාර්ගය, කි.මී. {km} පමණ", // TODO verify
  },
  offline: {
    message: "ඔබ නොබැඳි ය. මූලාකෘතිය මෙම උපාංගයේ දිගටම ක්‍රියා කරයි.", // TODO verify
  },
  publicPoints: {
    title: "අද රෑ දන්සල් ස්ථාන", // TODO verify
    description: "නොමිලේ පිසූ ආහාර, සැමට විවෘතයි. පිවිසීමක්, ගිණුමක් හෝ ප්‍රශ්න නැත.", // TODO verify
    welcome: "සැමට විවෘතයි · කිසිදු ප්‍රශ්නයක් නැත. කිසිවක් ගෙන ඒමට හෝ පෙන්වීමට අවශ්‍ය නැත.", // TODO verify
    kinds: {
      church: "පල්ලි ශාලාව", // TODO verify
      temple: "විහාරය", // TODO verify
      mosque: "පල්ලියේ ප්‍රජා මුළුතැන්ගෙය", // TODO verify
      kitchen: "ප්‍රජා මුළුතැන්ගෙය", // TODO verify
    },
    openToAll: "සැමට විවෘතයි · කිසිදු ප්‍රශ්නයක් නැත", // TODO verify
    when: "විවෘත", // TODO verify
    hours: "අද රෑ {from} සිට {until} දක්වා", // TODO verify
    state: {
      open: "දැන් විවෘතයි", // TODO verify
      later: "{from} ට විවෘත වේ", // TODO verify
      closed: "අද රෑට වසා ඇත", // TODO verify
    },
    where: "ලිපිනය", // TODO verify
    food: "ආහාර", // TODO verify
    foodBySms: "ආහාර පැමිණෙන විට ආහාර වර්ග SMS මගින් දැනුම් දෙනු ලැබේ.", // TODO verify
    loading: "අද රෑ ආහාර පරීක්ෂා කරමින්…", // TODO verify
    diet: {
      vegetarian: "නිර්මාංශ ආහාර", // TODO verify
      halal: "හලාල් ආහාර", // TODO verify
      no_beef: "හරක් මස් නැත", // TODO verify
      no_pork: "ඌරු මස් නැත", // TODO verify
    },
    smsTitle: "ස්මාර්ට් දුරකථනයක් නැද්ද? SMS භාවිත කරන්න", // TODO verify
    smsBody: "සාමාන්‍ය දුරකථනයක් SMS ලැයිස්තුවට එක් කරන ලෙස ඕනෑම ස්ථානයකින් ඉල්ලන්න. ආහාර සූදානම් වූ විට සිංහල, දෙමළ හෝ ඉංග්‍රීසියෙන් නොමිලේ පණිවිඩයක් ලැබේ.", // TODO verify
    privacy: "මෙම පිටුව ඔබව ලුහුබඳින්නේ හෝ ඔබේ ස්ථානය ඉල්ලන්නේ නැත. රූප නොමැතිව සහ මන්දගාමී සම්බන්ධතා මත ක්‍රියා කරයි.", // TODO verify
  },
  gamification: {
    months: {
      jan: "ජන", // TODO verify
      feb: "පෙබ", // TODO verify
      mar: "මාර්", // TODO verify
      apr: "අප්‍රේ", // TODO verify
      may: "මැයි", // TODO verify
      jun: "ජූනි", // TODO verify
      jul: "ජූලි", // TODO verify
      aug: "අගෝ", // TODO verify
      sep: "සැප්", // TODO verify
      oct: "ඔක්", // TODO verify
      nov: "නොවැ", // TODO verify
      dec: "දෙසැ", // TODO verify
    },
    points: {
      title: "ලකුණු", // TODO verify
      total: "මුළු ලකුණු", // TODO verify
      today: "අද (දෛනික සීමාව)", // TODO verify
      pendingCount: "ස්ථානයේ තහවුරුව බලාපොරොත්තුවෙන්", // TODO verify
      capTitle: "ඔබ අද ලකුණු {cap} සීමාවට ළඟා විය", // TODO verify
      capBody: "අද තවත් බේරාගැනීම් තවමත් මිනිසුන්ට ආහාර දෙයි, නමුත් අමතර ලකුණු නැත. සීමාව මෙය තරඟයක් නොව ආරක්ෂිත, ස්ථාවර උදව්වක් ලෙස තබයි.", // TODO verify
      pendingTitle: "බලාපොරොත්තුවෙන්: තවම ලකුණු නොවේ", // TODO verify
      pendingHint: "ආහාර ආරක්ෂිතව පැමිණි බව ස්ථානය තහවුරු කළ විට පමණක් ලකුණු ලැබේ.", // TODO verify
      upTo: "තහවුරු කළ පසු ලකුණු {points} දක්වා", // TODO verify
      ledger: "ලකුණු ලේඛනය", // TODO verify
      ledgerHint: "සෑම ඇතුළත් කිරීමක්ම ස්ථානයේ තහවුරුවකින් පැමිණේ. ප්‍රතික්ෂේප කළ ආහාර සැමට 0යි.", // TODO verify
      emptyTitle: "තවම ලකුණු නැත", // TODO verify
      emptyBody: "ස්ථානය ආරක්ෂිතව ලැබුණු බව තහවුරු කළ පසු ලකුණු මෙහි පෙනේ.", // TODO verify
      cols: {
        when: "කවදා", // TODO verify
        rescue: "බේරාගැනීම", // TODO verify
        why: "හේතුව", // TODO verify
        points: "ලකුණු", // TODO verify
      },
    },
    badges: {
      title: "ලාංඡන", // TODO verify
      hint: "ආරක්ෂිත, විශ්වාසදායක පුරුදු සඳහා. කිලෝග්‍රෑම් හෝ මිනිසුන් ගණන සඳහා කිසිදා නැත.", // TODO verify
      earned: "ලැබුණා", // TODO verify
      locked: "අගුළු දමා ඇත", // TODO verify
      progress: "{current}/{target}", // TODO verify
      progressLabel: "{badge} දක්වා ප්‍රගතිය", // TODO verify
      unlocked: "ලාංඡනය ලැබුණා: {badge}", // TODO verify
    },
    quiz: {
      open: "ප්‍රශ්නාවලිය කරන්න", // TODO verify
      title: "ආරක්ෂිත ආරම්භය ප්‍රශ්නාවලිය", // TODO verify
      description: "පිසූ ආහාර ආරක්ෂිතව තබා ගැනීම ගැන ඉක්මන් ප්‍රශ්න පහක්. ලාංඡනයට පහම නිවැරදි විය යුතුය.", // TODO verify
      check: "පිළිතුරු පරීක්ෂා කරන්න", // TODO verify
      notYet: "{total}න් {right}ක් නිවැරදියි. ඉඟි කියවා නැවත උත්සාහ කරන්න.", // TODO verify
      questions: {
        roomTemp: {
          q: "පිසූ බත් කාමර උෂ්ණත්වයේ තබා ඇත. බෙදීමට කොපමණ කාලයක් ආරක්ෂිතද?", // TODO verify
          why: "කාමර උෂ්ණත්වයේ පිසූ ආහාර පැය 2ක් දක්වා ආරක්ෂිතයි (WHO යතුරු පහ). සාමාන්‍ය සුවඳ ආරක්ෂිත බව අදහස් නොකරයි.", // TODO verify
        },
        hands: {
          q: "පිසූ ආහාර අල්ලන්න පෙර ඔබ…", // TODO verify
          why: "සබන් සහ පිරිසිදු ජලයෙන් අත් සෝදන්න. අත්වැසුම් පිරිසිදු අත් වෙනුවට නොවේ.", // TODO verify
        },
        separate: {
          q: "අමු සහ පිසූ ආහාර ගෙන යා යුත්තේ කෙසේද?", // TODO verify
          why: "විෂබීජ නොපැතිරෙන ලෙස අමු සහ පිසූ ආහාර වෙනම බඳුන්වල තබන්න.", // TODO verify
        },
        damaged: {
          q: "ඉරුණු බෑගයක ආහාර පැමිණේ. ස්ථානය කුමක් කළ යුතුද?", // TODO verify
          why: "හානි වූ ඇසුරුම යනු ආහාර දූෂිත විය හැකි බවයි: බෙදන්න එපා. ප්‍රතික්ෂේප කළ ආහාරවලට ලකුණු නැත, කිසිවෙකුට දොස් නැත.", // TODO verify
        },
        keepCold: {
          q: "කරිය පැය 2ක් ඇතුළත බෙදන්නේ නැත. එය කොහේ තැබිය යුතුද?", // TODO verify
          why: "5 °C හෝ අඩු ශීතකරණයක සිසිල් කරන්න. මෝටර් රථයක් හෝ මේසයක් ප්‍රමාණවත් සීතල නැත.", // TODO verify
        },
      },
      options: {
        sixHours: "පැය 6ක් දක්වා", // TODO verify
        twoHours: "පැය 2ක් දක්වා", // TODO verify
        smell: "නරක සුවඳ එන තුරු", // TODO verify
        wipe: "රෙද්දකින් පිසදමන්න", // TODO verify
        gloves: "අපිරිසිදු අත්වලට අත්වැසුම් දමන්න", // TODO verify
        soap: "සබන් සහ පිරිසිදු ජලයෙන් සෝදන්න", // TODO verify
        separate: "වෙනම, වසා ඇති බඳුන්වල", // TODO verify
        sameBox: "පියනක් ඇත්නම් එකම පෙට්ටියේ", // TODO verify
        cold: "සීතල නම් එකට", // TODO verify
        serveFast: "නරක් වීමට පෙර ඉක්මනින් බෙදන්න", // TODO verify
        dontServe: "බෙදන්න එපා, “පිළිගත නොහැක” තෝරන්න", // TODO verify
        repack: "නැවත ඇසුරුම් කර බෙදන්න", // TODO verify
        counter: "පියනක් සමඟ මේසය මත", // TODO verify
        car: "මෝටර් රථයේ වසා ඇති පෙට්ටියක", // TODO verify
        fridge: "5 °C හෝ අඩු ශීතකරණයක", // TODO verify
      },
    },
    streak: {
      title: "රැකි පොරොන්දු පෙළ", // TODO verify
      private: "පෞද්ගලිකයි: ඔබ බෙදා ගැනීමට තීරණය කරන තුරු ඔබට පමණක් පෙනේ.", // TODO verify
      unit: "පිළිවෙළින් රැකි පොරොන්දු", // TODO verify
      rules: {
        onTime: "නියමිත වේලාවට ගෙන ගොස් ස්ථානය ආරක්ෂිත බව තහවුරු කළ සෑම මෙහෙයුමකටම +1.", // TODO verify
        noShow: "පිළිගත් පසු නොපැමිණීම එය බිඳ දමයි.", // TODO verify
        decline: "යෝජනාවක් ප්‍රතික්ෂේප කිරීම හෝ කාලසීමාවට පෙර “යා නොහැක” කිසිදා එය බිඳ නොදමයි.", // TODO verify
      },
      forgiven: "ශීත කළ සති ඔබේ පෙළ මඟ හැරුණු මෙහෙයුම් {count}කින් ආරක්ෂා කළා.", // TODO verify
      freezeTitle: "සතියක් ශීත කරන්න", // TODO verify
      freezeHint: "විභාග හෝ නිවාඩුවක්ද? මසකට සති {max}ක් දක්වා ශීත කරන්න. එම සතියේ යෝජනා නොලැබේ, පෙළ ආරක්ෂිතයි. මෙම මාසයේ {left}ක් ඉතිරියි.", // TODO verify
      thisWeek: "මෙම සතිය", // TODO verify
      freeze: "ශීත කිරීමට තට්ටු කරන්න", // TODO verify
      frozenState: "ශීත කර ඇත", // TODO verify
      frozen: "{week} සතිය ශීත කළා. එම සතියේ යෝජනා නැත.", // TODO verify
      unfrozen: "{week} සතිය නැවත විවෘතයි.", // TODO verify
      noOffers: "මෙම සතිය ශීත කර ඇත: නව යෝජනා නොලැබේ.", // TODO verify
      refused: {
        past: "එම සතිය දැනටමත් ගෙවී ගොස් ඇත.", // TODO verify
        already: "එම සතිය දැනටමත් ශීත කර ඇත.", // TODO verify
        monthLimit: "මසකට උපරිම සති {max}ක් පමණක් ශීත කළ හැක.", // TODO verify
      },
      showLabel: "මගේ පෙළ කණ්ඩායම් පිටුවේ පෙන්වන්න", // TODO verify
      showHint: "ඔබේ කණ්ඩායමට සහ ප්‍රජා පිටුවේ අනෙක් අයට පෙනේ. පෙරනිමියෙන් අක්‍රියයි.", // TODO verify
      nowPublic: "ඔබේ පෙළ දැන් කණ්ඩායම් පිටුවේ පෙනේ.", // TODO verify
      nowPrivate: "ඔබේ පෙළ නැවත පෞද්ගලිකයි.", // TODO verify
    },
    links: {
      community: "ප්‍රජාව සහ කණ්ඩායම් ලීගය", // TODO verify
      rules: "ලකුණු ක්‍රියා කරන ආකාරය", // TODO verify
    },
    donorProfile: {
      description: "Sunrise Bakery සඳහා ලකුණු සහ ලාංඡන. ලකුණු ලැබෙන්නේ ස්ථානය තහවුරු කළ ආරක්ෂිත බේරාගැනීම්වලින් පමණි.", // TODO verify
      owner: "හිමිකරු", // TODO verify
      address: "ලිපිනය", // TODO verify
    },
  },
  community: {
    title: "ප්‍රජාව", // TODO verify
    description: "අසල්වැසි ඉලක්ක සහ කණ්ඩායම් ලීගය. ස්ථානය තහවුරු කළ ආරක්ෂිත ආහාර වේල් පමණි. පුද්ගල ශ්‍රේණිගත කිරීම් නැත.", // TODO verify
    recipientsNote: "ආහාර ලබන අය මෙහි කිසිදා ගණන් කරනු, ශ්‍රේණිගත කරනු හෝ නම් කරනු නොලැබේ.", // TODO verify
    mission: {
      title: "අසල්වැසි ඉලක්ක", // TODO verify
      hint: "ස්ථානය ආරක්ෂිත බව තහවුරු කළ ආහාර වේල් ලෙස ගණන් කෙරේ. කිලෝග්‍රෑම් කිසිදා ගණන් නොකෙරේ.", // TODO verify
      goal: "{area}: {month} මාසයේ ආරක්ෂිත ආහාර වේල් {meals} / {target}", // TODO verify
    },
    league: {
      title: "කණ්ඩායම් ලීගය", // TODO verify
      hint: "සක්‍රිය සාමාජිකයෙකුට නියමිත වේලාවට සම්පූර්ණ කිරීමේ අනුපාතය අනුව, එබැවින් විශාල කණ්ඩායම් ප්‍රමාණයෙන් ජය නොගනී.", // TODO verify
      ends: "වාරය {year} {month} {day} අවසන් වේ.", // TODO verify
      whoCounts: "ලීගයේ ගණන් ගන්නේ කවුද?", // TODO verify
      qualify: "මෙම වාරයේ මෙහෙයුම් {min}ක් කළ පසු සාමාජිකයෙක් ගණන් ගැනේ, එබැවින් එක් වාසනාවන්ත ගමනකට ඉහළට යා නොහැක.", // TODO verify
      notRanked: "තවම ශ්‍රේණිගත නැත", // TODO verify
      noIndividuals: "කණ්ඩායම් පමණි: පුද්ගලයන් කිසිදා ශ්‍රේණිගත නොකෙරේ.", // TODO verify
      cols: {
        rank: "#", // TODO verify
        team: "කණ්ඩායම", // TODO verify
        active: "සක්‍රිය සාමාජිකයින්", // TODO verify
        rate: "නියමිත වේලාවට අනුපාතය", // TODO verify
      },
    },
    shared: {
      title: "බෙදාගත් පෙළ · {team}", // TODO verify
      streak: "{name}: පිළිවෙළින් රැකි පොරොන්දු {count} (කැමැත්තෙන් බෙදාගත්)", // TODO verify
    },
    rules: {
      title: "ලකුණු ක්‍රියා කරන ආකාරය", // TODO verify
      description: "ලකුණු විශ්වාසනීයත්වය සහ ආරක්ෂාව ඇගයීමට, කිසිදා ප්‍රමාණයට නොවේ. මෙන්න සියලු නීති.", // TODO verify
      earnsTitle: "ලකුණු ලැබෙන්නේ කුමකටද", // TODO verify
      earns: {
        volunteer: "ස්වේච්ඡා සේවකයින්: ඔබේ බෙදාහැරීම ආරක්ෂිත බව ස්ථානය තහවුරු කළ විට ලකුණු {volunteerBase}.", // TODO verify
        volunteerOnTime: "නියමිත වේලාවට ගෙන ගියේ නම් තවත් +{volunteerOnTimeBonus}.", // TODO verify
        donor: "පරිත්‍යාගශීලීන්: ඔබේ ආහාර ආරක්ෂිතව පැමිණි බව ස්ථානය තහවුරු කළ විට ලකුණු {donorBase}.", // TODO verify
        donorOnTime: "ආහාර නියමිත වේලාවට සූදානම් නම් තවත් +{donorOnTimeBonus}.", // TODO verify
      },
      neverTitle: "කිසිදා ලකුණු නොලැබෙන්නේ කුමකටද", // TODO verify
      never: {
        kg: "පරිත්‍යාග කළ කිලෝග්‍රෑම්. බර කිසිදා ගණන් නොකෙරේ.", // TODO verify
        receiving: "ආහාර ලැබීම. දන්සල් ස්ථානයක ආහාර ගන්නා අය කිසිදා ලකුණු කරනු, ශ්‍රේණිගත කරනු හෝ නම් කරනු නොලැබේ.", // TODO verify
        listing: "ආහාර ලැයිස්තුගත කිරීම පමණක්. ආරක්ෂිතව මිනිසුන් වෙත ළඟා වන තුරු කිසිවක් ගණන් නොවේ.", // TODO verify
        declining: "යෝජනාවක් ප්‍රතික්ෂේප කිරීමට කිසිවක් වැය නොවේ. නැහැ කීම සැමවිටම හරි.", // TODO verify
      },
      guardsTitle: "සාධාරණත්වය රකින නීති", // TODO verify
      guards: {
        host: "ලකුණු නිකුත් වන්නේ ස්ථානය ආරක්ෂිතව ලැබුණු බව තහවුරු කළ විට පමණි.", // TODO verify
        rejection: "ස්ථානයේදී ප්‍රතික්ෂේප කළ ආහාර සැමට ලකුණු 0යි.", // TODO verify
        checkins: "භාරදීම් පරිත්‍යාගශීලියා සහ ස්ථානයේ පිවිසුම් කේත භාවිත කරයි, එබැවින් මෙහෙයුමක් ව්‍යාජ කළ නොහැක.", // TODO verify
        cap: "පුද්ගලයෙකුට දිනකට ලකුණු {cap} සීමාව. අමතර බේරාගැනීම් තවමත් උදව් වේ, නමුත් වැඩි ලකුණු නැත.", // TODO verify
        league: "කණ්ඩායම් ලීගය එකතුව නොව සක්‍රිය සාමාජිකයෙකුට නියමිත වේලාවට අනුපාතය භාවිත කරයි, ගණන් ගැනීමට මෙහෙයුම් 3ක් අවශ්‍යයි.", // TODO verify
      },
      recipients: "ලබන්නන්ට කිසිදා ගිණුමක් අවශ්‍ය නැති අතර ලකුණු, ලාංඡන හෝ ලීගවල කොටසක් නොවේ.", // TODO verify
      back: "ප්‍රජා පිටුවට ආපසු", // TODO verify
    },
  },
  impact: {
    prototypeData: "මූලාකෘති දත්ත", // TODO verify
    seeImpact: "බලපෑම බලන්න", // TODO verify
    seeImpactCard: "ඔබේ බලපෑම් කාඩ්පත බලන්න", // TODO verify
    kgTile: "කුණු බඳුනට නොගිය ආහාර (kg)", // TODO verify
    co2Tile: "වැළැක්වූ CO₂e (kg)", // TODO verify
    how: {
      button: "මෙය ඇස්තමේන්තු කරන්නේ කෙසේද?", // TODO verify
      title: "අපි බලපෑම ඇස්තමේන්තු කරන ආකාරය", // TODO verify
      meals: "ආහාර වේල් ගණන් කරනු ලැබේ, ඇස්තමේන්තු නොකෙරේ: දන්සල් ස්ථානයේ සත්කාරකයා බෙදූ වේල් ගණන ඇතුළත් කරයි.", // TODO verify
      kg: "කුණු බඳුනට නොගිය ආහාර ≈ වේල් × {kg} kg, සාමාන්‍ය පිසූ කොටසක්.", // TODO verify
      co2: "වැළැක්වූ CO₂e ≈ ආහාර kg × {co2}. මෙය නාස්ති නොවී අනුභව කළ ආහාර සඳහා දළ ගෝලීය සාමාන්‍යයකි (FAO, 2013), ඔබේ කුස්සියේ මිනුමක් නොවේ.", // TODO verify
      note: "ඇස්තමේන්තු වටයා ඇති අතර කිසිදා ලකුණු නොලැබේ. සත්කාරකයා ආරක්ෂිත යැයි තහවුරු කළ වේල් පමණක් ගණන් වේ.", // TODO verify
    },
    card: {
      title: "බලපෑම් කාඩ්පත", // TODO verify
      loading: "බලපෑම් කාඩ්පත පූරණය වෙමින්", // TODO verify
      back: "බලපෑම වෙත ආපසු", // TODO verify
      notFound: "මෙම බේරාගැනීමට තවම බලපෑම් කාඩ්පතක් නැත", // TODO verify
      notFoundBody: "ආහාර ආරක්ෂිතව බෙදූ බව දන්සල් ස්ථානය තහවුරු කළ පසු බලපෑම් කාඩ්පත් දිස්වේ.", // TODO verify
      eyebrow: "බලපෑම් කාඩ්පත · {date}", // TODO verify
      headline: "{point} හි වේල් {meals}ක් බෙදන ලදී", // TODO verify
      dish: "{donor} වෙතින් {dish}", // TODO verify
      kg: "කුණු බඳුනට නොගිය ආහාර", // TODO verify
      kgValue: "{kg} kg", // TODO verify
      co2: "වැළැක්වූ CO₂e", // TODO verify
      co2Value: "{kg} kg CO₂e", // TODO verify
      thanksFrom: "— {point} කණ්ඩායම", // TODO verify
      footer: "වේල් ගණන් කළේ සත්කාරකයා විසිනි. කිලෝග්‍රෑම් සහ CO₂e දළ ඇස්තමේන්තු වේ. මූලාකෘතිය · කෘත්‍රිම දත්ත.", // TODO verify
      shareTitle: "ඔබේ බලපෑම බෙදාගන්න", // TODO verify
      shareHint: "කාඩ්පත රූපයක් ලෙස සුරකින්න, නැතහොත් ඔබේ දුරකථනයෙන් බෙදාගන්න.", // TODO verify
      shareText: "Daily Dansal සමඟ {donor} වෙතින් වේල් {meals}ක් {point} හි බෙදන ලදී.", // TODO verify
      download: "රූපය බාගන්න", // TODO verify
      share: "බෙදාගන්න", // TODO verify
      making: "රූපය සාදමින්…", // TODO verify
      downloaded: "රූපය සුරකින ලදී.", // TODO verify
      downloadFailed: "රූපය සෑදිය නොහැකි විය. නැවත උත්සාහ කරන්න.", // TODO verify
      shareFailed: "බෙදාගත නොහැකි විය. ඒ වෙනුවට රූපය බාගන්න.", // TODO verify
      anonymous: "ස්තුති සටහන් නිර්නාමිකයි. අනුභව කළේ කවුදැයි අපි කිසිදා බෙදා නොගනිමු.", // TODO verify
      viewRescue: "බේරාගැනීම බලන්න", // TODO verify
    },
    thanks: {
      warm: "ඔබේ ආහාර උණුසුම්ව හොඳින් ඇසුරුම් කර ලැබුණා. ස්තුතියි!", // TODO verify
      everyone: "අද රාත්‍රී පැමිණි සැමට නැවුම් පිඟානක් ලැබුණා. අප ගැන සිතුවාට ස්තුතියි.", // TODO verify
      inTime: "කලට වේලාවට ලැබුණු නිසා කිසිවක් නාස්ති වුණේ නැහැ. ස්තුතියි!", // TODO verify
      again: "නැවතත් බෙදාගත්තාට ස්තුතියි. ඔබේ කරුණාව අපේ ස්ථානය පවත්වාගෙන යයි.", // TODO verify
    },
    thanksPick: {
      label: "පරිත්‍යාගශීලියාට ස්තුති සටහන", // TODO verify
      hint: "නිර්නාමිකයි. අනුභව කළ කිසිවෙකුගේ නම සඳහන් නොකරයි.", // TODO verify
    },
    month: {
      title: "ඔබේ බලපෑම", // TODO verify
      description: "{month} තුළ {donor} බෙදාගත් ආරක්ෂිත වේල්. සත්කාරකයා තහවුරු කළ වේල් පමණක් ගණන් වේ.", // TODO verify
      summary: "මෙම මාසය", // TODO verify
      meals: "බෙදූ වේල්", // TODO verify
      rescues: "සම්පූර්ණ කළ බේරාගැනීම්", // TODO verify
      chartTitle: "සතියකට වේල්", // TODO verify
      chartHint: "සත්කාරකයා තහවුරු කළ වේල්, පසුගිය සති {weeks}.", // TODO verify
      weekCol: "සතිය", // TODO verify
      mealsCol: "වේල්", // TODO verify
      weekOf: "{date} සතිය", // TODO verify
      lowData: "අඩු දත්ත ප්‍රකාරය: ප්‍රස්ථාරය වෙනුවට වගුවක් පෙන්වයි.", // TODO verify
      earned: "මෙම සතියේ ලැබුණා", // TODO verify
      badgeProgress: "මෙම සතියේ දින {count}/{target}", // TODO verify
      cardsTitle: "බලපෑම් කාඩ්පත්", // TODO verify
      cardsEmpty: "තවම බලපෑම් කාඩ්පත් නැත", // TODO verify
      cardsEmptyBody: "ඔබේ ආහාර ආරක්ෂිතව බෙදූ බව සත්කාරකයා තහවුරු කළ පසු කාඩ්පතක් මෙහි දිස්වේ.", // TODO verify
      cardLine: "වේල් {meals} · {dish}", // TODO verify
      open: "බලපෑම් කාඩ්පත විවෘත කරන්න", // TODO verify
    },
    wall: {
      title: "ශුන්‍ය නාස්ති බිත්තිය", // TODO verify
      label: "මගේ ව්‍යාපාරය ශුන්‍ය නාස්ති බිත්තියේ පෙන්වන්න", // TODO verify
      hint: "ඔබේ ව්‍යාපාරයේ නම, ප්‍රදේශය සහ මෙම මාසයේ වේල් ප්‍රජා පිටුවේ දිස්වේ. පෙරනිමියෙන් අක්‍රියයි.", // TODO verify
      nowOn: "{donor} දැන් ශුන්‍ය නාස්ති බිත්තියේ ඇත.", // TODO verify
      nowOff: "ශුන්‍ය නාස්ති බිත්තියෙන් ඉවත් කරන ලදී.", // TODO verify
      see: "බිත්තිය බලන්න", // TODO verify
      publicHint: "ලැයිස්තුගත වීමට තෝරාගත් ව්‍යාපාර, මෙම මාසයේ සත්කාරකයා තහවුරු කළ වේල් සමඟ.", // TODO verify
      empty: "තවම කිසිදු ව්‍යාපාරයක් බිත්තියට එක් වී නැත.", // TODO verify
      meals: "වේල් {meals}", // TODO verify
    },
    community: {
      title: "මෙම මාසයේ මෙහි", // TODO verify
      hint: "කොළඹ–මොරටුව මාර්ගය, {month}. සත්කාරකයා තහවුරු කළ බේරාගැනීම් පමණි.", // TODO verify
      pointsActive: "ක්‍රියාත්මක දන්සල් ස්ථාන", // TODO verify
    },
  },
  sms: {
    title: "කමලාගේ සාමාන්‍ය දුරකථනයට ලැබෙන දේ", // TODO verify
    description: "St. Anne's Hall වෙත දායක වූ එක් පොදු සාමාන්‍ය දුරකථනයක SMS. නම් හෝ අංක පෙන්වන්නේ නැත.", // TODO verify
    backHome: "මුල් පිටුවට", // TODO verify
    banner: "මෙම පිටුව සාමාන්‍ය දුරකථනයකට ලැබෙන SMS පණිවිඩ පෙන්වයි. යෙදුමක්, දත්ත සැලසුමක් හෝ ගිණුමක් අවශ්‍ය නැත.", // TODO verify
    today: "අද", // TODO verify
    count: "අකුරු {length}/{limit}", // TODO verify
    parts: "SMS {count}", // TODO verify
    unsubscribed: "මෙම දුරකථනය {point} වෙතින් SMS නවත්වා ඇත.", // TODO verify
    subscribeAgain: "නැවත දායක වන්න", // TODO verify
    thread: {
      title: "Daily Dansal · {point}", // TODO verify
      label: "පණිවිඩ", // TODO verify
      loading: "පණිවිඩ පූරණය වෙමින්…", // TODO verify
      received: "ලැබුණි", // TODO verify
      sent: "මෙම දුරකථනය පිළිතුරු දුන්නා", // TODO verify
      phoneLanguage: "දුරකථන භාෂාව: {language}", // TODO verify
    },
    reply: {
      quick: "ඉක්මන් පිළිතුරු", // TODO verify
      plates: "අද රෑට පිඟාන", // TODO verify
      fewer: "පිඟානක් අඩුවෙන්", // TODO verify
      more: "පිඟානක් වැඩියෙන්", // TODO verify
      label: "පිළිතුරක් ටයිප් කරන්න", // TODO verify
      placeholder: "උදා: BATH 2", // TODO verify
      send: "යවන්න", // TODO verify
    },
    help: {
      title: "එය ක්‍රියා කරන ආකාරය", // TODO verify
      intro: "එක් මූල පදයකින් පිළිතුරු දෙන්න. කැපිටල් හෝ සිම්පල් අකුරු දෙකම හරි.", // TODO verify
      bathKeyword: "BATH <අංකය>", // TODO verify
      keywords: {
        BATH: "අද රෑට පිඟාන කීයක් තබාගත යුතුදැයි ස්ථානයට කියන්න (1 සිට {max}). අවසන් පිළිතුර ගණන් ගැනේ.", // TODO verify
        SI: "ඉදිරි පණිවිඩ සිංහලෙන්.", // TODO verify
        TA: "ඉදිරි පණිවිඩ දෙමළෙන්.", // TODO verify
        EN: "ඉදිරි පණිවිඩ ඉංග්‍රීසියෙන්.", // TODO verify
        STOP: "මෙම ස්ථානයෙන් සියලු පණිවිඩ නවත්වන්න.", // TODO verify
        START: "STOP කළ පසු නැවත දායක වන්න.", // TODO verify
        HELP: "මූල පද ලැයිස්තුව SMS මගින් ලබාගන්න.", // TODO verify
      },
      notes: {
        demand: "BATH පිළිතුරු ස්ථානයේ නිර්නාමික ගණනට පමණක් එකතු වේ. පිළිතුරු දුන්නේ කවුදැයි ස්ථානය කිසිදා නොදකී.", // TODO verify
        language: "SI, TA සහ EN දුරකථනයේ භාෂාව වෙනස් කරයි, මෙම පිටුවේ නොවේ. පිටුව සඳහා ඉහළ භාෂා මෙනුව භාවිත කරන්න.", // TODO verify
        privacy: "නමක්, හැඳුනුම්පතක් හෝ ඡායාරූපයක් කිසිදා ඉල්ලන්නේ නැත. ආහාර සැමට නොමිලේ.", // TODO verify
      },
    },
    toast: {
      failed: "පිළිතුර යැවිය නොහැකි විය. පළමුව යමක් ටයිප් කරන්න.", // TODO verify
      stopped: "{point} වෙතින් දායකත්වය ඉවත් කළා.", // TODO verify
      started: "{point} වෙත නැවත දායක වුණා.", // TODO verify
      language: "දුරකථනයට දැන් {language} භාෂාවෙන් පණිවිඩ ලැබේ.", // TODO verify
      bath: "යැව්වා. ස්ථානයේ නිර්නාමික ගණනට දැන් පිඟාන {plates}ක් ඇතුළත්.", // TODO verify
    },
  },
  engine: {
    adopt: {
      reason: {
        history: "මෙතෙක් ආරක්ෂිත භාරදීම් {count}.", // TODO verify
        onRoute: "ඔබේ සාමාන්‍ය මාර්ගයේ සිට කි.මී. {km} ක් පමණ.", // TODO verify
        surplus: "එදින සවස සාමාන්‍යයෙන් කොටස් {portions} ක් පමණ ඉතිරියි (පසුගිය සති {weeks}, පොහොය සහ වැසි දින හැර).", // TODO verify
      },
    },
    draft: {
      reason: {
        itemsFromText: "ඔබේ විස්තරයෙන් ආහාර වර්ග {count}ක් හඳුනා ගත්තා.", // TODO verify
        typicalItemsVoice: "අනුකරණය කළ හඬ සටහන: ඔබ වැනි කඩයක සාමාන්‍යයෙන් ඉතිරි වන ආහාර යොදා ගත්තා.", // TODO verify
        typicalItemsPhoto: "අනුකරණය කළ ඡායාරූප පරීක්ෂාව: ඔබ වැනි කඩයක සාමාන්‍යයෙන් ඉතිරි වන ආහාර යොදා ගත්තා.", // TODO verify
        typicalItemsText: "ආහාර නමක් නැති නිසා ඔබ වැනි කඩයක සාමාන්‍යයෙන් ඉතිරි වන ආහාර යොදා ගත්තා.", // TODO verify
        portionsFromText: "ඔබේ විස්තරයෙන් කොටස් {portions}ක් ගත්තා.", // TODO verify
        portionsFromForecast: "සංඛ්‍යාවක් නැති නිසා අද රාත්‍රී පුරෝකථනය (කොටස් {portions}) යොදා ගත්තා.", // TODO verify
        portionsDefault: "සංඛ්‍යාවක් හෝ පුරෝකථනයක් නැති නිසා කොටස් {portions}කින් ආරම්භ කළා.", // TODO verify
        allergens: "විය හැකි අසාත්මිකතා සාමාන්‍ය වට්ටෝරු සහ ඔබේ වචන මත පදනම් වේ, රසායනාගාර පරීක්ෂණයක් නොවේ.", // TODO verify
        vegetarian: "සියලු ආහාර සාමාන්‍යයෙන් නිර්මාංශයි.", // TODO verify
        noBeef: "හරක් මස් ගැන සඳහන් නොවූ අතර මෙම ආහාරවල සාමාන්‍යයෙන් එය නැත.", // TODO verify
        halal: "හලාල් කිසි විටෙක අනුමාන නොකෙරේ: ඔබ දන්නේ නම් පමණක් සලකුණු කරන්න.", // TODO verify
      },
    },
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
    area: {
      dehiwala: "Dehiwala",
      mountLavinia: "Mount Lavinia",
      ratmalana: "Ratmalana",
      katubedda: "Katubedda",
      moratuwa: "Moratuwa",
    },
    weekdayShort: {
      "0": "ඉරි", // TODO verify
      "1": "සඳු", // TODO verify
      "2": "අඟ", // TODO verify
      "3": "බදා", // TODO verify
      "4": "බ්‍රහ", // TODO verify
      "5": "සිකු", // TODO verify
      "6": "සෙන", // TODO verify
    },
    weekdayPlural: {
      "0": "ඉරිදා දිනවල", // TODO verify
      "1": "සඳුදා දිනවල", // TODO verify
      "2": "අඟහරුවාදා දිනවල", // TODO verify
      "3": "බදාදා දිනවල", // TODO verify
      "4": "බ්‍රහස්පතින්දා දිනවල", // TODO verify
      "5": "සිකුරාදා දිනවල", // TODO verify
      "6": "සෙනසුරාදා දිනවල", // TODO verify
    },
    foodItems: {
      rice_curry: "බත් සහ ව්‍යංජන", // TODO verify
      buns: "බනිස්", // TODO verify
      kottu: "කොත්තු", // TODO verify
      string_hoppers: "ඉඳිආප්ප", // TODO verify
      dhal: "පරිප්පු ව්‍යංජනය", // TODO verify
      bread: "පාන්", // TODO verify
      short_eats: "කෙටි කෑම", // TODO verify
      cake: "කේක්", // TODO verify
      fried_rice: "ෆ්‍රයිඩ් රයිස්", // TODO verify
      chicken_curry: "කුකුළු මස් ව්‍යංජනය", // TODO verify
    },
    diet: {
      vegetarian: "නිර්මාංශ", // TODO verify
      halal: "හලාල්", // TODO verify
      no_beef: "හරක් මස් නැත", // TODO verify
      contains_egg: "බිත්තර අඩංගුයි", // TODO verify
    },
    allergens: {
      gluten: "ග්ලූටන්", // TODO verify
      nuts: "ඇට වර්ග", // TODO verify
      dairy: "කිරි නිෂ්පාදන", // TODO verify
      egg: "බිත්තර", // TODO verify
      seafood: "මුහුදු ආහාර", // TODO verify
    },
    storage: {
      room_temp: "කාමර උෂ්ණත්වය", // TODO verify
      hot_held: "උණුසුම්ව තබා ඇත", // TODO verify
      refrigerated: "ශීතකරණයේ", // TODO verify
    },
    storageHint: {
      room_temp: "පැය 2ක් ආරක්ෂිතයි", // TODO verify
      hot_held: "60 °C ට වැඩියෙන් · පැය 4ක් ආරක්ෂිතයි", // TODO verify
      refrigerated: "5 °C ට අඩුවෙන් · පැය 24ක් ආරක්ෂිතයි", // TODO verify
    },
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
      safeStarter: {
        name: "ආරක්ෂිත ආරම්භය", // TODO verify
        description: "ප්‍රශ්න 5ක ආහාර ආරක්ෂණ ප්‍රශ්නාවලිය සමත් වන්න.", // TODO verify
      },
      coldChainKeeper: {
        name: "සීතල දාම රකින්නා", // TODO verify
        description: "සියලු පිරික්සුම් ලකුණු කළ භාරදීම් 5ක්.", // TODO verify
      },
      clockBeater: {
        name: "ඔරලෝසුව පරදවන්නා", // TODO verify
        description: "ආරක්ෂිත ඔරලෝසුවේ මිනිත්තු 30+ ඉතිරිව තහවුරු කළ බෙදාහැරීම් 5ක්.", // TODO verify
      },
      zeroWasteWeek: {
        name: "අපතේ නොයන සතිය", // TODO verify
        description: "එක් සතියක දින 5ක අතිරික්තය බේරා ආරක්ෂිත බව තහවුරු විය.", // TODO verify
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
    brand: "Daily Dansal",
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
      pointsLink: "අද රෑ කෑමක් අවශ්‍යද? විවෘත දන්සල් ස්ථාන බලන්න", // TODO verify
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
      points: "අද රෑ දන්සල් ස්ථාන", // TODO verify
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
