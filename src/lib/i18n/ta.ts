import type { PartialDictionary } from "./types";

/**
 * Tamil. Every string here is a first draft and must be checked by a native
 * speaker before the demo. Missing keys fall back to English.
 * Personas, business names and place names stay in English on purpose, so they
 * match across languages (they are fictional proper nouns).
 */
export const ta: PartialDictionary = {
  common: {
    appName: "Daily Dansal",
    why: "ஏன்?", // TODO verify
    close: "மூடு", // TODO verify
    more: "மேலும்", // TODO verify
    loading: "ஏற்றுகிறது", // TODO verify
    comingSoon: "விரைவில்", // TODO verify
    openMenu: "மெனுவைத் திற", // TODO verify
    closeMenu: "மெனுவை மூடு", // TODO verify
    skipToContent: "முதன்மை உள்ளடக்கத்திற்குச் செல்", // TODO verify
  },
  theme: {
    toDark: "இருண்ட தீமிற்கு மாறு", // TODO verify
    toLight: "வெளிர் தீமிற்கு மாறு", // TODO verify
  },
  roles: {
    donor: "நன்கொடையாளர்", // TODO verify
    volunteer: "தன்னார்வலர்", // TODO verify
    host: "தன்சல் மைய நடத்துநர்", // TODO verify
    personas: {
      volunteerOrg: "Katubedda ↔ Dehiwala",
      hostOrg: "தன்சல் மையம், Moratuwa", // TODO verify
    },
  },
  workspace: {
    mainNav: "முதன்மை வழிசெலுத்தல்", // TODO verify
    toggleSidebar: "பக்கப்பட்டியைக் காட்டு/மறை", // TODO verify
    switchRole: "பங்கை மாற்று", // TODO verify
    signOut: "வெளியேறு", // TODO verify
    signedOut: "வெளியேறினீர்கள்.", // TODO verify
    viewingAs: "இவராகப் பார்க்கிறீர்கள்", // TODO verify
    displaySettings: "காட்சி அமைப்புகள்", // TODO verify
    displaySettingsDescription:
      "எழுத்து அளவு, மாறுபாடு, தீம் மற்றும் மொழி. இந்தச் சாதனத்தில் சேமிக்கப்படும்.", // TODO verify
    backToLanding: "Daily Dansal பற்றி", // TODO verify
    placeholderTitle: "இந்தத் திரை விரைவில் வரும்", // TODO verify
    placeholderBody:
      "தளவமைப்பு, வழிசெலுத்தல் மற்றும் பங்கு மாற்றம் செயல்படுகின்றன. இந்த அம்சம் பிந்தைய கட்டத்தில் உருவாக்கப்படும்.", // TODO verify
    groups: {
      overview: "மேலோட்டம்", // TODO verify
      food: "உணவு", // TODO verify
      missions: "பணிகள்", // TODO verify
      point: "தன்சல் மையம்", // TODO verify
      impact: "தாக்கம்", // TODO verify
    },
    nav: {
      dashboard: "முகப்புப் பலகை", // TODO verify
      listFood: "உணவைப் பட்டியலிடு", // TODO verify
      myListings: "எனது பட்டியல்கள்", // TODO verify
      missions: "பணிகள்", // TODO verify
      myRoute: "எனது பாதை", // TODO verify
      rewards: "நம்பகத்தன்மை வெகுமதிகள்", // TODO verify
      incoming: "வரும் உணவு", // TODO verify
      checkIn: "QR பதிவு", // TODO verify
      impact: "தாக்கம்", // TODO verify
      mealsServed: "வழங்கிய உணவுகள்", // TODO verify
    },
    tabs: {
      home: "முகப்பு", // TODO verify
      list: "பட்டியலிடு", // TODO verify
      listings: "பட்டியல்கள்", // TODO verify
      missions: "பணிகள்", // TODO verify
      route: "பாதை", // TODO verify
      incoming: "வருபவை", // TODO verify
      checkIn: "பதிவு", // TODO verify
      impact: "தாக்கம்", // TODO verify
    },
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
    largeTextHint: "எல்லா எழுத்துகளையும் பெரிதாக்கும் (18px அடிப்படை).", // TODO verify
    highContrast: "உயர் மாறுபாடு", // TODO verify
    highContrastHint: "அடர் எழுத்து மற்றும் வலுவான எல்லைகள்.", // TODO verify
    darkMode: "இருண்ட பயன்முறை", // TODO verify
    darkModeHint: "இருண்ட பின்னணியில் வெளிர் எழுத்து.", // TODO verify
    language: "மொழி", // TODO verify
  },
  landing: {
    nav: {
      about: "இது ஏன் முக்கியம்", // TODO verify
      howItWorks: "இது எப்படி செயல்படுகிறது", // TODO verify
      roles: "பங்குகள்", // TODO verify
      designSystem: "வடிவமைப்பு அமைப்பு", // TODO verify
      startDemo: "வழிகாட்டப்பட்ட காட்சியைத் தொடங்கு", // TODO verify
      signIn: "உள்நுழை", // TODO verify
    },
    hero: {
      eyebrow: "கொழும்பு–மொரட்டுவை · பாதுகாப்பான மீதி உணவு", // TODO verify
      title: "இன்றிரவின் மீதி, நாளைய பகிர்ந்த உணவு.", // TODO verify
      description: "Daily Dansal உள்ளூர் வணிகங்களின் பாதுகாப்பான மீதி சமைத்த உணவை, ஏற்கனவே அவ்வழியே பயணிக்கும் தன்னார்வலர்கள் மூலம், அனைவருக்கும் திறந்த தன்சல் மையங்களுக்கு, 2 மணி நேர பாதுகாப்புக் காலத்திற்குள் சேர்க்கிறது.", // TODO verify
      primary: "வழிகாட்டப்பட்ட காட்சியைத் தொடங்கு", // TODO verify
      secondary: "இது எப்படி செயல்படுகிறது என்று பார்", // TODO verify
      previewTitle: "ஒரு மீட்பு, 42 நிமிடங்கள்", // TODO verify
      previewListed: "12:58 · சோறும் கறியும் பட்டியலிடப்பட்டது", // TODO verify
      previewMatched: "13:02 · Hashini வந்துகொண்டிருக்கிறார்", // TODO verify
      previewPicked: "13:15 · Sunrise Bakery இல் எடுக்கப்பட்டது", // TODO verify
      previewConfirmed: "13:40 · St. Anne's Hall இல் பாதுகாப்பானது என சரிபார்க்கப்பட்டது", // TODO verify
    },
    overview: {
      title: "ஏன் Daily Dansal", // TODO verify
      description: "கொழும்பு–மொரட்டுவை வழித்தடத்திற்காக உருவாக்கப்பட்டது. அங்கு ஒவ்வொரு மாலையும் தேவைப்படுவோரிடமிருந்து சில கிலோமீட்டர் தொலைவில் நல்ல உணவு வீசப்படுகிறது. இவை வடிவமைப்பு விதிகள், பயன்பாட்டு எண்ணிக்கைகள் அல்ல.", // TODO verify
      safetyUnit: "மணி", // TODO verify
      safetyLabel: "அறை வெப்பநிலையில் சமைத்த உணவுக்கான பாதுகாப்புக் காலம்", // TODO verify
      languagesLabel: "மொழிகள்: ஆங்கிலம், சிங்களம், தமிழ்", // TODO verify
      accountsLabel: "உணவு பெறத் தேவையான கணக்குகள் அல்லது படிவங்கள்", // TODO verify
      rolesLabel: "ஒரே மீட்பில் பணியாற்றும் பங்குகள்", // TODO verify
    },
    howItWorks: {
      title: "இது எப்படி செயல்படுகிறது", // TODO verify
      description: "ஒரு நன்கொடை, பட்டியலிடுவதிலிருந்து தாக்கம் வரை, நான்கு படிகளில். முயற்சிக்க எந்தப் படியையும் திறக்கவும்.", // TODO verify
      step: "படி {n}", // TODO verify
      listTitle: "பட்டியலிடு", // TODO verify
      listDescription: "நன்கொடையாளர் மீதி உணவையும் அது அடுப்பிலிருந்து இறக்கப்பட்ட நேரத்தையும் குரல் செய்தி அல்லது உரை மூலம் பட்டியலிடுகிறார்.", // TODO verify
      listLink: "உணவைப் பட்டியலிட்டுப் பார்", // TODO verify
      clockTitle: "பாதுகாப்புக் கடிகாரம்", // TODO verify
      clockDescription: "ஒரு நிலையான விதி 2 மணி நேர எண்ணிக்கையைத் தொடங்குகிறது. காலாவதியான உணவு பூட்டப்பட்டு ஒருபோதும் பொருத்தப்படாது.", // TODO verify
      clockLink: "பாதுகாப்புக் கடிகாரத்தைப் பார்", // TODO verify
      matchTitle: "பொருத்து", // TODO verify
      matchDescription: "எளிய, விளக்கக்கூடிய விதிகள் ஏற்கனவே அவ்வழியே பயணிக்கும் தன்னார்வலரைப் பரிந்துரைத்து காரணத்தைக் காட்டுகின்றன.", // TODO verify
      matchLink: "தன்னார்வலர் பணிகளைப் பார்", // TODO verify
      servedTitle: "வழங்கப்பட்டது, காணப்பட்டது", // TODO verify
      servedDescription: "தன்சல் மையம் உணவு பாதுகாப்பானது என உறுதிசெய்து யாருக்கும் வழங்குகிறது. அனைவரும் வழங்கிய உணவுகளைப் பார்க்கலாம், யார் சாப்பிட்டார்கள் என்பதை அல்ல.", // TODO verify
      servedLink: "வழங்கிய உணவுகளைப் பார்", // TODO verify
    },
    roles: {
      title: "ஒரு மீட்பு, நான்கு பங்குகள்", // TODO verify
      description: "ஒரே நன்கொடையை ஒவ்வொரு பக்கத்திலிருந்தும் பின்தொடருங்கள். இங்குள்ள அனைத்து நபர்களும், வணிகங்களும், எண்களும் கற்பனையானவை.", // TODO verify
      donorTitle: "நன்கொடையாளர் · Ruwan", // TODO verify
      donorDescription: "மொரட்டுவையில் Sunrise Bakery உரிமையாளர். இன்றிரவின் மீதியை ஒரு நிமிடத்திற்குள் குரல் செய்தி அல்லது உரை மூலம் பட்டியலிடுகிறார்.", // TODO verify
      donorLink: "நன்கொடையாளர் பணியிடத்தைத் திற", // TODO verify
      volunteerTitle: "தன்னார்வலர் · Hashini", // TODO verify
      volunteerDescription: "பல்கலைக்கழக மாணவி, ரோட்டராக்ட் உறுப்பினர். கட்டுபெத்த → தெஹிவளை ஸ்கூட்டர் பயணத்தில் உணவை எடுக்கிறார்.", // TODO verify
      volunteerLink: "தன்னார்வலர் பணியிடத்தைத் திற", // TODO verify
      hostTitle: "தன்சல் மைய நடத்துநர் · St. Anne's Hall", // TODO verify
      hostDescription: "வந்தவுடன் QR குறியீட்டால் உணவைச் சரிபார்த்து, வரும் எவருக்கும் வழங்குகிறது. கேள்விகள் இல்லை.", // TODO verify
      hostLink: "நடத்துநர் பணியிடத்தைத் திற", // TODO verify
      recipientTitle: "பெறுநர் · சாதாரண தொலைபேசி SMS", // TODO verify
      recipientDescription: "பகிரப்பட்ட சாதாரண தொலைபேசியில் SMS மூலம் இன்றைய உணவைக் கண்டறிகிறார். செயலி இல்லை, கணக்கு இல்லை, பெயர் பதிவு இல்லை.", // TODO verify
      recipientNote: "SMS உருவகப்படுத்தி விரைவில்", // TODO verify
    },
    footer: {
      copyright: "© 2026 Team Blind Bandits · NEXUS 2026 முன்மாதிரி · அனைத்து தரவும் செயற்கையானவை", // TODO verify
      platform: "தளம்", // TODO verify
      workspaces: "பணியிடங்கள்", // TODO verify
      resources: "வளங்கள்", // TODO verify
    },
  },
  demo: {
    title: "வழிகாட்டப்பட்ட காட்சி", // TODO verify
    description: "ஒரு நன்கொடையைப் பட்டியலிடுவதிலிருந்து பொருத்தம், சேகரிப்பு மற்றும் தாக்கம் வரை பின்தொடருங்கள். வழிகாட்டப்பட்ட பயணம் பிந்தைய கட்டத்தில் உருவாக்கப்படும்.", // TODO verify
    backHome: "முகப்புப் பக்கத்திற்குத் திரும்பு", // TODO verify
  },
  auth: {
    backHome: "முகப்புக்குத் திரும்பு", // TODO verify
    demoNotice: "டெமோ மட்டும்: எதுவும் எங்கும் அனுப்பப்படாது, உங்கள் கடவுச்சொல் ஒருபோதும் சேமிக்கப்படாது.", // TODO verify
    fields: {
      name: "முழுப் பெயர்", // TODO verify
      phone: "மொபைல் எண்", // TODO verify
      phonePlaceholder: "07X XXX XXXX", // TODO verify
      emailOptional: "மின்னஞ்சல் (விருப்பத்தேர்வு)", // TODO verify
      password: "கடவுச்சொல்", // TODO verify
      passwordHint: "குறைந்தது 8 எழுத்துகள்.", // TODO verify
      showPassword: "கடவுச்சொல்லைக் காட்டு", // TODO verify
      hidePassword: "கடவுச்சொல்லை மறை", // TODO verify
      roleSignIn: "இவராக உள்நுழை", // TODO verify
      roleRegister: "நான் இணைய விரும்புவது", // TODO verify
    },
    login: {
      title: "உள்நுழை", // TODO verify
      description: "மீண்டும் வருக. உங்கள் பணியிடத்தைத் திறக்க உள்நுழையுங்கள்.", // TODO verify
      submit: "உள்நுழை", // TODO verify
      success: "உள்நுழைந்தீர்கள். உங்கள் பணியிடம் திறக்கிறது.", // TODO verify
      noAccount: "Daily Dansal க்குப் புதியவரா?", // TODO verify
      switch: "கணக்கை உருவாக்கு", // TODO verify
    },
    register: {
      title: "கணக்கை உருவாக்கு", // TODO verify
      description: "உணவு வணிகங்கள், தன்னார்வலர்கள் மற்றும் தன்சல் மையங்களுக்கு. உணவு பெற ஒருபோதும் கணக்கு தேவையில்லை.", // TODO verify
      submit: "கணக்கை உருவாக்கு", // TODO verify
      success: "கணக்கு உருவாக்கப்பட்டது. உங்கள் பணியிடம் திறக்கிறது.", // TODO verify
      haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?", // TODO verify
      switch: "உள்நுழை", // TODO verify
    },
    panel: {
      registerTitle: "Daily Dansal க்குப் புதியவரா?", // TODO verify
      registerBody: "நன்கொடையாளர், தன்னார்வலர் அல்லது தன்சல் மைய நடத்துநராக இணைந்து பாதுகாப்பான மீதி உணவு இன்றிரவே மக்களைச் சென்றடைய உதவுங்கள்.", // TODO verify
      loginTitle: "ஏற்கனவே எங்களுடன் உள்ளீர்களா?", // TODO verify
      loginBody: "நீங்கள் நிறுத்திய இடத்திலிருந்து தொடர உள்நுழையுங்கள்: பட்டியல்கள், பணிகள் அல்லது வரும் உணவு.", // TODO verify
    },
    demo: {
      title: "விரைவு டெமோ அணுகல்", // TODO verify
      description: "முன்மாதிரியை மதிப்பாய்வு செய்கிறீர்களா? கணக்கு இல்லாமல் எந்தப் பங்கையும் திறக்கவும்.", // TODO verify
      continueAs: "{role} ஆகத் தொடர்", // TODO verify
      recipientNote: "உணவு பெறுகிறீர்களா? கணக்கு தேவையில்லை. தன்சல் மையங்கள் யாருக்கும் சேவை செய்கின்றன, புதுப்பிப்புகள் SMS மூலம் வரும்.", // TODO verify
    },
    errors: {
      phoneRequired: "உங்கள் மொபைல் எண்ணை உள்ளிடவும்.", // TODO verify
      phone: "077 123 4567 போன்ற இலங்கை மொபைல் எண்ணை உள்ளிடவும்.", // TODO verify
      passwordRequired: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்.", // TODO verify
      passwordShort: "குறைந்தது 8 எழுத்துகளைப் பயன்படுத்தவும்.", // TODO verify
      name: "உங்கள் பெயரை உள்ளிடவும்.", // TODO verify
      email: "சரியான மின்னஞ்சலை உள்ளிடவும், அல்லது காலியாக விடவும்.", // TODO verify
      role: "ஒரு பங்கைத் தேர்ந்தெடுக்கவும்.", // TODO verify
    },
  },
};
