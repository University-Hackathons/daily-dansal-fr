import type { PartialDictionary } from "./types";

/**
 * Tamil. Every string here is a first draft and must be checked by a native
 * speaker before the demo. Missing keys fall back to English.
 * Personas, business names and place names stay in English on purpose, so they
 * match across languages (they are fictional proper nouns).
 */
export const ta: PartialDictionary = {
  designSystem: {
    layout: {
      stickyPrimary: "பட்டியலை வெளியிடு", // TODO verify
      stickySecondary: "வரைவைச் சேமி", // TODO verify
      stickyFiller: "படிவப் புலங்கள் இங்கே இருக்கும். தொலைபேசியில் உருட்டினாலும் செயல்கள் கைக்கெட்டும் தூரத்தில் இருக்கும்.", // TODO verify
      stickyBody: "பக்கத்தின் முதன்மைச் செயல். கைபேசியில் திரையின் கீழே, கீழ் வழிசெலுத்தலுக்கு மேலே, முழு அகலப் பொத்தான்களுடன் ஒட்டியிருக்கும். 768px முதல் வரிசையில் வலதுபுறம் இருக்கும்.", // TODO verify
      stickyTitle: "StickyActionBar",
      dialogConfirmed: "எடுப்பு உறுதிசெய்யப்பட்டது (எடுத்துக்காட்டு மட்டும்).", // TODO verify
      dialogConfirm: "எடுப்பை உறுதிசெய்", // TODO verify
      dialogCancel: "ரத்து செய்", // TODO verify
      dialogExampleBody: "வெப்பம் காக்கும் பையைக் கொண்டுவாருங்கள். வந்ததும் மையம் உணவைச் சரிபார்க்கும்.", // TODO verify
      dialogExampleDescription: "Sunrise Bakery · சோறும் கறியும், 40 பங்குகள். இரவு 9:30 வரை பாதுகாப்பானது.", // TODO verify
      dialogExampleTitle: "எடுப்பை உறுதிசெய்", // TODO verify
      dialogOpen: "எடுத்துக்காட்டைத் திற", // TODO verify
      dialogBody: "ஒரே கூறு, அதே props: 768px க்குக் கீழ் கீழ்த்தாள் (Drawer), 768px முதல் மைய Dialog.", // TODO verify
      dialogTitle: "ResponsiveDialog",
      sampleKottu: "காய்கறி கொத்து · 18 பங்குகள்", // TODO verify
      sampleBread: "பாணும் பன்னும் · 25 பங்குகள்", // TODO verify
      sampleRice: "சோறும் கறியும் · 40 பங்குகள்", // TODO verify
      colStatus: "நிலை", // TODO verify
      colSafeUntil: "பாதுகாப்பான நேரம் வரை", // TODO verify
      colDonor: "நன்கொடையாளர்", // TODO verify
      colFood: "உணவு", // TODO verify
      tableCaption: "எடுத்துக்காட்டு மீட்புகள் (செயற்கை)", // TODO verify
      tableBody: "பதிவுப் பட்டியல்கள் கைபேசியில் அட்டைகளாகவும், நெடுவரிசைகளைப் பார்ப்பது உதவும் 768px முதல் அட்டவணையாகவும் இருக்கும். அகலமான அட்டவணைகள் பக்கம் அல்ல, தங்கள் பகுதிக்குள் உருளும்.", // TODO verify
      tableTitle: "அட்டைகள் → அட்டவணை", // TODO verify
      pageContainerWide: "wide · அடர்த்தியான டாஷ்போர்டுகள்", // TODO verify
      pageContainerDefault: "default · பெரும்பாலான பக்கங்கள்", // TODO verify
      pageContainerNarrow: "narrow · படிவங்கள், வாசிப்பு", // TODO verify
      pageContainerBody: "பக்க உள்ளடக்கத்தை மையப்படுத்தி நிலையான ஓரங்களைச் சேர்க்கும் (16px, 640px முதல் 24px, 1024px முதல் 32px). அகலங்கள்: narrow (max-w-3xl), default (max-w-6xl), wide (max-w-7xl).", // TODO verify
      pageContainerTitle: "PageContainer",
      appShellLive: "நேரடிப் பணியிடத்தைத் திற", // TODO verify
      breakpointDesktop: "டெஸ்க்டாப்", // TODO verify
      breakpointTablet: "டேப்லெட்", // TODO verify
      breakpointMobile: "கைபேசி", // TODO verify
      appShellDesktop: "1024px மற்றும் மேல்: லேபிள்களுடன் முழுப் பக்கப்பட்டி, மேல் பட்டி.", // TODO verify
      appShellTablet: "768–1023px: பக்கப்பட்டி ஐகான் வரிசையாகச் சுருங்கும், லேபிள்கள் குறிப்புகளாக. விரிவாக்கலாம்.", // TODO verify
      appShellMobile: "768px க்குக் கீழ்: மேல் பட்டி, கீழ் வழிசெலுத்தல். \"மேலும்\" முழு மெனுவைத் தாளாகத் திறக்கும்.", // TODO verify
      appShellBody: "ஒவ்வொரு பாத்திரப் பணியிடமும் AppShell க்குள் காட்டப்படும். ஒவ்வொரு பாத்திரமும் தனது வழிசெலுத்தல் உருப்படிகளை props ஆகக் கொடுக்கும்.", // TODO verify
      appShellTitle: "AppShell",
      description: "உண்மையான பதிலளிக்கும் வலைச் செயலி, ஒருபோதும் தொலைபேசி மாதிரி அல்ல. முதலில் 360px க்கு வடிவமைத்து, பின் md (768px), lg (1024px) மாற்றங்களைச் சேர்க்கவும். ஒவ்வொரு முறையும் மாறுவதைப் பார்க்க இந்தச் சாளரத்தின் அளவை மாற்றவும்.", // TODO verify
      title: "தளவமைப்பு, பதிலளிக்கும் முறைகள்", // TODO verify
    },
    modes: {
      description: "இந்தச் சாதனத்தில் சேமிக்கப்படும். அவை <html> உறுப்பில் data-text, data-contrast ஐ அமைப்பதால் முழுச் செயலியும் மாறும்.", // TODO verify
      title: "அணுகல்தன்மைப் பயன்முறைகள்", // TODO verify
    },
    cards: {
      emptyAction: "வழியை மாற்று", // TODO verify
      emptyBody: "Katubedda, Dehiwala இடையே உணவு பட்டியலிடப்பட்டதும் தெரிவிப்போம்.", // TODO verify
      emptyTitle: "உங்கள் வழியில் இன்னும் பணிகள் இல்லை", // TODO verify
      listingAction: "விவரங்களைப் பார்", // TODO verify
      listingBody: "Hashini க்குப் பரிந்துரை: அவரது Katubedda → Dehiwala வழியில், 4 நிமிட மாற்றுப் பாதை.", // TODO verify
      listingMeta: "Sunrise Bakery · Moratuwa",
      listingTitle: "சோறும் கறியும், 20 பங்குகள்", // TODO verify
      statCo2Note: "சமைத்த சோற்றின் சராசரி உமிழ்வின் அடிப்படையில்.", // TODO verify
      statCo2: "இந்த வாரம் தவிர்த்த CO₂e", // TODO verify
      statOnTime: "நேரத்தில் எடுத்தவை", // TODO verify
      statMeals: "மையத்தில் பரிமாறிய உணவுகள்", // TODO verify
      sectionAction: "அனைத்தையும் பார்", // TODO verify
      sectionDescription: "விருப்பச் செயலுடன் கூடிய பகுதித் தலைப்பு.", // TODO verify
      sectionTitle: "இன்று St. Anne's Hall இல்", // TODO verify
      description: "பகுதித் தலைப்புகள், புள்ளிவிவர ஓடுகள், அட்டைகள், வெற்று நிலைகள்.", // TODO verify
      title: "அட்டைகள், தளவமைப்பு", // TODO verify
    },
    toasts: {
      errorBody: "பாதுகாப்பு நேரத்தைக் கடந்த உணவைப் பொருத்த முடியாது.", // TODO verify
      errorTitle: "இந்தப் பட்டியல் காலாவதியாகிவிட்டது", // TODO verify
      warningBody: "Hashini 12 நிமிடத் தொலைவில். உணவை மூடி வைக்கவும்.", // TODO verify
      warningTitle: "பாதுகாப்பான நேரம் 45 நிமிடங்கள் மீதம்", // TODO verify
      successBody: "Moratuwa வழியிலுள்ள தன்னார்வலர்கள் இப்போது பார்க்கலாம்.", // TODO verify
      successTitle: "பட்டியல் வெளியிடப்பட்டது", // TODO verify
      error: "பிழைச் செய்தி", // TODO verify
      warning: "எச்சரிக்கைச் செய்தி", // TODO verify
      success: "வெற்றிச் செய்தி", // TODO verify
      description: "ஒவ்வொரு வெற்றி, எச்சரிக்கை, பிழைக்கான பின்னூட்டமும் sonner வழியாகச் செல்லும்.", // TODO verify
      title: "அறிவிப்புச் செய்திகள்", // TODO verify
    },
    badges: {
      variant: {
        destructive: "அழிக்கும்", // TODO verify
        outline: "கோட்டுரு", // TODO verify
        secondary: "இரண்டாம் நிலை", // TODO verify
        default: "இயல்பு", // TODO verify
      },
      base: "அடிப்படைப் பதக்க வகைகள்", // TODO verify
      ai: "AI லேபிள்", // TODO verify
      status: "மீட்பு நிலை", // TODO verify
      description: "நிலை எப்போதும் ஐகானையும் சொல்லையும் இணைக்கிறது. வண்ணம் மட்டுமே ஒருபோதும் குறியீடாக இருக்காது.", // TODO verify
      title: "பதக்கங்கள்", // TODO verify
    },
    forms: {
      voiceReminders: "குரல் குறிப்பு நினைவூட்டல்கள்", // TODO verify
      pickupOptions: {
        hour: "1 மணி நேரத்திற்குள்", // TODO verify
        thirty: "30 நிமிடங்களுக்குள்", // TODO verify
        now: "இப்போது", // TODO verify
      },
      pickup: "எடுக்கும் நேரம்", // TODO verify
      dairy: "பால் பொருட்கள் உள்ளன", // TODO verify
      nuts: "கொட்டைகள் உள்ளன", // TODO verify
      allergens: "ஒவ்வாமைப் பொருட்கள்", // TODO verify
      storageOptions: {
        chilled: "குளிர்ச்சியாக, 5 °C க்குக் கீழ்", // TODO verify
        hot: "சூடாக, 63 °C க்கு மேல்", // TODO verify
        room: "அறை வெப்பநிலை (2 மணி நேரம்)", // TODO verify
      },
      storagePlaceholder: "சேமிப்பைத் தேர்ந்தெடுக்கவும்", // TODO verify
      storage: "உணவு எப்படிச் சேமிக்கப்பட்டுள்ளது?", // TODO verify
      notesPlaceholder: "எ.கா. பின் கதவில் Ruwan ஐக் கேளுங்கள்", // TODO verify
      notes: "தன்னார்வலருக்கான குறிப்புகள்", // TODO verify
      businessNameError: "உங்கள் வணிகத்தின் பெயரை உள்ளிடவும்", // TODO verify
      businessNamePlaceholder: "எ.கா. Sunrise Bakery", // TODO verify
      businessName: "வணிகத்தின் பெயர்", // TODO verify
      description: "உள்ளீடுகள் 44px உயரம், 16px உரை, எனவே தொலைபேசிகள் பெரிதாக்காது. தேர்வுப்பெட்டிகள், ரேடியோக்கள், சுவிட்சுகளைச் சுற்றி 44px தொடு பகுதி உள்ளது.", // TODO verify
      title: "படிவக் கட்டுப்பாடுகள்", // TODO verify
    },
    buttons: {
      iconLast: "லேபிள் + ஐகான்", // TODO verify
      iconFirst: "ஐகான் + லேபிள்", // TODO verify
      next: "அடுத்த படி", // TODO verify
      settings: "அமைப்புகள்", // TODO verify
      add: "பட்டியலைச் சேர்", // TODO verify
      withIcon: "உணவைப் பட்டியலிடு", // TODO verify
      disabled: "முடக்கப்பட்டது", // TODO verify
      size: {
        lg: "பெரியது", // TODO verify
        default: "இயல்பு", // TODO verify
        sm: "சிறியது", // TODO verify
        xs: "மிகச் சிறியது", // TODO verify
      },
      variant: {
        link: "இணைப்பு", // TODO verify
        destructive: "அழிக்கும்", // TODO verify
        ghost: "மங்கலான", // TODO verify
        outline: "கோட்டுரு", // TODO verify
        secondary: "இரண்டாம் நிலை", // TODO verify
        default: "முதன்மை", // TODO verify
      },
      states: "நிலைகள்", // TODO verify
      icons: "ஐகான் பொத்தான்கள்", // TODO verify
      sizes: "அளவுகள்", // TODO verify
      variants: "வகைகள்", // TODO verify
      description: "ஒவ்வொரு அளவும் குறைந்தது 44px உயரம். அவற்றின் வழியே நகரவும் கவன வளையத்தைப் பார்க்கவும் Tab ஐ அழுத்தவும்.", // TODO verify
      title: "பொத்தான்கள்", // TODO verify
    },
    type: {
      tamilSample: "பாதுகாப்பான உணவு, தன்சல் மையத்திற்கு",
      sinhalaSample: "සෞඛ්‍යාරක්ෂිත ආහාර, දන්සල වෙත",
      tamil: "தமிழ்", // TODO verify
      sinhala: "சிங்களம்", // TODO verify
      scripts: "உள்ளூர் எழுத்துகள்", // TODO verify
      scale: {
        caption: "தலைப்புக் குறிப்பு", // TODO verify
        small: "சிறியது", // TODO verify
        body: "உரை", // TODO verify
        bodyLarge: "பெரிய உரை", // TODO verify
        h3: "தலைப்பு 3", // TODO verify
        h2: "தலைப்பு 2", // TODO verify
        h1: "தலைப்பு 1", // TODO verify
        display: "காட்சி", // TODO verify
      },
      sample: "புதிய சோறும் கறியும், பிற்பகல் 2:30 வரை பாதுகாப்பானது", // TODO verify
      description: "லத்தீன் உரைக்கு Inter, உள்ளூர் எழுத்துகளுக்கு Noto Sans Sinhala, Noto Sans Tamil, ஒரே எழுத்துரு வரிசையில். அடிப்படை 16px, வரி உயரம் 1.5.", // TODO verify
      title: "எழுத்துருவியல்", // TODO verify
    },
    colours: {
      wcag: {
        Fail: "AA க்குக் கீழ்", // TODO verify
        AA: "AA",
        "AA Large": "AA பெரியது", // TODO verify
        AAA: "AAA",
      },
      measuring: "அளவிடுகிறது…", // TODO verify
      decorative: "அலங்காரப் பிரிப்புக் கோடுகள் மட்டும்", // TODO verify
      uiFail: "3:1 க்குக் கீழ்", // TODO verify
      uiPass: "UI க்கு 3:1 பூர்த்தி", // TODO verify
      vsBackground: "பின்னணிக்கு எதிராக", // TODO verify
      onSurface: "மேற்பரப்பில் உரை", // TODO verify
      text: "உரை", // TODO verify
      surface: "மேற்பரப்பு", // TODO verify
      groups: {
        charts: "வரைபடங்கள்", // TODO verify
        lines: "கோடுகள், கவனம்", // TODO verify
        status: "நிலை", // TODO verify
        brand: "பிராண்ட், மேற்பரப்புகள்", // TODO verify
      },
      description: "Hex மதிப்பு globals.css இலுள்ள OKLCH டோக்கன்களிலிருந்து மாற்றப்பட்டது. விகிதம் என்பது அதன் மேற்பரப்பில் உரை வண்ணம்: சாதாரண உரைக்கு AA குறைந்தபட்சம் 4.5:1, பெரிய உரை, UI பகுதிகளுக்கு 3:1.", // TODO verify
      title: "வண்ணம்", // TODO verify
    },
    nav: "இந்தப் பக்கத்தில்", // TODO verify
    intro: "Daily Dansal முன்மாதிரிக்கான டோக்கன்கள், எழுத்துரு, கூறுகள். வண்ண மதிப்புகளும் வேறுபாட்டு விகிதங்களும் பக்கத்திலிருந்து நேரடியாகப் படிக்கப்படுகின்றன; மீண்டும் சரிபார்க்கப் பயன்முறையை மாற்றவும்.", // TODO verify
    title: "வடிவமைப்பு அமைப்பு", // TODO verify
  },
  guidedDemo: {
    steps: {
      end: {
        body: "பட்டியல் → பொருத்தம் → சேகரிப்பு → தாக்கம், சுமார் 30 நிமிட டெமோ நேரத்தில். முடிக்க முடி அழுத்துங்கள்.", // TODO verify
        title: "ஒரு நன்கொடை, தொடக்கம் முதல் முடிவு வரை", // TODO verify
      },
      sms: {
        body: "மையம் திறந்திருக்கும்போது Kamala வின் பகிர்ந்த அடிப்படைத் தொலைபேசிக்கு எளிய SMS வரும். பயன்பாடு இல்லை, கணக்கு இல்லை, கேள்விகள் இல்லை.", // TODO verify
        title: "யார் வேண்டுமானாலும் உணவு பெறலாம்", // TODO verify
      },
      impact: {
        body: "மையத்தில் வழங்கப்பட்ட உணவுகள், தவிர்க்கப்பட்ட வீணடிப்பு, நன்றியுடன், பகிரத் தயார். யார் சாப்பிட்டார்கள் என்பது ஒருபோதும் இல்லை.", // TODO verify
        title: "Ruwan தாக்கத்தைக் காண்கிறார்", // TODO verify
      },
      hostCheck: {
        body: "பன்கள் வந்துவிட்டன. விருந்தோம்புநர் நேரம், பொதி, தோற்றத்தைச் சரிபார்க்கிறார். இந்தச் சரிபார்ப்புக்குப் பிறகுதான் புள்ளிகள் வழங்கப்படும்.", // TODO verify
        title: "St. Anne's வந்தவுடன் சரிபார்க்கிறது", // TODO verify
      },
      mission: {
        body: "அவள் ஏற்றுக்கொண்டாள். ஒவ்வொரு முனையிலும் குறியீட்டு வருகையும் சிறு சரிபார்ப்புப் பட்டியலும் ஒப்படைப்பைப் பாதுகாப்பாகப் பதிவு செய்கின்றன.", // TODO verify
        title: "சேகரித்து ஒப்படையுங்கள்", // TODO verify
      },
      offer: {
        body: "அவளது பயணத்தில் ஒரு சிறிய மாற்றுவழி, எடுக்கும் நேரம் மற்றும் அது எவ்வளவு கடினம் என்பதுடன்.", // TODO verify
        title: "Hashini க்கு வாய்ப்பு கிடைக்கிறது", // TODO verify
      },
      whyMatch: {
        body: "வாய்ப்பு ஏற்கனவே இந்த வழியில் செல்லும் Hashini க்குச் செல்கிறது. ஒவ்வொரு உருவக மதிப்பெண்ணும் அதன் காரணங்களைக் காட்டும்.", // TODO verify
        title: "ஏன் இந்தப் பொருத்தம்?", // TODO verify
      },
      safetyClock: {
        body: "அறை வெப்பநிலையில் சமைத்த உணவு 2 மணி நேரம் பாதுகாப்பானது (WHO Five Keys). கடிகாரம் முடிந்ததும் பட்டியல் பூட்டப்படும்.", // TODO verify
        title: "பாதுகாப்புக் கடிகாரம்", // TODO verify
      },
      quickList: {
        body: "குரல் குறிப்பு அல்லது படம் வரைவாக மாறும் (AI உருவகப்படுத்தப்பட்டது). பாதுகாப்பை விதிகள் தீர்மானிக்கின்றன, AI அல்ல.", // TODO verify
        title: "பேசுங்கள், படம் எடுங்கள் அல்லது தட்டச்சு செய்யுங்கள்", // TODO verify
      },
      donorHome: {
        body: "Ruwan இடம் பன்கள் மீதமுள்ளன. அவற்றைப் பட்டியலிட அவரது தொலைபேசியில் ஒரு நிமிடத்துக்கும் குறைவு போதும்.", // TODO verify
        title: "Sunrise Bakery இல் மூடும் நேரம்", // TODO verify
      },
    },
    end: "விளக்கத்தை முடி", // TODO verify
    finish: "முடி", // TODO verify
    next: "அடுத்து", // TODO verify
    back: "பின்", // TODO verify
    progress: "படி {n} / {total}", // TODO verify
  },
  usability: {
    demo: {
      play: "வழிகாட்டும் விளக்கத்தை இயக்கு", // TODO verify
      hint: "வீடியோவுக்காக, நான்கு பக்கங்களிலும் ஒரு நன்கொடையைப் படிப்படியாகக் காட்டும். டெமோ தரவை மீட்டமைக்கும்.", // TODO verify
      title: "வழிகாட்டும் விளக்கம்", // TODO verify
    },
    results: {
      phase: {
        done: "முடிந்தது", // TODO verify
        feedback: "கருத்துக்காகக் காத்திருக்கிறது", // TODO verify
        intro2: "நடைபெறுகிறது", // TODO verify
        running: "நடைபெறுகிறது", // TODO verify
        intro1: "தொடங்கவில்லை", // TODO verify
      },
      outcome: {
        not_reached: "– அடையவில்லை", // TODO verify
        skipped: "✗ தவிர்க்கப்பட்டது", // TODO verify
        self: "✓ (முடிந்ததாகச் சொன்னார்)", // TODO verify
        auto: "✓", // TODO verify
      },
      cols: {
        sus: "SUS",
        status: "நிலை", // TODO verify
        ease: "எளிமை", // TODO verify
        stuck: "சிக்கல்", // TODO verify
        errors: "பிழைகள்", // TODO verify
        time: "நேரம் (நிமி)", // TODO verify
        tasks: "பணிகள்", // TODO verify
        scenario: "சூழல் 2", // TODO verify
        device: "சாதனம்", // TODO verify
        role: "பங்கு", // TODO verify
        date: "தேதி", // TODO verify
        participant: "குறியீடு", // TODO verify
      },
      summary: "{done}/{total} பணிகள் · {time} நிமி · {errors} பிழைகள் · {stuck} சிக்கல்", // TODO verify
      emptyBody: "அமர்வு தொடங்கியவுடன் இங்கே தோன்றும்.", // TODO verify
      empty: "இன்னும் அமர்வுகள் இல்லை", // TODO verify
      cleared: "முடிவுகள் அழிக்கப்பட்டன", // TODO verify
      clearConfirm: "நிரந்தரமாக அழி", // TODO verify
      clearBody: "இது இந்தச் சாதனத்திலிருந்து {count} அமர்வுகளை நிரந்தரமாக அழிக்கும். தேவையெனில் முதலில் CSV ஏற்றுமதி செய்யுங்கள்.", // TODO verify
      clearTitle: "அனைத்து முடிவுகளையும் அழிக்கவா?", // TODO verify
      clear: "முடிவுகளை அழி", // TODO verify
      exported: "{count} அமர்வுகள் ஏற்றுமதி செய்யப்பட்டன", // TODO verify
      export: "CSV ஏற்றுமதி", // TODO verify
      label: "உண்மையான சோதனைத் தரவு — ஒப்புதலுடன் சேகரிக்கப்பட்டது, பெயர்கள் இல்லை.", // TODO verify
      hint: "இந்தச் சாதனத்தில் நடந்த ஒவ்வொரு அமர்வும். CSV இல் ஒரு பணிக்கு ஒரு வரிசை.", // TODO verify
      title: "சோதனை முடிவுகள்", // TODO verify
      link: "முடிவுகளைக் காண்க", // TODO verify
    },
    sus: {
      items: {
        q10: "இந்தப் பயன்பாட்டைத் தொடங்கும் முன் பல விஷயங்களைக் கற்க வேண்டியிருந்தது.", // TODO verify
        q9: "பயன்பாட்டைப் பயன்படுத்தும்போது மிகுந்த நம்பிக்கையாக உணர்ந்தேன்.", // TODO verify
        q8: "பயன்பாட்டைப் பயன்படுத்துவது மிகவும் சிரமமாக இருந்தது.", // TODO verify
        q7: "பெரும்பாலானோர் இந்தப் பயன்பாட்டை மிக விரைவாகக் கற்றுக்கொள்வார்கள் என்று நினைக்கிறேன்.", // TODO verify
        q6: "இந்தப் பயன்பாட்டில் அதிக முரண்பாடுகள் இருந்தன என்று நினைத்தேன்.", // TODO verify
        q5: "இந்தப் பயன்பாட்டின் பல்வேறு செயல்பாடுகள் நன்கு ஒருங்கிணைக்கப்பட்டிருந்தன.", // TODO verify
        q4: "இந்தப் பயன்பாட்டைப் பயன்படுத்த ஒரு தொழில்நுட்ப நபரின் உதவி தேவைப்படும் என்று நினைக்கிறேன்.", // TODO verify
        q3: "பயன்பாடு பயன்படுத்த எளிதானது என்று நினைத்தேன்.", // TODO verify
        q2: "பயன்பாடு தேவையில்லாமல் சிக்கலானதாக இருந்தது.", // TODO verify
        q1: "இந்தப் பயன்பாட்டை அடிக்கடி பயன்படுத்த விரும்புவேன் என்று நினைக்கிறேன்.", // TODO verify
      },
      agree: "முழுமையாக உடன்படுகிறேன்", // TODO verify
      disagree: "கடுமையாக உடன்படவில்லை", // TODO verify
      toggleHint: "விருப்பம், சுமார் 2 நிமிடங்கள்.", // TODO verify
      toggle: "அமைப்பு பயன்பாட்டு அளவுகோலைச் சேர்க்கவும் (10 கேள்விகள்)", // TODO verify
    },
    feedback: {
      errors: {
        susItem: "இதற்குப் பதிலளியுங்கள்.", // TODO verify
        sus: "அனைத்து 10 கேள்விகளுக்கும் பதிலளியுங்கள், அல்லது வினாத்தாளின் டிக்கை நீக்குங்கள்.", // TODO verify
        long: "1000 எழுத்துகளுக்குள் வைக்கவும்.", // TODO verify
        ease: "1 முதல் 5 வரை ஒரு எண்ணைத் தேர்ந்தெடுக்கவும்.", // TODO verify
      },
      backToTest: "சோதனைப் பக்கத்துக்குத் திரும்பு", // TODO verify
      notYetBody: "சோதனைப் பக்கத்தில் அமர்வைத் தொடங்கி முதலில் அதன் பணிகளை முடிக்கவும்.", // TODO verify
      notYet: "கருத்துக்காகக் காத்திருக்கும் அமர்வு இல்லை", // TODO verify
      thanksBody: "உங்கள் பதில்கள் உங்கள் குறியீட்டுடன் மட்டும் இந்தச் சாதனத்தில் சேமிக்கப்பட்டன.", // TODO verify
      thanks: "உங்கள் நேரத்துக்கு நன்றி", // TODO verify
      submit: "கருத்தை அனுப்பு", // TODO verify
      noNames: "பெயர்கள் அல்லது தொலைபேசி எண்களை எழுத வேண்டாம்.", // TODO verify
      liked: "உங்களுக்கு எது பிடித்தது?", // TODO verify
      confusing: "எது குழப்பமாக இருந்தது?", // TODO verify
      easeHigh: "மிக எளிது", // TODO verify
      easeLow: "மிகக் கடினம்", // TODO verify
      ease: "மொத்தத்தில், இது எவ்வளவு எளிதாக இருந்தது?", // TODO verify
      hint: "தவறான பதில்கள் இல்லை: நாங்கள் சோதிப்பது பயன்பாட்டை, உங்களை அல்ல.", // TODO verify
      title: "உங்கள் கருத்து", // TODO verify
    },
    panel: {
      expand: "பணியைக் காட்டு", // TODO verify
      collapse: "பணியை மறை", // TODO verify
      toFeedback: "கருத்து தெரிவிக்கவும்", // TODO verify
      allDoneBody: "நன்றி! கடைசிப் படி: சில விரைவான கேள்விகள்.", // TODO verify
      allDone: "அனைத்துப் பணிகளும் முடிந்தன", // TODO verify
      autoDone: "{task} முடிந்தது", // TODO verify
      skip: "பணியைத் தவிர்", // TODO verify
      stuck: "சிக்கிக்கொண்டேன்", // TODO verify
      done: "முடிந்தது", // TODO verify
      start: "பணியைத் தொடங்கு", // TODO verify
      notStarted: "தயார்", // TODO verify
      progress: "சூழல் {n} · பணி {i} / {total}", // TODO verify
      startScenario: "சூழல் {n} ஐத் தொடங்கு", // TODO verify
      scenario: "சூழல் {n}", // TODO verify
      label: "பயன்பாட்டுச் சோதனை {code}", // TODO verify
    },
    tasks: {
      offline_volunteer: {
        E2: {
          hint: "அமைப்புகள் (கியர் ஐகான்) → \"இணைப்பின்மையை உருவகப்படுத்து\" அணைக்கவும்.", // TODO verify
          title: "மீண்டும் இணைப்பில் வந்து ஏற்பு சென்றடைந்ததைச் சரிபார்க்கவும்.", // TODO verify
        },
        E1: {
          hint: "வாய்ப்பு பணிகள் பக்கத்தில் உள்ளது. பயன்பாடு அதைத் தொலைபேசியில் சேமிக்கும்.", // TODO verify
          title: "டேட்டா இல்லாமல் Hashini ஆக, கொத்து வாய்ப்பை ஏற்றுக்கொள்ளுங்கள்.", // TODO verify
        },
      },
      no_volunteer: {
        E3: {
          hint: "விருந்தோம்புநரின் இன்றிரவு பக்கத்தில் \"நீங்கள் சேகரிக்க முடியுமா?\" தேடுங்கள்.", // TODO verify
          title: "St. Anne's Hall ஆக, பன்களை நீங்களே சேகரிக்க ஒப்புக்கொள்ளுங்கள்.", // TODO verify
        },
        E2: {
          hint: "\"இன்னும் தேடுகிறோம்…\" அட்டையில் விருப்பங்கள் உள்ளன.", // TODO verify
          title: "காத்திருக்காமல் இப்போதே கூடுதல் உதவி கேளுங்கள்.", // TODO verify
        },
        E1: {
          hint: "நன்கொடையாளர் முகப்பிலிருந்து 90 பன் பட்டியலைத் திறக்கவும்.", // TODO verify
          title: "Sunrise இன் 90 பன்களுக்கு என்ன நடக்கிறது என்பதைக் கண்டறியுங்கள்.", // TODO verify
        },
      },
      unsafe_listing: {
        E2: {
          hint: "குறிக்கப்பட்ட பன்களைத் திறந்து பாதுகாப்புச் சரிபார்ப்பு கேட்கும் ஒவ்வொன்றையும் உறுதிப்படுத்துங்கள்.", // TODO verify
          title: "கஸ்டர்ட் பன்களை வெளியிடுங்கள்.", // TODO verify
        },
        E1: {
          hint: "நன்கொடையாளர் முகப்பிலிருந்து குறிக்கப்பட்ட பச்சை மீன் பட்டியலைத் திறக்கவும்.", // TODO verify
          title: "பச்சை மீனை ஏன் பகிர முடியாது, அதற்குப் பதிலாக எங்கு அனுப்பலாம் என்பதைக் கண்டறியுங்கள்.", // TODO verify
        },
      },
      normal: {
        T5: {
          hint: "அறிவிப்பை, அல்லது நன்கொடையாளர் மெனுவில் தாக்கம் என்பதை முயற்சிக்கவும்.", // TODO verify
          title: "Sunrise Bakery ஆக, இந்த நன்கொடையின் தாக்க அட்டையைக் கண்டறியுங்கள்.", // TODO verify
        },
        T4: {
          hint: "விருந்தோம்புநரின் இன்றிரவு பக்கத்தில் வருகைச் சரிபார்ப்பைத் தேடுங்கள்.", // TODO verify
          title: "St. Anne's Hall ஆக, வந்த உணவைச் சரிபார்த்து உறுதிப்படுத்துங்கள்.", // TODO verify
        },
        T3: {
          hint: "\"செயலில்\" கீழ் பணியைத் திறக்கவும். ஒவ்வொரு வருகைக்கான டெமோ குறியீடு திரையில் காட்டப்படும்.", // TODO verify
          title: "Sunrise இல் பன்களை எடுத்து St. Anne's Hall க்குக் கொண்டு சேருங்கள்.", // TODO verify
        },
        T2: {
          hint: "வாய்ப்புகள் தன்னார்வலரின் பணிகள் பக்கத்தில் உள்ளன.", // TODO verify
          title: "Hashini ஆக, அந்தப் பன்களைச் சேகரிக்கும் வாய்ப்பை ஏற்றுக்கொள்ளுங்கள்.", // TODO verify
        },
        T1: {
          hint: "நன்கொடையாளர் முகப்பில் \"மீதி உணவைப் பட்டியலிடு\" இலிருந்து தொடங்குங்கள்.", // TODO verify
          title: "Sunrise Bakery ஆக, இன்றிரவு மீதமுள்ள பன்களைப் பட்டியலிடுங்கள்.", // TODO verify
        },
      },
    },
    scenarios: {
      offline_volunteer: {
        description: "Hashini க்கு டேட்டா இல்லை. எப்படியும் கொத்து வாய்ப்பை ஏற்று, அது சென்றடைவதை உறுதிசெய்யுங்கள்.", // TODO verify
        title: "தன்னார்வலர் இணைப்பில் இல்லை", // TODO verify
      },
      no_volunteer: {
        description: "Sunrise இன் 90 பன்களை யாராலும் எடுக்க முடியாது. நேரம் முடியும் முன் தன்சல் மையத்துக்குக் கொண்டு செல்லுங்கள்.", // TODO verify
        title: "தன்னார்வலர் யாரும் ஏற்கவில்லை", // TODO verify
      },
      unsafe_listing: {
        description: "Sunrise இன் இரண்டு பட்டியல்களை பாதுகாப்பு விதிகள் நிறுத்தின. ஏன் என்று கண்டறிந்து சரிசெய்யுங்கள்.", // TODO verify
        title: "பாதுகாப்பற்ற பட்டியல்", // TODO verify
      },
      normal: {
        description: "இன்றிரவு மீதியைப் பட்டியலிட்டு, சேகரிக்க வைத்து, தாக்கத்தைப் பாருங்கள்.", // TODO verify
        title: "சூழல் 1 · இயல்பு", // TODO verify
      },
    },
    devices: {
      laptop: "மடிக்கணினி", // TODO verify
      tablet: "டேப்லெட்", // TODO verify
      phone: "தொலைபேசி", // TODO verify
    },
    roles: {
      public: "பொதுமக்கள்", // TODO verify
      host: "தன்சல் மைய விருந்தோம்புநர்", // TODO verify
      volunteer: "தன்னார்வலர்", // TODO verify
      donor: "நன்கொடையாளர்", // TODO verify
    },
    setup: {
      errors: {
        consent: "பங்கேற்பாளர் ஒப்புக்கொண்டதை உறுதிப்படுத்தவும்.", // TODO verify
        scenario: "சூழல் 2 ஐத் தேர்ந்தெடுக்கவும்.", // TODO verify
        device: "சாதனத்தைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        role: "சோதனையாளரின் பங்கைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        code: "P01 போன்ற குறியீட்டைப் பயன்படுத்துங்கள் (P மற்றும் 3 இலக்கங்கள் வரை).", // TODO verify
      },
      startedHint: "பணி அட்டையில் \"சூழல் 1 ஐத் தொடங்கு\" அழுத்துங்கள்.", // TODO verify
      started: "{code} அமர்வு தொடங்கியது", // TODO verify
      submit: "அமர்வைத் தொடங்கவும்", // TODO verify
      consent: "பங்கேற்பாளர் பங்கேற்க ஒப்புக்கொண்டார். குறியீடு, பங்கு, சாதனம், நேரங்கள் மற்றும் பதில்கள் மட்டுமே சேமிக்கப்படும்.", // TODO verify
      scenario: "சூழல் 2 (விதிவிலக்கு)", // TODO verify
      device: "சாதனம்", // TODO verify
      role: "சோதனையாளரின் பங்கு", // TODO verify
      codeHint: "எ.கா. P01. பெயர் ஒருபோதும் வேண்டாம்.", // TODO verify
      code: "பங்கேற்பாளர் குறியீடு", // TODO verify
      hint: "பங்கேற்பாளருடன் இதை நிரப்பி, பின் சாதனத்தைக் கொடுங்கள்.", // TODO verify
      title: "புதிய அமர்வு", // TODO verify
    },
    end: "அமர்வை முடிக்கவும்", // TODO verify
    active: "{code} அமர்வு நடைபெறுகிறது. பணி அட்டை திரையின் கீழே உள்ளது.", // TODO verify
    description: "நெறிப்படுத்தப்பட்ட அமர்வை நடத்துங்கள் அல்லது வழிகாட்டும் விளக்கத்தை இயக்குங்கள். முடிவுகள் இந்தச் சாதனத்தில் மட்டும் இருக்கும்.", // TODO verify
    title: "பயன்பாட்டுத்திறன் சோதனை", // TODO verify
  },
  network: {
    settings: {
      offlineHint: "இதை அணைக்கும் வரை தன்னார்வலர் செயல்கள் அனுப்புப் பெட்டியில் காத்திருக்கும்.", // TODO verify
      offline: "இணைப்பின்மையை உருவகப்படுத்து", // TODO verify
      poorHint: "செயல்களுக்கு 3 விநாடிகள் ஆகும், பக்கங்கள் மெதுவாக ஏறும்.", // TODO verify
      poor: "மோசமான இணைப்பை உருவகப்படுத்து", // TODO verify
      title: "இணைப்பு", // TODO verify
    },
    smsHint: "டேட்டா இல்லையா? ஏற்க SMS வாய்ப்புக்கு YES என்று பதிலளியுங்கள்.", // TODO verify
    simulatedOffline: "நீங்கள் இணைப்பில் இல்லை (உருவகப்படுத்தப்பட்டது). செயல்கள் சேமிக்கப்பட்டு பின்னர் அனுப்பப்படும்.", // TODO verify
    waiting: {
      other: "{count} புதுப்பிப்புகள் காத்திருக்கின்றன", // TODO verify
      one: "1 புதுப்பிப்பு காத்திருக்கிறது", // TODO verify
    },
    syncFailed: {
      other: "{count} புதுப்பிப்புகளை அனுப்ப முடியவில்லை: தாமதமாகிவிட்டது (வாய்ப்பு அல்லது பாதுகாப்பு நேரம் கடந்துவிட்டது).", // TODO verify
      one: "1 புதுப்பிப்பை அனுப்ப முடியவில்லை: தாமதமாகிவிட்டது (வாய்ப்பு அல்லது பாதுகாப்பு நேரம் கடந்துவிட்டது).", // TODO verify
    },
    synced: {
      other: "{count} புதுப்பிப்புகள் ஒத்திசைக்கப்பட்டன", // TODO verify
      one: "1 புதுப்பிப்பு ஒத்திசைக்கப்பட்டது", // TODO verify
    },
    sending: "அனுப்புகிறது…", // TODO verify
    queued: {
      later: "மீண்டும் இணைப்பு கிடைத்ததும் அனுப்பப்படும்.", // TODO verify
      body: "இந்தத் தொலைபேசியில் சேமிக்கப்பட்டது. மீண்டும் இணைப்பு கிடைத்ததும் அனுப்பப்படும்.", // TODO verify
      title: "இந்தத் தொலைபேசியில் சேமிக்கப்பட்டது", // TODO verify
    },
  },
  exceptions: {
    collect: {
      backDone: "வந்ததாகக் குறிக்கப்பட்டது. வருகைச் சரிபார்ப்பைச் செய்யுங்கள்.", // TODO verify
      back: "இது எங்களிடம் உள்ளது", // TODO verify
      noDone: "பரவாயில்லை. கேட்கப்பட்ட தன்னார்வலர்கள் இன்னும் ஒப்புக்கொள்ளலாம்.", // TODO verify
      yesDone: "நன்றி. நீங்கள் வருவதை {donor} அறிவார்.", // TODO verify
      no: "இன்றிரவு முடியாது", // TODO verify
      yes: "ஆம், நாங்கள் சேகரிப்போம்", // TODO verify
      hint: "உங்கள் குழுவால் எடுத்து வர முடிந்தால், ஆம் என்று சொல்லுங்கள். வழக்கம்போல வந்தவுடன் சரிபார்ப்பீர்கள்.", // TODO verify
      ask: "{donor} இல் {dish} {portions} பங்குகள்: எந்தத் தன்னார்வலரும் நேரத்தில் எடுக்க முடியாது.", // TODO verify
      title: "நீங்கள் சேகரிக்க முடியுமா?", // TODO verify
    },
    zeroPoints: "இந்த மீட்புக்குப் புள்ளிகள் வழங்கப்படாது.", // TODO verify
    rejected: {
      title: "மையத்தில் ஏற்கப்படவில்லை", // TODO verify
    },
    expired: {
      body: "{time} க்கு முன் யாரும் அடைய முடியவில்லை, எனவே இது பூட்டப்பட்டது, மக்களுக்குச் செல்லாது. இது உங்கள் தவறு அல்ல: முயற்சிக்கு நன்றி. இது இன்னும் உரம் அல்லது கால்நடை தீவனத்துக்குச் செல்லலாம்.", // TODO verify
      title: "பாதுகாப்பு நேரம் முடிந்தது", // TODO verify
    },
    widened: {
      left: "பாதுகாப்புக் கடிகாரத்தில் {minutes} நிமிடங்கள் உள்ளன.", // TODO verify
      volunteersOnly: "{count} தன்னார்வலர்களிடம் ஒரே நேரத்தில் கேட்டோம். முதலில் ஒப்புக்கொள்பவர் எடுப்பார்.", // TODO verify
      body: "{point} இடமும் (\"நீங்கள் சேகரிக்க முடியுமா?\") {count} தன்னார்வலர்களிடமும் ஒரே நேரத்தில் கேட்டோம். முதலில் ஒப்புக்கொள்பவர் எடுப்பார்.", // TODO verify
      title: "தேடலை விரிவுபடுத்தினோம்", // TODO verify
    },
    looking: {
      waiting: "சரி. தொடர்ந்து தேடி உங்களுக்குத் தெரிவிப்போம்.", // TODO verify
      keepWaiting: "தொடர்ந்து காத்திருங்கள்", // TODO verify
      askedNow: "அருகிலுள்ள மையத்திடமும் மேலும் தன்னார்வலர்களிடமும் கேட்டோம்.", // TODO verify
      askNow: "இப்போதே மையத்திடமும் மேலும் தன்னார்வலர்களிடமும் கேளுங்கள்", // TODO verify
      auto: "{time} மணிக்கு ({minutes} நிமிடங்களுக்கும் குறைவாக இருக்கும்போது) அருகிலுள்ள தன்சல் மையத்திடமும் 3 தன்னார்வலர்களிடமும் ஒரே நேரத்தில் கேட்போம்.", // TODO verify
      noYes: "இன்னும் யாரும் ஒப்புக்கொள்ளவில்லை. அடுத்த தன்னார்வலர்களிடம் கேட்கிறோம்.", // TODO verify
      noneFit: "இப்போது உங்கள் வழியில் செல்லும் யாராலும் இவ்வளவு எடுத்துச் செல்ல முடியாது.", // TODO verify
      title: "இன்னும் தேடுகிறோம்…", // TODO verify
    },
    failed: "அது வேலை செய்யவில்லை. மீண்டும் முயற்சிக்கவும்.", // TODO verify
    withdrawn: "பட்டியல் திரும்பப் பெறப்பட்டது. யாரிடமும் சேகரிக்கக் கேட்கப்படாது.", // TODO verify
    withdraw: "பட்டியலைத் திரும்பப் பெறவும்", // TODO verify
    check: {
      publish: "உறுதிப்படுத்தி வெளியிடவும்", // TODO verify
      onHold: "சேமிக்கப்பட்டது ஆனால் நிறுத்தப்பட்டுள்ளது: மீட்புப் பக்கத்தில் ஒவ்வொன்றையும் உறுதிப்படுத்துங்கள் அல்லது சரிசெய்யுங்கள்.", // TODO verify
      liveHost: "நீங்கள் உறுதிப்படுத்தியவற்றை விருந்தோம்புநர் வந்தவுடன் சரிபார்ப்பார்.", // TODO verify
      hostIntro: "{donor} இவற்றை உறுதிப்படுத்தினார். முதலில் இவற்றைப் பாருங்கள்:", // TODO verify
      host: "விருந்தோம்புநர் இவற்றுடன் \"⚠ வந்தவுடன் சரிபார்க்கவும்\" எனக் காண்பார்.", // TODO verify
      confirm: {
        allergens: "ஒவ்வாமைப் பொருட்களைச் சரிபார்த்து லேபிளில் குறிப்பிட்டுள்ளேன்", // TODO verify
        large: "பங்குகளின் எண்ணிக்கை சரி, எடுத்துச் செல்லப் பொதி செய்யப்பட்டது என உறுதிப்படுத்துகிறேன்", // TODO verify
        dairyEgg: "இது மூடி குளிர்ச்சியாக வைக்கப்பட்டது, இன்னும் உண்ணத் தகுந்தது என உறுதிப்படுத்துகிறேன்", // TODO verify
      },
      legend: "உறுதிப்படுத்த வேண்டியவை", // TODO verify
      intro: "இவற்றை படிவத்தில் சரிசெய்யுங்கள், அல்லது ஒவ்வொன்றையும் உறுதிப்படுத்த டிக் செய்யுங்கள். எல்லாம் முடியும் வரை யாரிடமும் சேகரிக்கக் கேட்கப்படாது.", // TODO verify
      title: "முதலில் சில விஷயங்களைச் சரிபார்க்கவும்", // TODO verify
    },
    block: {
      notYou: "மற்றவர்களை நினைத்ததற்கு நன்றி. இது உணவுப் பாதுகாப்பு விதி, உங்கள் சமையலறை பற்றிய மதிப்பீடு அல்ல.", // TODO verify
      why: {
        expired: "இதன் 2 மணி நேர பாதுகாப்பு நேரம் கடந்துவிட்டது, எனவே இப்போது உண்ண பாதுகாப்பானது அல்ல.", // TODO verify
        rawAtRoomTemp: "பச்சை மீன், இறைச்சி அல்லது முட்டையை அறை வெப்பநிலையில் பகிர முடியாது: சில மணி நேரத்தில் நோய் உண்டாக்கலாம்.", // TODO verify
      },
      title: "இந்த உணவை மக்களுடன் பகிர முடியாது", // TODO verify
    },
    alternatives: {
      fictional: "முன்மாதிரிக்கான கற்பனைப் பங்காளிகள்.", // TODO verify
      kinds: {
        animalFeed: "கால்நடை தீவனம்", // TODO verify
        compost: "உரம்", // TODO verify
      },
      body: "மக்களுக்கு வழங்க முடியாத உணவை குப்பைக்கு பதிலாக உரம் அல்லது கால்நடை தீவனத்துக்கு அனுப்பலாம். இந்தப் பங்காளிகள் இப்பகுதியில் சேகரிக்கிறார்கள்.", // TODO verify
      title: "இது இன்னும் பயன்படலாம்", // TODO verify
    },
  },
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
    recipient: "பெறுநர்", // TODO verify
    donor: "நன்கொடையாளர்", // TODO verify
    volunteer: "தன்னார்வலர்", // TODO verify
    host: "தன்சல் மைய நடத்துநர்", // TODO verify
    personas: {
      host: "St. Anne's Hall",
      volunteer: "Hashini Perera",
      donorOrg: "Sunrise Bakery, Moratuwa",
      donor: "Ruwan Fernando",
      volunteerOrg: "Katubedda ↔ Dehiwala",
      hostOrg: "தன்சல் மையம், Moratuwa", // TODO verify
      recipient: "SMS மட்டும் · கணக்கு இல்லை", // TODO verify
    },
  },
  workspace: {
    mainNav: "முதன்மை வழிசெலுத்தல்", // TODO verify
    toggleSidebar: "பக்கப்பட்டியைக் காட்டு/மறை", // TODO verify
    switchRole: "பங்கை மாற்று", // TODO verify
    signOut: "வெளியேறு", // TODO verify
    signedOut: "வெளியேறினீர்கள்.", // TODO verify
    viewingAs: "இவராகப் பார்க்கிறீர்கள்", // TODO verify
    backToLanding: "Daily Dansal பற்றி", // TODO verify
    placeholderTitle: "இந்தத் திரை விரைவில் வரும்", // TODO verify
    placeholderBody:
      "தளவமைப்பு, வழிசெலுத்தல் மற்றும் பங்கு மாற்றம் செயல்படுகின்றன. இந்த அம்சம் பிந்தைய கட்டத்தில் உருவாக்கப்படும்.", // TODO verify
    nav: {
      home: "முகப்பு", // TODO verify
      newListing: "புதிய பட்டியல்", // TODO verify
      records: "பதிவுகள்", // TODO verify
      profile: "சுயவிவரம்", // TODO verify
      impact: "தாக்கம்", // TODO verify
      missions: "பணிகள்", // TODO verify
      active: "செயலில்", // TODO verify
      adopted: "ஏற்றவை", // TODO verify
      tonight: "இன்றிரவு", // TODO verify
      broadcast: "அறிவிப்பு", // TODO verify
      history: "வரலாறு", // TODO verify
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
    draft: "வரைவு", // TODO verify
    no_volunteer: "இன்னும் தன்னார்வலர் இல்லை", // TODO verify
    escalated: "மேலே அனுப்பப்பட்டது", // TODO verify
    cancelled: "ரத்துசெய்யப்பட்டது", // TODO verify
    rejected_at_hub: "ஏற்கப்படவில்லை", // TODO verify
  },
  stat: {
    estimate: "மதிப்பீடு", // TODO verify
  },
  settings: {
    languages: {
      ta: "தமிழ்",
      si: "සිංහල",
      en: "English",
    },
    scenario: {
      hints: {
        rejected_at_hub: "St. Anne's ஆல் Sunrise இன் பன்களை ஏற்க முடியவில்லை. நன்கொடையாளர் மற்றும் Hashini க்கான குறிப்புகளையும் உறுதிப் பதிவையும் பாருங்கள்.", // TODO verify
        offline_volunteer: "Hashini இன் தொலைபேசி இணைப்பில் இல்லை. கொத்து வாய்ப்பை ஏற்று, பின் \"இணைப்பின்மையை உருவகப்படுத்து\" அணைக்கவும்.", // TODO verify
        no_volunteer: "யாராலும் எடுத்துச் செல்ல முடியாத 90 பன்கள். விரிவாக்கத்தைக் காண கடிகாரத்தை 20:08 க்குப் பின் நகர்த்துங்கள்.", // TODO verify
        unsafe_listing: "Sunrise இல் தடுக்கப்பட்ட பச்சை மீன் பட்டியலும் சரிபார்ப்புக்குக் காத்திருக்கும் பன்களும் உள்ளன. நன்கொடையாளர் → முகப்பு திறக்கவும்.", // TODO verify
        happy_path: "வெள்ளி 20:00. ஒரு நன்கொடையை பட்டியலிலிருந்து தாக்கம் வரை பின்தொடருங்கள்.", // TODO verify
      },
      names: {
        rejected_at_hub: "2d · மையத்தில் நிராகரிக்கப்பட்டது", // TODO verify
        offline_volunteer: "2c · தன்னார்வலர் இணைப்பில் இல்லை", // TODO verify
        no_volunteer: "2b · தன்னார்வலர் இல்லை", // TODO verify
        unsafe_listing: "2a · பாதுகாப்பற்ற பட்டியல்", // TODO verify
        happy_path: "1 · இயல்பான பாதை", // TODO verify
      },
      loaded: "ஏற்றப்பட்டது: {name}", // TODO verify
      load: "சூழலை ஏற்று", // TODO verify
      label: "சோதனைச் சூழல்", // TODO verify
    },
    demo: {
      title: "டெமோ தரவு", // TODO verify
      hint: "அனைத்து பட்டியல்கள், மீட்புகள், அறிவிப்புகள் மற்றும் டெமோ கடிகாரத்தை வெள்ளி இரவு 8:00 க்கு மீட்டமைக்கிறது.", // TODO verify
      reset: "டெமோவை மீட்டமை", // TODO verify
      confirmTitle: "டெமோவை மீட்டமைக்கவா?", // TODO verify
      confirmBody: "இந்தச் சாதனத்தில் செய்த அனைத்தையும் அழித்து மாதிரி மாலையை மீண்டும் ஏற்றும். உங்கள் மொழி மற்றும் காட்சி அமைப்புகள் மாறாது.", // TODO verify
      confirm: "ஆம், மீட்டமை", // TODO verify
      cancel: "ரத்துசெய்", // TODO verify
      done: "டெமோ வெள்ளி இரவு 8:00 க்கு மீட்டமைக்கப்பட்டது", // TODO verify
    },
    title: "அமைப்புகள்", // TODO verify
    description: "மொழி, எழுத்து, மாறுபாடு, தரவு மற்றும் இயக்கம். இந்தச் சாதனத்தில் சேமிக்கப்படும்.", // TODO verify
    lowData: "குறைந்த தரவு முறை", // TODO verify
    lowDataHint: "படங்கள், வரைபடங்கள் மற்றும் அசைவூட்டங்களை மறைக்கும். மெதுவான அல்லது செலவான இணைப்புகளுக்கு ஏற்றது.", // TODO verify
    reducedMotion: "இயக்கத்தைக் குறை", // TODO verify
    reducedMotionHint: "அசைவூட்டங்களை நிறுத்தும். உங்கள் சாதன அமைப்பிலிருந்து தொடங்கும்.", // TODO verify
    reducedMotionLowData: "குறைந்த தரவு முறை இயங்கும்போது எப்போதும் இயக்கத்தில்.", // TODO verify
    toastOn: "{setting}: இயக்கத்தில்", // TODO verify
    toastOff: "{setting}: நிறுத்தத்தில்", // TODO verify
    toastLanguage: "மொழி: {language}", // TODO verify
    largeText: "பெரிய எழுத்து", // TODO verify
    largeTextHint: "எல்லா எழுத்துகளையும் பெரிதாக்கும் (18px அடிப்படை).", // TODO verify
    highContrast: "உயர் மாறுபாடு", // TODO verify
    highContrastHint: "அடர் எழுத்து மற்றும் வலுவான எல்லைகள்.", // TODO verify
    darkMode: "இருண்ட பயன்முறை", // TODO verify
    darkModeHint: "இருண்ட பின்னணியில் வெளிர் எழுத்து.", // TODO verify
    language: "மொழி", // TODO verify
  },
  notifications: {
    title: "அறிவிப்புகள்", // TODO verify
    emptyTitle: "இன்னும் அறிவிப்புகள் இல்லை", // TODO verify
    emptyBody: "பொருத்தங்கள், சேகரிப்புகள் மற்றும் பாதுகாப்பு எச்சரிக்கைகள் இங்கே தோன்றும்.", // TODO verify
    unread: "படிக்காதவை {count}", // TODO verify
    openWithCount: "அறிவிப்புகள், படிக்காதவை {count}", // TODO verify
    newBadge: "புதியது", // TODO verify
  },
  demoClock: {
    title: "டெமோ கடிகாரம்", // TODO verify
    open: "டெமோ கடிகாரத்தைத் திற", // TODO verify
    collapse: "டெமோ கடிகாரக் கட்டுப்பாடுகளை மறை", // TODO verify
    pill: "டெமோ {time}", // TODO verify
    running: "உண்மையான வேகத்தில் இயங்குகிறது", // TODO verify
    paused: "இடைநிறுத்தப்பட்டது", // TODO verify
    play: "இயக்கு", // TODO verify
    pause: "இடைநிறுத்து", // TODO verify
    plus15: "+15 நிமி", // TODO verify
    plus1h: "+1 மணி", // TODO verify
    reset: "இரவு 8:00 க்குத் திரும்பு", // TODO verify
    hint: "முழு டெமோவின் நேரத்தையும் நகர்த்துகிறது. பாதுகாப்புக் கடிகாரங்கள் அதைப் பின்பற்றும்.", // TODO verify
    jumped: "டெமோ நேரம் இப்போது {time}", // TODO verify
  },
  rescue: {
    listing: {
      defaultTitle: "மிகை உணவு", // TODO verify
    },
    notify: {
      volunteerWithdrew: {
        body: "{volunteer} {dish} க்கு நேரத்தில் வர முடியாது. இப்போது மற்ற தன்னார்வலர்களிடம் கேட்கிறோம்.", // TODO verify
        title: "வேறு தன்னார்வலரைத் தேடுகிறோம்", // TODO verify
      },
      rejectedDonor: {
        temperature: "{dish} {point} இல் பாதுகாப்பான வெப்பநிலையில் இல்லாததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        other: "{dish} குறித்து {point} க்கு பாதுகாப்புக் கவலை இருந்ததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். எங்கள் குழு அன்புடன் உங்களைத் தொடர்புகொள்ளும். இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        not_as_listed: "{dish} {point} இல் பட்டியலுடன் பொருந்தாததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். எங்கள் குழு அன்புடன் உங்களைத் தொடர்புகொள்ளும். இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        packaging: "{dish} சேதமடைந்த பொதியுடன் {point} வந்ததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். அடுத்த முறை மூடிய கொள்கலன்கள் உதவும். இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        time: "{dish} {point} வந்தடைந்தபோது பாதுகாப்பான நேரம் கடந்துவிட்டதால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி: இப்போது இதை மக்களுக்குக் கொடுக்க வேண்டாம். அதற்குப் பதிலாக உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
      },
      flaggedCheck: {
        body: "யாரிடமும் எடுத்துச் செல்லக் கேட்கும் முன் {dish} உங்கள் சரிபார்ப்புக்காகக் காத்திருக்கிறது.", // TODO verify
        title: "சில விஷயங்களை உறுதிசெய்யவும்", // TODO verify
      },
      expiredDonor: {
        body: "பாதுகாப்பான நேரத்திற்கு ({time}) முன் யாரும் {dish} ஐ அடைய முடியவில்லை, எனவே அது பூட்டப்பட்டது, மக்களுக்குச் செல்லாது. அது இன்னும் உரம் அல்லது கால்நடைத் தீவனத்திற்குச் செல்லலாம்.", // TODO verify
        title: "இன்றிரவு முயற்சித்ததற்கு நன்றி", // TODO verify
      },
      hostCollecting: {
        body: "{point} குழு சுமார் {eta} மணிக்கு {dish} ஐ எடுத்துச் செல்லும்.", // TODO verify
        title: "{point} எடுத்துச் செல்கிறது", // TODO verify
      },
      collectRequest: {
        body: "{donor} இடமிருந்து {dish} {portions} பங்குகளுக்கு தன்னார்வலர் இல்லை. {safeUntil} வரை பாதுகாப்பானது.", // TODO verify
        title: "நீங்கள் எடுத்துச் செல்ல முடியுமா?", // TODO verify
      },
      widened: {
        hostOnly: "{dish} க்கு 45 நிமிடங்களுக்கும் குறைவு. பொருத்தமான தன்னார்வலர் இல்லாததால் {point} எடுத்துச் செல்ல முடியுமா எனக் கேட்டோம்.", // TODO verify
        body: "{dish} க்கு 45 நிமிடங்களுக்கும் குறைவாக உள்ளதால் {point} மற்றும் {count} தன்னார்வலர்களிடம் ஒரே நேரத்தில் கேட்டோம்.", // TODO verify
        title: "தேடலை விரிவாக்குகிறோம்", // TODO verify
      },
      offer: {
        title: "புதிய மீட்பு வாய்ப்பு", // TODO verify
        body: "{donor} இலிருந்து {dish} {portions} பங்குகள், {point} க்கு. சுமார் {time} க்கு சேகரிப்பு.", // TODO verify
      },
      noVolunteer: {
        title: "இன்னும் தன்னார்வலர் கிடைக்கவில்லை", // TODO verify
        body: "இப்போது {dish} ஐ எடுக்க அருகில் யாரும் இல்லை. நீங்கள் அதை மேலே அனுப்பலாம்.", // TODO verify
      },
      escalated: {
        title: "அவசரம்: உணவுக்கு தன்னார்வலர் தேவை", // TODO verify
        body: "{donor} இலிருந்து {dish} {portions} பங்குகள், {safeUntil} வரை பாதுகாப்பானது. வழியில் செல்லும் எவரும் எடுக்கலாம்.", // TODO verify
      },
      matched: {
        title: "பொருத்தப்பட்டது", // TODO verify
        body: "{volunteer} சுமார் {eta} க்கு {dish} ஐ சேகரித்து {point} க்கு கொண்டு செல்வார்.", // TODO verify
      },
      incoming: {
        title: "உணவு வருகிறது", // TODO verify
        body: "{volunteer} உடன் {dish} {portions} பங்குகள், சுமார் {eta} க்கு வரும்.", // TODO verify
      },
      checkedIn: {
        title: "தன்னார்வலர் வந்துவிட்டார்", // TODO verify
        body: "{dish}க்காக {volunteer} உங்கள் வாசலில் இருக்கிறார். ஒப்படைப்பைத் திறக்கவும்.", // TODO verify
      },
      pickedUp: {
        title: "சேகரிக்கப்பட்டது", // TODO verify
        body: "{volunteer} {time} க்கு {dish} ஐ சேகரித்தார்.", // TODO verify
      },
      delivered: {
        title: "வந்தது: சரிபார்க்கவும்", // TODO verify
        body: "{volunteer} {time} க்கு {dish} ஐ ஒப்படைத்தார். இன்றிரவு பகுதியில் சரிபார்த்து உறுதிசெய்யவும்.", // TODO verify
      },
      confirmed: {
        title: "{meals} உணவுகள் வழங்கப்பட்டன", // TODO verify
        body: "{dish} பாதுகாப்பானது என {point} உறுதிசெய்தது. நீங்கள் {points} புள்ளிகள் பெற்றீர்கள்.", // TODO verify
      },
      pointsEarned: {
        title: "+{points} புள்ளிகள்", // TODO verify
        body: "{dish} பாதுகாப்பானது என {point} உறுதிசெய்தது: {meals} உணவுகள் வழங்கப்பட்டன.", // TODO verify
      },
      rejected: {
        not_as_listed: "{dish} பட்டியலுடன் பொருந்தவில்லை. இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        title: "{point} இல் ஏற்கப்படவில்லை", // TODO verify
        temperature: "{dish} பாதுகாப்பான வெப்பநிலையில் இல்லை. இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        packaging: "{dish} சேதமடைந்த அல்லது திறந்த பொதியுடன் வந்தது. இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        time: "{dish} பாதுகாப்பாக வழங்க மிகத் தாமதமாக வந்தது. இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
        other: "{dish} பற்றி விருந்தோம்புநருக்குப் பாதுகாப்புக் கவலை இருந்தது. இந்த மீட்புக்குப் புள்ளிகள் இல்லை.", // TODO verify
      },
      expired: {
        title: "பாதுகாப்புக் கடிகாரம் முடிந்தது", // TODO verify
        body: "{dish} அதன் பாதுகாப்பான நேரத்தை ({time}) கடந்ததால் பூட்டப்பட்டது.", // TODO verify
      },
      flagged: {
        title: "பட்டியலுக்குத் திருத்தம் தேவை", // TODO verify
        body: "{dish} ஐ இன்னும் பட்டியலிட முடியாது. காரணத்தைப் பார்க்க அதைத் திறக்கவும்.", // TODO verify
      },
    },
    reject: {
      not_as_listed: "பட்டியலின்படி இல்லை", // TODO verify
      temperature: "போதுமான சூடு அல்லது குளிர் இல்லை", // TODO verify
      packaging: "பொதி சேதமடைந்தது அல்லது திறந்துள்ளது", // TODO verify
      time: "தாமதமாக வந்தது", // TODO verify
      other: "வேறு பாதுகாப்புக் கவலை", // TODO verify
    },
    sms: {
      mealsReady: "Daily Dansal: {point} இல் இப்போது {meals} உணவுகள் தயார். {until} வரை அனைவருக்கும் திறந்திருக்கும்.", // TODO verify
      openTonight: "Daily Dansal: {point} இன்றிரவு {until} வரை திறந்திருக்கும். எவருக்கும் இலவச உணவு.", // TODO verify
      broadcast: "Daily Dansal: {from}-{until} {point}, {address} இல் இலவச உணவு. {food}. அனைவரும் வரவேற்கப்படுகிறார்கள். BATH <எண்>, SI அல்லது TA என பதிலளிக்கவும்.", // TODO verify
    },
    phone: {
      reply: {
        welcome: "Daily Dansal: இலவச உணவு தயாரானதும் {point} இலிருந்து SMS வரும். அனைவரும் வரவேற்கப்படுகிறார்கள். HELP = உதவி, STOP = நிறுத்து.", // TODO verify
        bath: "நன்றி. {point} உங்களை எதிர்பார்க்கிறது ({plates} தட்டுகள்). {from}-{until} அனைவருக்கும் இலவசம். கேள்விகள் இல்லை.", // TODO verify
        bathInvalid: "BATH மற்றும் 1 முதல் {max} வரை ஒரு எண்ணை அனுப்பவும், எ.கா. BATH 2.", // TODO verify
        language: "இனி தமிழில் செய்திகள் வரும். ஆங்கிலத்துக்கு EN, சிங்களத்துக்கு SI.", // TODO verify
        stop: "{point} இலிருந்து இனி SMS வராது. மீண்டும் சேர START அனுப்பவும். உணவு அனைவருக்கும் இலவசம்.", // TODO verify
        start: "மீண்டும் வருக. இலவச உணவு இருக்கும்போது {point} இலிருந்து SMS வரும். HELP = உதவி.", // TODO verify
        help: "Daily Dansal: BATH <எண்> = இன்றிரவு தட்டுகள். SI = சிங்களம். TA = தமிழ். EN = English. STOP = SMS நிறுத்து. START = மீண்டும் சேர்.", // TODO verify
        unknown: "மன்னிக்கவும், புரியவில்லை. முக்கியச் சொற்களுக்கு HELP அனுப்பவும்.", // TODO verify
        unsubscribed: "நீங்கள் சந்தாதாரர் இல்லை. மீண்டும் SMS பெற START அனுப்பவும்.", // TODO verify
      },
    },
  },
  donor: {
    dashboard: {
      cta: {
        title: "என்னிடம் மிகை உணவு உள்ளது", // TODO verify
        body: "இன்றிரவு மீதமான உணவை ஒரு நிமிடத்திற்குள் பட்டியலிடுங்கள். ஏற்கனவே உங்கள் பக்கம் வரும் தன்னார்வலர் அதைச் சேகரிப்பார்.", // TODO verify
        button: "மிகை உணவைப் பட்டியலிடு", // TODO verify
      },
      forecast: {
        title: "இன்றிரவு முன்கணிப்பு", // TODO verify
        range: "இன்றிரவு {low}–{high} பங்குகள் இருக்கலாம்", // TODO verify
        none: "இன்றிரவை முன்கணிக்கப் போதுமான வரலாறு இன்னும் இல்லை.", // TODO verify
        how: "இது எப்படிக் கணக்கிடப்படுகிறது?", // TODO verify
        howTitle: "முன்கணிப்பு எப்படிச் செயல்படுகிறது", // TODO verify
        poya: "இன்று போயா நாள், எனவே முன்கணிப்பு ×1.3.", // TODO verify
        rainy: "இன்றிரவு மழை எதிர்பார்க்கப்படுகிறது, எனவே முன்கணிப்பு ×0.8.", // TODO verify
        disclaimer: "கடந்த மாலைகளின் எளிய சராசரி, வாக்குறுதி அல்ல. உண்மையில் உள்ளதை மட்டும் பட்டியலிடுங்கள்.", // TODO verify
      },
      hold: {
        button: "இன்றிரவுக்கு ஒரு தன்னார்வலரை ஒதுக்கு", // TODO verify
        hint: "உங்கள் வழியிலுள்ள தன்னார்வலரிடம் சுமார் {portions} பங்குகளுக்காக {time} அளவில் நேரம் ஒதுக்கக் கேட்கிறது.", // TODO verify
        held: "இன்றிரவுக்குத் தன்னார்வலர் ஒதுக்கப்பட்டார்", // TODO verify
        heldHint: "உங்கள் வழியிலுள்ள ஒருவர் சுமார் {portions} பங்குகளுக்காக {time} அளவில் நேரம் ஒதுக்குவார்.", // TODO verify
        toast: "இன்றிரவு சுமார் {time} க்குத் தன்னார்வலர் ஒதுக்கப்பட்டார்", // TODO verify
        already: "இன்றிரவுக்கு ஏற்கனவே ஒரு தன்னார்வலர் ஒதுக்கப்பட்டுள்ளார்.", // TODO verify
      },
      active: {
        title: "செயலில் உள்ள மீட்புகள்", // TODO verify
        empty: "செயலில் உள்ள மீட்புகள் இல்லை", // TODO verify
        emptyBody: "மிகை உணவைப் பட்டியலிட்டதும், அது வழங்கப்படும் வரை இங்கே பின்தொடரலாம்.", // TODO verify
        status: "நிலை", // TODO verify
        items: "உணவுகள்", // TODO verify
        portions: "பங்குகள்", // TODO verify
        safeUntil: "பாதுகாப்பானது வரை", // TODO verify
        details: "விவரங்கள்", // TODO verify
        view: "பார்", // TODO verify
        viewLabel: "மீட்பைப் பார்: {items}", // TODO verify
        portionsCount: "{count} பங்குகள்", // TODO verify
        minutesLeft: "{minutes} நிமி மீதம்", // TODO verify
        expired: "காலாவதியானது", // TODO verify
      },
      stats: {
        title: "உங்கள் தாக்கம்", // TODO verify
        active: "இப்போது செயலில்", // TODO verify
        meals: "வழங்கப்பட்ட உணவுகள்", // TODO verify
        points: "நம்பகத்தன்மைப் புள்ளிகள்", // TODO verify
        rescues: "முடிந்த மீட்புகள்", // TODO verify
      },
    },
    new: {
      title: "மிகை உணவைப் பட்டியலிடு", // TODO verify
      description: "மூன்று விரைவான படிகள். பட்டியலிடு என்பதை அழுத்தும் வரை எதுவும் வெளியாகாது.", // TODO verify
      steps: {
        capture: "பதிவு", // TODO verify
        draft: "வரைவைச் சரிபார்", // TODO verify
        safety: "பாதுகாப்பு", // TODO verify
        label: "பட்டியலிடும் படிகள்", // TODO verify
        stepOf: "படி {current} / {total}", // TODO verify
        done: "முடிந்தது", // TODO verify
        current: "தற்போதைய படி", // TODO verify
      },
      back: "பின்", // TODO verify
      next: "அடுத்து", // TODO verify
      submit: "பட்டியலிடு", // TODO verify
      submitting: "பட்டியலிடுகிறது…", // TODO verify
      capture: {
        title: "என்ன மீதம் உள்ளது?", // TODO verify
        hint: "ஒரு புகைப்படம், குரல் குறிப்பு அல்லது சில சொற்களைச் சேர்க்கவும். ஒன்று போதும்.", // TODO verify
        photo: "புகைப்படம் எடு", // TODO verify
        photoRetake: "மீண்டும் புகைப்படம் எடு", // TODO verify
        photoRemove: "புகைப்படத்தை நீக்கு", // TODO verify
        photoAlt: "மிகை உணவின் உங்கள் புகைப்படம்", // TODO verify
        photoLocal: "இந்தச் சாதனத்திலேயே இருக்கும். எதுவும் பதிவேற்றப்படாது.", // TODO verify
        photoLowData: "குறைந்த தரவு முறையில் புகைப்படங்கள் முடக்கப்பட்டுள்ளன. குரல் குறிப்பைப் பதிவுசெய்யவும் அல்லது தட்டச்சு செய்யவும்.", // TODO verify
        voice: "குரல் குறிப்பைப் பதிவுசெய்", // TODO verify
        voiceRecording: "பதிவுசெய்கிறது… {time}", // TODO verify
        voiceStop: "நிறுத்து", // TODO verify
        voiceDone: "குரல் குறிப்பு {time}", // TODO verify
        voiceRemove: "குரல் குறிப்பை நீக்கு", // TODO verify
        voiceSimulated: "உருவகப்படுத்தல்: ஒலி எதுவும் பதிவாகாது.", // TODO verify
        orText: "அல்லது", // TODO verify
        description: "விவரிக்கவும்", // TODO verify
        descriptionPlaceholder: "எ.கா. 18 பன்களும் 6 சோற்றுப் பொதிகளும்", // TODO verify
      },
      draft: {
        title: "வரைவைச் சரிபார்", // TODO verify
        analysing: "உங்கள் பட்டியலைப் பகுப்பாய்வு செய்கிறது…", // TODO verify
        checkTitle: "இதை AI வரைந்தது — தயவுசெய்து சரிபார்க்கவும்", // TODO verify
        checkBody: "இது விதிகளின் அடிப்படையிலான ஊகம். தவறானவற்றைத் திருத்துங்கள்.", // TODO verify
        why: "ஏன் இவை?", // TODO verify
        items: "உணவு வகைகள்", // TODO verify
        removeItem: "{item} ஐ நீக்கு", // TODO verify
        addItem: "ஒரு உணவைச் சேர்", // TODO verify
        addItemPlaceholder: "எ.கா. மீன் பன்", // TODO verify
        add: "சேர்", // TODO verify
        portions: "பங்குகள்", // TODO verify
        portionsHint: "1 முதல் 200 வரையிலான முழு எண்.", // TODO verify
        diet: "உணவு முறை", // TODO verify
        allergens: "சாத்தியமான ஒவ்வாமைகள்", // TODO verify
        allergensHint: "உணவில் இருக்கக்கூடிய ஒவ்வொரு ஒவ்வாமையையும் குறியிடுங்கள்.", // TODO verify
        confirm: "ஒவ்வாமைகள் சரியானவை என உறுதிசெய்கிறேன்", // TODO verify
        redraft: "மீண்டும் வரை", // TODO verify
      },
      safety: {
        title: "உணவுப் பாதுகாப்பு", // TODO verify
        cooked: "சமைத்த அல்லது அடுப்பிலிருந்து எடுத்த நேரம்", // TODO verify
        cookedHint: "இப்போதைய டெமோ நேரம்: {time}", // TODO verify
        storage: "எப்படி வைக்கப்பட்டுள்ளது?", // TODO verify
        notes: "சேகரிப்புக் குறிப்புகள் (விருப்பம்)", // TODO verify
        notesPlaceholder: "எ.கா. பின்கதவில் ருவனைக் கேளுங்கள்", // TODO verify
        preview: "பாதுகாப்புக் கடிகார முன்னோட்டம்", // TODO verify
        safeUntil: "{time} வரை பாதுகாப்பானது", // TODO verify
        minutesLeft: "{minutes} நிமி மீதம்", // TODO verify
        expired: "ஏற்கனவே பாதுகாப்பான நேரம் கடந்துவிட்டது", // TODO verify
      },
      errors: {
        capture: "ஒரு புகைப்படம், குரல் குறிப்பு அல்லது சிறு விவரத்தைச் சேர்க்கவும்.", // TODO verify
        descriptionLong: "விவரத்தை 300 எழுத்துகளுக்குள் வையுங்கள்.", // TODO verify
        items: "குறைந்தது ஒரு உணவைச் சேர்க்கவும்.", // TODO verify
        itemLong: "உணவுப் பெயர்களை 40 எழுத்துகளுக்குள் வையுங்கள்.", // TODO verify
        portions: "பங்குகள் 1 முதல் 200 வரையிலான முழு எண்ணாக இருக்க வேண்டும்.", // TODO verify
        allergensConfirm: "ஒவ்வாமைகள் சரியானவை என உறுதிசெய்யவும்.", // TODO verify
        cookedTime: "சமைத்த அல்லது அடுப்பிலிருந்து எடுத்த நேரத்தை உள்ளிடவும்.", // TODO verify
        cookedFuture: "அந்த நேரம் எதிர்காலத்தில் உள்ளது. உண்மையில் சமைத்த நேரத்தைப் பயன்படுத்துங்கள்.", // TODO verify
        cookedExpired: "அந்த உணவின் பாதுகாப்பான நேரம் ஏற்கனவே கடந்துவிட்டதால் பட்டியலிட முடியாது.", // TODO verify
        notesLong: "சேகரிப்புக் குறிப்புகளை 200 எழுத்துகளுக்குள் வையுங்கள்.", // TODO verify
        summary: "குறியிடப்பட்ட புலங்களைத் திருத்துங்கள் ({count}).", // TODO verify
      },
      screen: {
        title: "இந்தப் பட்டியலை இன்னும் வெளியிட முடியாது", // TODO verify
        check: "பட்டியலிடும் முன் ஒரு விருந்தோம்புநர் இதைச் சரிபார்க்க வேண்டும்:", // TODO verify
        block: "ஒரு உணவுப் பாதுகாப்பு விதி இந்தப் பட்டியலை நிறுத்தியது:", // TODO verify
      },
      live: "பட்டியல் வெளியானது. மீட்பவரைத் தேடுகிறது…", // TODO verify
    },
    rescue: {
      notFound: "மீட்பு கிடைக்கவில்லை", // TODO verify
      notFoundBody: "டெமோ மீட்டமைப்பால் அது அழிக்கப்பட்டிருக்கலாம்.", // TODO verify
      back: "முகப்புக்குத் திரும்பு", // TODO verify
      loading: "மீட்பை ஏற்றுகிறது…", // TODO verify
      listedAt: "{time} க்குப் பட்டியலிடப்பட்டது · {portions} பங்குகள்", // TODO verify
      headline: {
        draft: "வரைவு, இன்னும் பட்டியலிடப்படவில்லை.", // TODO verify
        listed: "மீட்பவரைத் தேடுகிறது…", // TODO verify
        offered: "{volunteer} க்கு வழங்கப்பட்டது. பதிலுக்காகக் காத்திருக்கிறது.", // TODO verify
        matched: "{volunteer} சுமார் {eta} க்கு அதைச் சேகரிப்பார்.", // TODO verify
        picked_up: "{volunteer} {time} க்கு அதைச் சேகரித்தார்.", // TODO verify
        delivered: "{point} க்கு ஒப்படைக்கப்பட்டது. விருந்தோம்புநர் சரிபார்க்கிறார்.", // TODO verify
        confirmed: "{point} {meals} உணவுகளை வழங்கியது. நன்றி!", // TODO verify
        flagged: "ஒரு பாதுகாப்பு விதி இந்தப் பட்டியலைக் குறியிட்டது.", // TODO verify
        no_volunteer: "இன்னும் தன்னார்வலர் கிடைக்கவில்லை.", // TODO verify
        escalated: "மேலே அனுப்பப்பட்டது: அருகிலுள்ள எந்தத் தன்னார்வலரும் எடுக்கலாம்.", // TODO verify
        expired: "பாதுகாப்புக் கடிகாரம் முடிந்ததால் சேகரிக்க முடியாது.", // TODO verify
        rejected_at_hub: "{point} அதை ஏற்க முடியவில்லை.", // TODO verify
        cancelled: "ரத்துசெய்யப்பட்டது.", // TODO verify
      },
      details: "நீங்கள் பட்டியலிட்டது", // TODO verify
      none: "இல்லை", // TODO verify
      match: {
        title: "ஏன் இந்தப் பொருத்தம்?", // TODO verify
        score: "பொருத்த மதிப்பெண் {score}/100", // TODO verify
        volunteer: "தன்னார்வலர்", // TODO verify
        point: "தன்சல் இடம்", // TODO verify
        waiting: "பட்டியல் வெளியானதும் பொருத்தம் தொடங்கும்.", // TODO verify
        factors: "மதிப்பெண் விவரம்", // TODO verify
        panel: "பொருத்த விவரங்கள்", // TODO verify
      },
      timeline: {
        title: "முன்னேற்றம்", // TODO verify
        pending: "இன்னும் இல்லை", // TODO verify
        checkin: "{volunteer} {time}க்கு வந்தார்", // TODO verify
        handover: "நீங்கள் {time}க்கு ஒப்படைப்பை உறுதிப்படுத்தினீர்கள்", // TODO verify
        scanned: "{volunteer} உங்கள் ஒப்படைப்புக் குறியீட்டை ஸ்கேன் செய்தார்", // TODO verify
        state: {
          done: "முடிந்தது", // TODO verify
          current: "இப்போது", // TODO verify
          upcoming: "இன்னும் இல்லை", // TODO verify
          stopped: "இங்கே நின்றது", // TODO verify
        },
      },
      volunteer: {
        title: "உங்கள் தன்னார்வலர்", // TODO verify
        offeredTitle: "வழங்கப்பட்டது", // TODO verify
        eta: "சுமார் {time}க்கு வருவார்", // TODO verify
        collected: "{time}க்கு சேகரிக்கப்பட்டது", // TODO verify
        offered: "ஏற்றுக்கொண்டால் சுமார் {time}க்கு சேகரிக்கலாம்", // TODO verify
      },
      point: {
        title: "சேருமிடம்", // TODO verify
        arrives: "சுமார் {time}க்கு வந்தடையும்", // TODO verify
        delivered: "{time}க்கு ஒப்படைக்கப்பட்டது", // TODO verify
        openToAll: "அனைவருக்கும் திறந்தது. கேள்வியின்றி யார் வேண்டுமானாலும் இங்கே உணவு பெறலாம்.", // TODO verify
      },
      chat: {
        open: "{name}க்கு செய்தி", // TODO verify
        title: "{name}க்கு செய்தி", // TODO verify
        description: "உருவகப்படுத்திய அரட்டை: எதுவும் அனுப்பப்படாது.", // TODO verify
        log: "செய்திகள்", // TODO verify
        empty: "இன்னும் செய்திகள் இல்லை. விரைவுப் பதிலைத் தேர்வுசெய்க.", // TODO verify
        quick: "விரைவுப் பதில்கள்", // TODO verify
        you: "நீங்கள்", // TODO verify
        sent: "செய்தி அனுப்பப்பட்டது (உருவகம்)", // TODO verify
        replies: {
          ready: "உணவு பொதி செய்யப்பட்டு தயார்.", // TODO verify
          backDoor: "தயவுசெய்து பின் வாசலுக்கு வாருங்கள்.", // TODO verify
          late: "தயவுசெய்து இன்னும் 5 நிமிடம் தாருங்கள்.", // TODO verify
        },
        answers: {
          ready: "நல்லது, விரைவில் சந்திப்போம்!", // TODO verify
          backDoor: "சரி, பின் வாசலுக்கு வருகிறேன்.", // TODO verify
          late: "பரவாயில்லை, காத்திருக்கிறேன்.", // TODO verify
        },
      },
      handover: {
        bannerTitle: "{name} வந்துவிட்டார்", // TODO verify
        bannerBody: "உணவைச் சரிபார்த்து ஒப்படையுங்கள்.", // TODO verify
        open: "ஒப்படைப்பைத் தொடங்கு", // TODO verify
        showCode: "குறியீட்டைக் காட்டு", // TODO verify
        close: "மூடு", // TODO verify
        title: "{name}இடம் ஒப்படை", // TODO verify
        description: "ஒவ்வொன்றையும் குறித்து உறுதிப்படுத்துங்கள். {name}உம் குறியீட்டை ஸ்கேன் செய்து உறுதிப்படுத்துவார்.", // TODO verify
        checklist: "ஒப்படைப்புச் சரிபார்ப்புப் பட்டியல்", // TODO verify
        items: {
          sealed: "முத்திரையிட்டு மூடப்பட்டது", // TODO verify
          withinSafeTime: "இன்னும் பாதுகாப்பான நேரத்திற்குள்", // TODO verify
          allergenLabel: "ஒவ்வாமை லேபிள் இணைக்கப்பட்டது", // TODO verify
          photo: "சேகரிப்பின்போது புகைப்படம் (விருப்பம்)", // TODO verify
        },
        withinHint: "பாதுகாப்புக் கடிகாரம் சரிபார்த்தது: {minutes} நிமிடம் மீதம்.", // TODO verify
        expiredHint: "பாதுகாப்புக் கடிகாரம் கடந்துவிட்டது. இதை ஒப்படைக்க வேண்டாம்.", // TODO verify
        requiredHint: "உறுதிப்படுத்த தேவையானவற்றைக் குறிக்கவும்.", // TODO verify
        readyHint: "எல்லாம் தயார். ஒப்படைக்க உறுதிப்படுத்துங்கள்.", // TODO verify
        qr: "உறுதிப்படுத்த {name} இந்தக் குறியீட்டை ஸ்கேன் செய்வார்", // TODO verify
        qrAlt: "இந்த மீட்புக்கான ஒப்படைப்பு QR குறியீடு", // TODO verify
        confirm: "ஒப்படைப்பை உறுதிப்படுத்து", // TODO verify
        done: "ஒப்படைப்பு உறுதியானது. {name} குறியீட்டை ஸ்கேன் செய்வார்.", // TODO verify
        failed: "ஒப்படைப்பை உறுதிப்படுத்த முடியவில்லை. பட்டியலையும் பாதுகாப்புக் கடிகாரத்தையும் சரிபார்க்கவும்.", // TODO verify
        waiting: "{name} குறியீட்டை ஸ்கேன் செய்யக் காத்திருக்கிறது", // TODO verify
        waitingBody: "நீங்கள் உறுதிப்படுத்தினீர்கள். தன்னார்வலரும் உறுதிப்படுத்த குறியீட்டைக் காட்டுங்கள்.", // TODO verify
      },
    },
    records: {
      title: "உறுதிப் பதிவு", // TODO verify
      description: "ஒவ்வொரு ஒப்படைப்பும் சரிபார்க்கப்பட்டு நேரமிடப்பட்டது.", // TODO verify
      note: "அக்கறையின் பதிவு, சட்டப்பூர்வ உத்தரவாதம் அல்ல.", // TODO verify
      emptyTitle: "இன்னும் பதிவுகள் இல்லை", // TODO verify
      emptyBody: "நீங்கள் இடும் ஒவ்வொரு பட்டியலும் அதன் ஒப்படைப்புச் சரிபார்ப்புகளுடன் இங்கே தோன்றும்.", // TODO verify
      columns: {
        time: "பட்டியலிட்டது", // TODO verify
        items: "உணவு", // TODO verify
        portions: "பங்குகள்", // TODO verify
        storage: "சேமிப்பு", // TODO verify
        safeUntil: "பாதுகாப்பான நேரம்", // TODO verify
        donor: "உங்கள் உறுதிப்படுத்தல்", // TODO verify
        volunteer: "தன்னார்வலர் உறுதிப்படுத்தல்", // TODO verify
        host: "விருந்தோம்பல் சரிபார்ப்பு", // TODO verify
        open: "பதிவைத் திற", // TODO verify
      },
      cardMeta: "{time} · {portions} பங்குகள் · {storage} · {safeUntil} வரை பாதுகாப்பானது", // TODO verify
      confirmedAt: "{time}க்கு உறுதிப்படுத்தப்பட்டது", // TODO verify
      notYet: "இன்னும் இல்லை", // TODO verify
      host: {
        confirmed: "பாதுகாப்பானது · {meals} உணவுகள் வழங்கப்பட்டன", // TODO verify
        rejected: "ஏற்கப்படவில்லை: {reason}", // TODO verify
        waiting: "விருந்தோம்பல் சரிபார்ப்புக்குக் காத்திருக்கிறது", // TODO verify
      },
      view: "பார்", // TODO verify
      viewOne: "{item}க்கான பதிவைப் பார்", // TODO verify
      back: "அனைத்துப் பதிவுகளும்", // TODO verify
      print: "அச்சிடு / PDF ஆகச் சேமி", // TODO verify
      detailMeta: "{donor} · {date} · {time}க்கு பட்டியலிடப்பட்டது", // TODO verify
      food: "உணவு", // TODO verify
      cookedAt: "சமைத்த அல்லது அடுப்பிலிருந்து எடுத்த நேரம்", // TODO verify
      confirmations: "உறுதிப்படுத்தல்கள்", // TODO verify
      volunteerNamed: "தன்னார்வலர் ({name})", // TODO verify
      hostNamed: "விருந்தோம்பல் ({point})", // TODO verify
      noChecklist: "இன்னும் ஒப்படைப்பு இல்லை.", // TODO verify
      yes: "ஆம்", // TODO verify
      no: "இல்லை", // TODO verify
      trail: "ஒப்படைப்புத் தடம்", // TODO verify
      kind: {
        point_checkin: "தன்னார்வலர் மையத்தில் வருகையைப் பதிவுசெய்தார்", // TODO verify
        checkin: "தன்னார்வலர் வந்தார்", // TODO verify
        donor_handover: "நன்கொடையாளர் ஒப்படைப்பை உறுதிப்படுத்தினார்", // TODO verify
        pickup: "தன்னார்வலர் சேகரிப்பை உறுதிப்படுத்தினார்", // TODO verify
        delivery: "மையத்தில் ஒப்படைக்கப்பட்டது", // TODO verify
        host_confirm: "விருந்தோம்பல் பாதுகாப்பை உறுதிப்படுத்தியது", // TODO verify
        host_reject: "விருந்தோம்பல் ஏற்கவில்லை", // TODO verify
      },
      printFooter: "Daily Dansal முன்மாதிரி · செயற்கைத் தரவு · உறுதிப் பதிவிலிருந்து அச்சிடப்பட்டது.", // TODO verify
    },
  },
  safetyClock: {
    min: "நிமி.", // TODO verify
    announce: {
      left: "{minutes} நிமிடம் மீதம். {time} வரை பாதுகாப்பானது.", // TODO verify
      expired: "பாதுகாப்புக் கடிகாரம் காலாவதியானது. இந்த உணவை இனி ஒப்படைக்க முடியாது.", // TODO verify
    },
    title: "பாதுகாப்பு கடிகாரம்", // TODO verify
    safeUntil: "{time} வரை பாதுகாப்பானது", // TODO verify
    minutesLeft: "{minutes} நிமிடங்கள் மீதம்", // TODO verify
    expiredAgo: "{minutes} நிமிடங்களுக்கு முன் காலாவதியானது", // TODO verify
    locked: "பூட்டப்பட்டது: பொருத்த முடியாது.", // TODO verify
    status: {
      safe: "பாதுகாப்பானது", // TODO verify
      hurry: "விரைவு", // TODO verify
      expired: "காலாவதி", // TODO verify
    },
  },
  host: {
    diet: {
      no_pork: "பன்றி இறைச்சி இல்லை", // TODO verify
    },
    privacy: "பெறுநர்களின் பெயர்கள், புகைப்படங்கள் அல்லது அடையாள அட்டைகளை நாங்கள் ஒருபோதும் சேகரிப்பதில்லை.", // TODO verify
    tonight: {
      eta: "வருகை {time}", // TODO verify
      arrived: "{time} க்கு வந்தது", // TODO verify
      none: "இல்லை", // TODO verify
      cols: {
        action: "செயல்", // TODO verify
        safety: "பாதுகாப்புக் கடிகாரம்", // TODO verify
        allergens: "ஒவ்வாமைப் பொருட்கள்", // TODO verify
        diet: "உணவு முறை", // TODO verify
        portions: "பங்குகள்", // TODO verify
        items: "பொருட்கள்", // TODO verify
        donor: "நன்கொடையாளர்", // TODO verify
        when: "வருகை நேரம்", // TODO verify
      },
      emptyBody: "அருகிலுள்ள நன்கொடையாளர் உணவைப் பட்டியலிட்டு, தன்னார்வலர் ஏற்றுக்கொண்டதும் அது இங்கே தோன்றும்.", // TODO verify
      empty: "இன்னும் எதுவும் வரவில்லை", // TODO verify
      stats: {
        served: "இன்றிரவு பரிமாறிய உணவுகள்", // TODO verify
        peopleHow: "அநாமதேய SMS பதில்களிலிருந்து (ஒரு எண் மட்டும்)", // TODO verify
        people: "SMS பதில்களின்படி எதிர்பார்க்கப்படும் நபர்கள்", // TODO verify
        portions: "வரவிருக்கும் பங்குகள்", // TODO verify
        arrivals: "எதிர்பார்க்கப்படும் வருகைகள்", // TODO verify
      },
      loading: "இன்றிரவு மீட்புகள் ஏற்றப்படுகின்றன…", // TODO verify
      summary: "இன்றிரவு எண்களில்", // TODO verify
      description: "உங்களை நோக்கி வரும் உணவு. {until} வரை அனைவருக்கும் திறந்திருக்கும்.", // TODO verify
      title: "இன்றிரவு {point}", // TODO verify
      incoming: "வரும் உணவு", // TODO verify
      checkOnArrival: "⚠ வந்ததும் சரிபார்க்கவும்", // TODO verify
    },
    check: {
      errors: {
        servingsMax: "பட்டியலிட்ட பங்குகளை விட அதிகமாக இருக்க முடியாது.", // TODO verify
        servings: "முழு எண்ணை உள்ளிடவும்.", // TODO verify
      },
      failed: "அது வேலை செய்யவில்லை. பட்டியலையும் பாதுகாப்புக் கடிகாரத்தையும் சரிபார்க்கவும்.", // TODO verify
      rejectedBody: "{donor} க்கு உணவை என்ன செய்யலாம் என்ற அன்பான குறிப்பு அனுப்பப்படும்.", // TODO verify
      rejected: "ஏற்கப்படவில்லை. நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை.", // TODO verify
      confirmReject: "உறுதிசெய்: ஏற்க முடியாது", // TODO verify
      rejectExplain: "நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை. நன்கொடையாளருக்கு உணவுக்கான யோசனைகளுடன் (உரம் அல்லது கால்நடைத் தீவனம்) அன்பான குறிப்பு அனுப்பப்படும், எங்கள் குழு நடந்ததை மதிப்பாய்வு செய்யும். யாரும் குறை சொல்லப்பட மாட்டார்கள்.", // TODO verify
      reasons: {
        temperature: "பாதுகாப்பான வெப்பநிலையில் இல்லை", // TODO verify
        other: "மற்றவை", // TODO verify
        not_as_listed: "பட்டியலின்படி இல்லை", // TODO verify
        packaging: "பொதி சேதமடைந்துள்ளது", // TODO verify
        time: "காலாவதியானது (பாதுகாப்புக் கடிகாரத்தைக் கடந்தது)", // TODO verify
      },
      reason: "காரணம்", // TODO verify
      rejectTitle: "இந்த உணவை ஏற்க முடியாது", // TODO verify
      acceptedBody: "{donor} மற்றும் {volunteer} க்குப் புள்ளிகள் வழங்கப்பட்டன. தாக்கம் பதிவுசெய்யப்பட்டது.", // TODO verify
      accepted: "ஏற்கப்பட்டது: பரிமாற {meals} உணவுகள்", // TODO verify
      back: "சோதனைகளுக்குத் திரும்பு", // TODO verify
      servingsHint: "பட்டியலிட்ட {portions} பங்குகள் வரை.", // TODO verify
      servings: "பரிமாற வேண்டியவை", // TODO verify
      readyHint: "எல்லாச் சோதனைகளும் சரி. பரிமாறல்களை எண்ணி ஏற்கவும்.", // TODO verify
      requiredHint: "ஏற்க எல்லாச் சோதனைகளையும் குறிக்கவும்.", // TODO verify
      expiredHint: "பாதுகாப்புக் கடிகாரத்தைக் கடந்துவிட்டது. இந்த உணவைப் பரிமாற வேண்டாம்.", // TODO verify
      items: {
        matchesListing: "பட்டியலுடன் பொருந்துகிறது", // TODO verify
        looksNormal: "தோற்றமும் மணமும் இயல்பாக உள்ளன", // TODO verify
        packagingIntact: "பொதி சேதமின்றி உள்ளது", // TODO verify
        withinSafeTime: "இன்னும் பாதுகாப்பான நேரத்திற்குள்", // TODO verify
      },
      checks: "வருகைச் சோதனைகள்", // TODO verify
      description: "{donor} இடமிருந்து {portions} பங்குகள், {volunteer} கொண்டுவந்தார். பரிமாறும் முன் சரிபார்க்கவும்.", // TODO verify
      title: "வருகைச் சோதனை: {dish}", // TODO verify
      open: "வருகையைச் சரிபார்", // TODO verify
      accept: "ஏற்று பரிமாறு", // TODO verify
      cantAccept: "ஏற்க முடியாது", // TODO verify
      noPoints: "நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை.", // TODO verify
    },
    broadcast: {
      errors: {
        summary: "முன்னிலைப்படுத்திய புலங்களைச் சரிபார்க்கவும்.", // TODO verify
        foods: "குறைந்தது ஒரு உணவு வகையைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        sameTime: "தொடக்கமும் முடிவும் வேறாக இருக்க வேண்டும்.", // TODO verify
        time: "18:00 போன்ற நேரத்தை உள்ளிடவும்.", // TODO verify
      },
      sentRow: "{time} · {count} தொலைபேசிகளுக்கு அனுப்பப்பட்டது", // TODO verify
      history: "இன்றிரவு அனுப்பியவை", // TODO verify
      unicodeNote: "சிங்கள, தமிழ் எழுத்துகள் ஒரு SMS இல் 160 அல்ல, 70 எழுத்துகள் மட்டுமே.", // TODO verify
      counter: "{length}/{limit} · {messages} SMS", // TODO verify
      previewHint: "ஒவ்வொரு தொலைபேசிக்கும் ஒரு மொழி. SI அல்லது TA என பதிலளித்தால் மாறும்.", // TODO verify
      preview: "சாதாரண தொலைபேசிக்கு வருவது", // TODO verify
      failed: "அனுப்ப முடியவில்லை. நேர இடைவெளியையும் உணவு வகையையும் சரிபார்க்கவும்.", // TODO verify
      sent: "சந்தா செலுத்திய {count} தொலைபேசிகளுக்கு அனுப்பப்பட்டது.", // TODO verify
      subscribers: "சந்தா செலுத்திய {count} தொலைபேசிகள்", // TODO verify
      fixedParts: "ஒவ்வொரு செய்தியிலும் “அனைவரும் வரவேற்கப்படுகிறார்கள்” மற்றும் பதில் சொற்கள்: BATH <எண்>, SI, TA.", // TODO verify
      foods: "உணவு வகை", // TODO verify
      place: "இடம்", // TODO verify
      until: "வரை", // TODO verify
      from: "முதல்", // TODO verify
      compose: "செய்தி", // TODO verify
      description: "உணவு தயார் என்று சந்தா செலுத்திய சாதாரண தொலைபேசிகளுக்குச் சொல்லுங்கள். சாதாரண SMS, செயலி தேவையில்லை.", // TODO verify
      title: "SMS அனுப்பு", // TODO verify
      send: "சந்தாதாரர்களுக்கு அனுப்பு", // TODO verify
    },
    history: {
      countsOnly: "எண்ணிக்கை மட்டுமே. யார் சாப்பிட்டார் என்பதை நாங்கள் பதிவு செய்வதில்லை, பெறுபவர்களுக்கு ஒருபோதும் கணக்கு தேவையில்லை.", // TODO verify
      lowData: "குறைந்த தரவு பயன்முறை: வரைபடம் மறைக்கப்பட்டது, அதே எண்கள் கீழே.", // TODO verify
      showTable: "அட்டவணையாகக் காட்டு", // TODO verify
      tonight: "இன்றிரவு", // TODO verify
      night: "இரவு", // TODO verify
      servings: "பரிமாறல்கள்", // TODO verify
      chartTitle: "ஒரு இரவுக்குப் பரிமாறல்கள்", // TODO verify
      average: "ஒரு இரவுக்குச் சராசரி (இன்றிரவுக்கு முன்)", // TODO verify
      total: "கடந்த {nights} இரவுகளில் பரிமாறிய உணவுகள்", // TODO verify
      summary: "மொத்தம்", // TODO verify
      description: "மையத்தில் ஒவ்வொரு இரவும் பரிமாறிய உணவுகள்.", // TODO verify
      title: "வரலாறு", // TODO verify
    },
  },
  volunteer: {
    setup: {
      skipped: "தவிர்க்கப்பட்டது. சுயவிவரத்திலிருந்து எப்போது வேண்டுமானாலும் அமைக்கலாம்.", // TODO verify
      quietRange: "அமைதி நேரம்", // TODO verify
      quietHint: "இந்த நேரங்களில் வாய்ப்புகளோ அறிவிப்புகளோ இல்லை.", // TODO verify
      capHint: "வாரத்திற்கு இதை விட அதிக வாய்ப்புகளை ஒருபோதும் அனுப்ப மாட்டோம். மறுப்பது உங்களுக்கு எதிராகக் கணக்கிடப்படாது.", // TODO verify
      between: "ஓய்வு நேரம்", // TODO verify
      freeHint: "நீங்கள் வழக்கமாகப் பயணத்தில் இருந்து உதவத் தயாராக இருக்கும் நேரம்.", // TODO verify
      routeHint: "தொடங்கும், முடிக்கும் இடங்களைத் தேர்ந்தெடுக்கவும். இடையிலுள்ள நிறுத்தங்கள் வழியாக உங்கள் வழியை அமைப்போம்.", // TODO verify
      capacityHint: "பெட்டியுடன் கூடிய ஸ்கூட்டர் பொதுவாக சுமார் 30 எடுத்துச் செல்லும்.", // TODO verify
      description: "நீங்கள் எப்படிப் பயணிக்கிறீர்கள், எப்போது ஓய்வாக இருக்கிறீர்கள் என்று சொல்லுங்கள். உங்கள் வழியில் உள்ள மீட்புகளை மட்டுமே வழங்குவோம், உங்கள் வாராந்திர வரம்புக்கு மேல் ஒருபோதும் இல்லை.", // TODO verify
      title: "உங்கள் நேரங்கள்", // TODO verify
      welcomeTitle: "வணக்கம் ஹஷினி — உங்கள் வழியை அமைக்கவும்", // TODO verify
      vehicle: "நீங்கள் எப்படிப் பயணிக்கிறீர்கள்?", // TODO verify
      capacity: "எத்தனை பங்குகளைக் கொண்டு செல்ல முடியும்?", // TODO verify
      route: "வழக்கமான வழி", // TODO verify
      routeStart: "தொடக்கம்", // TODO verify
      routeEnd: "முடிவு", // TODO verify
      free: "ஓய்வு நேரங்கள்", // TODO verify
      days: "நாட்கள்", // TODO verify
      from: "இருந்து", // TODO verify
      to: "வரை", // TODO verify
      cap: "வாராந்திர அழைப்பு வரம்பு", // TODO verify
      capValue: "வாரத்திற்கு {count}", // TODO verify
      quiet: "அமைதி நேரம்", // TODO verify
      save: "சேமி", // TODO verify
      cancel: "ரத்து செய்", // TODO verify
      skip: "இப்போது தவிர்", // TODO verify
      saved: "சேமிக்கப்பட்டது. இனி அழைப்புகள் உங்கள் வழி மற்றும் நேரத்தைப் பின்பற்றும்.", // TODO verify
      errors: {
        summary: "முன்னிலைப்படுத்திய புலங்களைச் சரிபார்க்கவும் ({count}).", // TODO verify
        cap: "வாரத்திற்கு 1 முதல் 10 வாய்ப்புகளைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        sameTime: "தொடக்க, முடிவு நேரங்கள் வேறாக இருக்க வேண்டும்.", // TODO verify
        time: "18:30 போன்ற நேரத்தை உள்ளிடவும்.", // TODO verify
        area: "ஒரு நிறுத்தத்தைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        capacity: "1 முதல் 200 வரை ஒரு எண்ணை உள்ளிடவும்.", // TODO verify
        vehicle: "நீங்கள் எப்படிப் பயணிக்கிறீர்கள் என்பதைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        days: "குறைந்தது ஒரு நாளைத் தேர்ந்தெடுக்கவும்.", // TODO verify
        sameArea: "தொடக்கமும் முடிவும் வேறுபட வேண்டும்.", // TODO verify
      },
    },
    missions: {
      change: "மாற்று", // TODO verify
      declineFailed: "இந்த வாய்ப்பு ஏற்கனவே மூடப்பட்டுவிட்டது.", // TODO verify
      acceptFailed: "இந்த வாய்ப்பு இனி கிடைக்காது.", // TODO verify
      accepted: "பணி ஏற்கப்பட்டது. நீங்கள் வருவதை நன்கொடையாளர் பார்க்கலாம்.", // TODO verify
      pickup: "சுமார் {time} க்கு எடுக்கவும்", // TODO verify
      deliverByLabel: "ஒப்படைக்க வேண்டிய நேரம்", // TODO verify
      portionsLabel: "பங்குகள்", // TODO verify
      detourLabel: "மாற்றுப் பாதை", // TODO verify
      to: "க்கு", // TODO verify
      listLabel: "உங்களுக்கான வாய்ப்புகள்", // TODO verify
      loading: "பணிகள் ஏற்றப்படுகின்றன…", // TODO verify
      description: "இன்றிரவு உங்கள் வழிக்குப் பொருந்தும் மீட்புகள். உங்களுக்கு ஏற்றவற்றை எடுங்கள்.", // TODO verify
      title: "உங்கள் வழியில் உள்ள பணிகள்", // TODO verify
      detour: "+{minutes} நிமி. மாற்றுப்பாதை", // TODO verify
      portions: "{count} பங்குகள்", // TODO verify
      deliverBy: "{time} க்குள் ஒப்படைக்கவும்", // TODO verify
      accept: "ஏற்கவும்", // TODO verify
      decline: "இன்றிரவு இல்லை", // TODO verify
      declined: "பரவாயில்லை — மறுப்பது உங்கள் தொடர்ச்சியை ஒருபோதும் பாதிக்காது", // TODO verify
      offersUsed: "வாராந்திர அழைப்புகள் {cap} இல் {used} பயன்படுத்தப்பட்டன", // TODO verify
      quiet: "அமைதி நேரம் {start}–{end}", // TODO verify
      changeAvailability: "நேரங்களை மாற்றவும்", // TODO verify
      empty: {
        body: "உங்கள் வழிக்கும் ஓய்வு நேரத்திற்கும் பொருந்தும் உணவை அருகிலுள்ள நன்கொடையாளர் பட்டியலிட்டதும் புதிய வாய்ப்புகள் இங்கே தோன்றும்.", // TODO verify
        title: "இப்போது உங்கள் வழியில் பணிகள் இல்லை", // TODO verify
      },
      panel: {
        offersHint: "வாய்ப்புகள் மட்டுமே கணக்கிடப்படும். மறுப்பது உங்கள் தொடர்ச்சியை ஒருபோதும் பாதிக்காது.", // TODO verify
        offersValue: "{cap} இல் {used}", // TODO verify
        title: "உங்கள் வழி", // TODO verify
        offers: "இந்த வார அழைப்புகள்", // TODO verify
      },
    },
    adopt: {
      failed: "இந்த நேரத்தை ஏற்கனவே ஏற்றுள்ளீர்கள்.", // TODO verify
      view: "பார்", // TODO verify
      done: "நேரம் ஏற்கப்பட்டது. ஏற்றவை பகுதியில் காணலாம்.", // TODO verify
      why: "இந்தப் பரிந்துரை ஏன்?", // TODO verify
      body: "வாராந்திர நிலையான எடுப்பு. யாரோ வருவார் என்று நன்கொடையாளருக்குத் தெரியும், உணவு காத்திருக்கிறது என்று உங்களுக்குத் தெரியும்.", // TODO verify
      question: "{donor} இல் {days} {time} ஐ ஏற்றுக்கொள்வீர்களா?", // TODO verify
      accept: "இந்த நேரத்தை ஏற்கவும்", // TODO verify
      notNow: "இப்போது இல்லை", // TODO verify
    },
    adopted: {
      released: "{when} ஏற்பதை நிறுத்திவிட்டீர்கள். புள்ளிகள் இழக்கப்படவில்லை.", // TODO verify
      howItWorks: "ஒவ்வொரு வாரமும் மீட்பு முதலில் உங்களுக்கு வழங்கப்படும்.", // TODO verify
      usualPoint: "வழக்கமாக {point} க்கு ஒப்படைக்கப்படும்.", // TODO verify
      emptyBody: "பணிகள் உங்கள் வழியில் வாராந்திர நேரத்தைப் பரிந்துரைத்தால், அதை ஏற்றுக்கொள்ளுங்கள், அது இங்கே தோன்றும்.", // TODO verify
      empty: "இன்னும் ஏற்ற நேரங்கள் இல்லை", // TODO verify
      description: "உங்கள் வாராந்திர நிலையான எடுப்புகள்.", // TODO verify
      title: "ஏற்றுக்கொண்ட மீட்புகள்", // TODO verify
      when: "{days} {time} க்கு", // TODO verify
      release: "ஏற்பதை நிறுத்து", // TODO verify
    },
    active: {
      notFound: "இந்தப் பணி உங்களுடையது அல்ல அல்லது இனி இல்லை.", // TODO verify
      findMissions: "பணிகளைத் தேடு", // TODO verify
      empty: "செயலில் உள்ள பணிகள் இல்லை", // TODO verify
      description: "நீங்கள் ஏற்ற மீட்புகள்.", // TODO verify
      deliveredAt: "{time} க்கு ஒப்படைக்கப்பட்டது", // TODO verify
      waitingHost: "ஒப்படைக்கப்பட்டது, மையத்திற்காகக் காத்திருக்கிறது", // TODO verify
      emptyBody: "உங்கள் வழியிலுள்ள ஒரு பணியை ஏற்றால் அது இங்கே தோன்றும்.", // TODO verify
      current: "தற்போதைய பணி", // TODO verify
      backList: "செயலில் உள்ள பணிகளுக்குத் திரும்பு", // TODO verify
      title: "செயலில் உள்ள பணிகள்", // TODO verify
      back: "பணிகளுக்குத் திரும்பு", // TODO verify
    },
    mission: {
      summary: {
        dropoff: "ஒப்படைக்கும் இடம்", // TODO verify
        pickup: "எடுக்கும் இடம்", // TODO verify
        food: "உணவு", // TODO verify
        title: "பணிச் சுருக்கம்", // TODO verify
      },
      handedBackBody: "நேரத்தில் சொன்னதற்கு நன்றி. இப்போது இது மற்ற தன்னார்வலர்களிடம் உள்ளது.", // TODO verify
      handedBack: "இந்த மீட்பைத் திருப்பித் தந்தீர்கள்", // TODO verify
      withdraw: {
        done: "திருப்பித் தரப்பட்டது. மற்ற தன்னார்வலர்களிடம் கேட்கப்படுகிறது.", // TODO verify
        confirm: "திருப்பித் தா", // TODO verify
        keep: "வைத்துக்கொள்", // TODO verify
        noPenalty: "காலக்கெடுவுக்கு முன் சொல்வது உங்கள் தொடர்ச்சியையோ புள்ளிகளையோ ஒருபோதும் பாதிக்காது.", // TODO verify
        body: "உடனே மற்ற தன்னார்வலர்களிடம் கேட்போம்.", // TODO verify
        title: "இந்த மீட்பைத் திருப்பித் தரவா?", // TODO verify
      },
      failed: "அது வேலை செய்யவில்லை. படியையும் பாதுகாப்புக் கடிகாரத்தையும் சரிபார்க்கவும்.", // TODO verify
      address: "முகவரி", // TODO verify
      steps: {
        label: "பணி படிகள்", // TODO verify
        toDonor: "நன்கொடையாளரிடம் செல்லவும்", // TODO verify
        handover: "வருகை & ஒப்படைப்பு", // TODO verify
        toPoint: "தன்சல் இடத்திற்கு வழங்கவும்", // TODO verify
        done: "முடிந்தது", // TODO verify
      },
      toDonor: {
        arrived: "நீங்கள் {donor} இல் உள்ளீர்கள். ஒப்படைப்பைத் தொடங்க வருகையைப் பதிவுசெய்யவும்.", // TODO verify
        noNotes: "நன்கொடையாளரிடமிருந்து குறிப்புகள் இல்லை.", // TODO verify
        notes: "எடுப்புக் குறிப்புகள்", // TODO verify
        etaValue: "சுமார் {time} ({minutes} நிமிடங்களில்)", // TODO verify
        eta: "எடுப்பு", // TODO verify
        arrive: "நான் வந்துவிட்டேன்", // TODO verify
      },
      handover: {
        pickedUp: "எடுக்கப்பட்டது. {point} க்குச் செல்லவும்.", // TODO verify
        ready: "எல்லாம் தயார். எடுக்க உறுதிசெய்யவும்.", // TODO verify
        checkIntro: "{donor} உறுதிசெய்தார். எடுப்பதற்கு முன் உணவை நீங்களே சரிபார்க்கவும்.", // TODO verify
        openAsDonor: "நன்கொடையாளர் திரையைத் திற", // TODO verify
        waitingDonorBody: "நன்கொடையாளர் முதலில் தனது சரிபார்ப்புப் பட்டியலைக் குறிப்பார். இது தானாகவே புதுப்பிக்கப்படும்.", // TODO verify
        waitingDonor: "{donor} ஒப்படைப்பை உறுதிசெய்யக் காத்திருக்கிறது", // TODO verify
        checkinIntro: "{donor} திரையிலுள்ள குறியீட்டை ஸ்கேன் செய்யவும், அல்லது 4 இலக்கக் குறியீட்டை உள்ளிடவும்.", // TODO verify
        confirm: "பெறுதலை உறுதிசெய்", // TODO verify
      },
      toPoint: {
        delivered: "{point} க்கு ஒப்படைக்கப்பட்டது. நன்றி!", // TODO verify
        handoverIntro: "{point} இல் உணவை மையத்திடம் ஒப்படைக்கவும். பரிமாறும் முன் அவர்கள் சரிபார்ப்பார்கள்.", // TODO verify
        checkinIntro: "{point} இலுள்ள குறியீட்டை ஸ்கேன் செய்யவும், அல்லது 4 இலக்கக் குறியீட்டை உள்ளிடவும்.", // TODO verify
        arrived: "நீங்கள் {point} இல் உள்ளீர்கள். மையத்தில் வருகையைப் பதிவுசெய்யவும்.", // TODO verify
        arrive: "இடத்தை அடைந்தேன்", // TODO verify
        handover: "விருந்தோம்புநரிடம் ஒப்படை", // TODO verify
      },
      checkin: {
        done: {
          point: "{name} இல் வருகை பதிவுசெய்யப்பட்டது.", // TODO verify
          donor: "{name} இல் வருகை பதிவுசெய்யப்பட்டது.", // TODO verify
        },
        failed: "வருகைப் பதிவு வேலை செய்யவில்லை. மீண்டும் முயலவும்.", // TODO verify
        wrongCode: "அந்தக் குறியீடு பொருந்தவில்லை. சரிபார்த்து மீண்டும் முயலவும்.", // TODO verify
        codeFormat: "4 இலக்கங்களை உள்ளிடவும்.", // TODO verify
        demoCode: "டெமோ: அவர்கள் திரையிலுள்ள குறியீடு {code}.", // TODO verify
        codeTitle: "அல்லது 4 இலக்கக் குறியீட்டை உள்ளிடவும்", // TODO verify
        cameraHint: "உருவகப்படுத்திய கேமரா · புகைப்படம் எடுக்கப்படாது", // TODO verify
        cameraAlt: "உருவகப்படுத்திய கேமரா காட்சி", // TODO verify
        scannerBody: "கேமராவை {name} இன் குறியீட்டை நோக்கிக் காட்டவும். இந்த முன்மாதிரியில், ஸ்கேன் உருவகப்படுத்து என்பதைத் தட்டவும்.", // TODO verify
        scannerTitle: "QR குறியீட்டை ஸ்கேன் செய்", // TODO verify
        scanBody: {
          point: "{name} மையம் QR குறியீட்டைக் காட்டும்.", // TODO verify
          donor: "{name} தங்கள் திரையில் QR குறியீட்டைக் காட்டுவார்.", // TODO verify
        },
        scanTitle: "QR குறியீட்டை ஸ்கேன் செய்யவும்", // TODO verify
        scan: "QR ஸ்கேன் செய்", // TODO verify
        simulate: "ஸ்கேனை உருவகப்படுத்து", // TODO verify
        submitCode: "வருகையைப் பதிவு செய்", // TODO verify
      },
      hurry: {
        calling: "{host} க்கு உருவகப்படுத்திய அழைப்பு ({phone}).", // TODO verify
        body: "{host} ஐ நேரத்தில் அடைய முடியாமல் போகலாம் என்றால், இப்போதே சொல்லுங்கள்.", // TODO verify
        title: "விரைவாக: பாதுகாப்புக் கடிகாரத்தில் {minutes} நிமிடங்கள் மீதம்", // TODO verify
        call: "விருந்தோம்புநரை அழை", // TODO verify
        cantMakeIt: "வர முடியாது", // TODO verify
      },
      done: {
        next: "இன்னொரு பணியைத் தேடு", // TODO verify
        streakValue: "நேரத்தில் செய்த {count} மீட்புகள்", // TODO verify
        streak: "தற்போதைய தொடர்ச்சி", // TODO verify
        earned: "+{points} புள்ளிகள்", // TODO verify
        points: "புள்ளிகள்", // TODO verify
        rejected: "{point} இந்த உணவை ஏற்க முடியவில்லை.", // TODO verify
        confirmed: "உணவு பாதுகாப்பாக வந்ததை {point} உறுதிசெய்தது.", // TODO verify
        waiting: "வழங்கப்பட்டது! {point} உறுதிசெய்யக் காத்திருக்கிறது.", // TODO verify
        release: "உணவு பாதுகாப்பாக வந்ததை விருந்தோம்புநர் உறுதிசெய்ததும் புள்ளிகள் வழங்கப்படும்.", // TODO verify
        pending: "விருந்தோம்புநர் சரிபார்ப்புக்காக +{points} புள்ளிகள் நிலுவையில்", // TODO verify
      },
    },
    profile: {
      notSet: "இவை உங்கள் தொடக்க விவரங்கள். எப்போது வேண்டுமானாலும் மாற்றலாம்.", // TODO verify
      setupTitle: "உங்கள் அமைப்பு", // TODO verify
      description: "உங்கள் வாய்ப்புகளைத் தேர்ந்தெடுக்கப் பொருத்தம் பயன்படுத்துவது.", // TODO verify
      edit: "அமைப்பை மாற்றவும்", // TODO verify
    },
  },
  map: {
    title: "வழி", // TODO verify
    summary: "{from} முதல் {to} வரை, சுமார் {km} கி.மீ.", // TODO verify
    trip: "பயணம், சுமார் {km} கி.மீ.", // TODO verify
    route: "தன்னார்வலரின் வழக்கமான வழி", // TODO verify
    routeSummary: "{from} இலிருந்து {to} வரை வழக்கமான வழி, சுமார் {km} கி.மீ.", // TODO verify
    routeLength: "உங்கள் வழி, சுமார் {km} கி.மீ.", // TODO verify
  },
  offline: {
    message: "நீங்கள் இணைப்பில் இல்லை. முன்மாதிரி இந்தச் சாதனத்தில் தொடர்ந்து செயல்படும்.", // TODO verify
  },
  publicPoints: {
    title: "இன்றிரவு தன்சல் மையங்கள்", // TODO verify
    description: "இலவச சமைத்த உணவு, அனைவருக்கும் திறந்திருக்கும். உள்நுழைவு, கணக்கு, கேள்விகள் எதுவும் இல்லை.", // TODO verify
    welcome: "அனைவருக்கும் திறந்திருக்கும் · கேள்விகள் இல்லை. எதையும் கொண்டு வரவோ காட்டவோ தேவையில்லை.", // TODO verify
    kinds: {
      church: "தேவாலய மண்டபம்", // TODO verify
      temple: "விகாரை", // TODO verify
      mosque: "பள்ளிவாசல் சமூக சமையலறை", // TODO verify
      kitchen: "சமூக சமையலறை", // TODO verify
    },
    openToAll: "அனைவருக்கும் திறந்திருக்கும் · கேள்விகள் இல்லை", // TODO verify
    when: "திறந்திருக்கும் நேரம்", // TODO verify
    hours: "இன்றிரவு {from} முதல் {until} வரை", // TODO verify
    state: {
      open: "இப்போது திறந்துள்ளது", // TODO verify
      later: "{from} க்கு திறக்கும்", // TODO verify
      closed: "இன்றிரவு மூடப்பட்டது", // TODO verify
    },
    where: "முகவரி", // TODO verify
    food: "உணவு", // TODO verify
    foodBySms: "உணவு வந்ததும் உணவு வகைகள் SMS மூலம் தெரிவிக்கப்படும்.", // TODO verify
    loading: "இன்றிரவு உணவைச் சரிபார்க்கிறது…", // TODO verify
    diet: {
      vegetarian: "சைவ உணவு", // TODO verify
      halal: "ஹலால் உணவு", // TODO verify
      no_beef: "மாட்டிறைச்சி இல்லை", // TODO verify
      no_pork: "பன்றி இறைச்சி இல்லை", // TODO verify
    },
    smsTitle: "ஸ்மார்ட்போன் இல்லையா? SMS பயன்படுத்துங்கள்", // TODO verify
    smsBody: "ஒரு சாதாரண தொலைபேசியை SMS பட்டியலில் சேர்க்க எந்த மையத்திடமும் கேளுங்கள். உணவு தயாரானதும் சிங்களம், தமிழ் அல்லது ஆங்கிலத்தில் இலவசச் செய்தி வரும்.", // TODO verify
    privacy: "இந்தப் பக்கம் உங்களைக் கண்காணிப்பதில்லை, உங்கள் இருப்பிடத்தைக் கேட்பதில்லை. படங்கள் இல்லாமலும் மெதுவான இணைப்பிலும் வேலை செய்யும்.", // TODO verify
  },
  gamification: {
    months: {
      jan: "ஜன", // TODO verify
      feb: "பிப்", // TODO verify
      mar: "மார்", // TODO verify
      apr: "ஏப்", // TODO verify
      may: "மே", // TODO verify
      jun: "ஜூன்", // TODO verify
      jul: "ஜூலை", // TODO verify
      aug: "ஆக", // TODO verify
      sep: "செப்", // TODO verify
      oct: "அக்", // TODO verify
      nov: "நவ", // TODO verify
      dec: "டிச", // TODO verify
    },
    points: {
      title: "புள்ளிகள்", // TODO verify
      total: "மொத்தப் புள்ளிகள்", // TODO verify
      today: "இன்று (தினசரி வரம்பு)", // TODO verify
      pendingCount: "மையத்தின் உறுதிப்படுத்தலுக்காக", // TODO verify
      capTitle: "இன்றைய {cap} புள்ளி வரம்பை அடைந்துவிட்டீர்கள்", // TODO verify
      capBody: "இன்று மேலும் மீட்புகள் இன்னும் மக்களுக்கு உணவளிக்கும், ஆனால் கூடுதல் புள்ளிகள் இல்லை. வரம்பு இதைப் போட்டியாக அல்ல, பாதுகாப்பான நிலையான உதவியாக வைக்கிறது.", // TODO verify
      pendingTitle: "நிலுவையில்: இன்னும் புள்ளிகள் இல்லை", // TODO verify
      pendingHint: "உணவு பாதுகாப்பாக வந்ததை மையம் உறுதிசெய்தால் மட்டுமே புள்ளிகள் வழங்கப்படும்.", // TODO verify
      upTo: "உறுதிப்படுத்திய பின் {points} புள்ளிகள் வரை", // TODO verify
      ledger: "புள்ளிப் பதிவேடு", // TODO verify
      ledgerHint: "ஒவ்வொரு பதிவும் மையத்தின் உறுதிப்படுத்தலிலிருந்து வருகிறது. நிராகரிக்கப்பட்ட உணவு அனைவருக்கும் 0.", // TODO verify
      emptyTitle: "இன்னும் புள்ளிகள் இல்லை", // TODO verify
      emptyBody: "மீட்பு பாதுகாப்பாகப் பெறப்பட்டதை மையம் உறுதிசெய்த பின் புள்ளிகள் இங்கே தோன்றும்.", // TODO verify
      cols: {
        when: "எப்போது", // TODO verify
        rescue: "மீட்பு", // TODO verify
        why: "ஏன்", // TODO verify
        points: "புள்ளிகள்", // TODO verify
      },
    },
    badges: {
      title: "பதக்கங்கள்", // TODO verify
      hint: "பாதுகாப்பான, நம்பகமான பழக்கங்களுக்காக. கிலோகிராம் அல்லது மக்கள் எண்ணிக்கைக்காக ஒருபோதும் இல்லை.", // TODO verify
      earned: "பெற்றது", // TODO verify
      locked: "பூட்டப்பட்டது", // TODO verify
      progress: "{current}/{target}", // TODO verify
      progressLabel: "{badge} நோக்கிய முன்னேற்றம்", // TODO verify
      unlocked: "பதக்கம் பெற்றீர்கள்: {badge}", // TODO verify
    },
    quiz: {
      open: "வினாடி வினா செய்", // TODO verify
      title: "பாதுகாப்பான தொடக்க வினாடி வினா", // TODO verify
      description: "சமைத்த உணவைப் பாதுகாப்பாக வைப்பது பற்றிய ஐந்து விரைவுக் கேள்விகள். பதக்கம் பெற ஐந்தும் சரியாக இருக்க வேண்டும்.", // TODO verify
      check: "பதில்களைச் சரிபார்", // TODO verify
      notYet: "{total} இல் {right} சரி. குறிப்புகளைப் படித்து மீண்டும் முயற்சிக்கவும்.", // TODO verify
      questions: {
        roomTemp: {
          q: "சமைத்த சோறு அறை வெப்பநிலையில் உள்ளது. எவ்வளவு நேரம் பரிமாறப் பாதுகாப்பானது?", // TODO verify
          why: "அறை வெப்பநிலையில் சமைத்த உணவு 2 மணி நேரம் வரை பாதுகாப்பானது (WHO ஐந்து விசைகள்). சாதாரண வாசனை பாதுகாப்பு என்று அர்த்தமல்ல.", // TODO verify
        },
        hands: {
          q: "சமைத்த உணவைக் கையாளும் முன் நீங்கள்…", // TODO verify
          why: "சவர்க்காரம் மற்றும் சுத்தமான நீரால் கைகளைக் கழுவுங்கள். கையுறைகள் சுத்தமான கைகளுக்கு மாற்றல்ல.", // TODO verify
        },
        separate: {
          q: "பச்சை மற்றும் சமைத்த உணவு எப்படிக் கொண்டு செல்லப்பட வேண்டும்?", // TODO verify
          why: "கிருமிகள் பரவாமல் இருக்க பச்சை மற்றும் சமைத்த உணவைத் தனித்தனி கொள்கலன்களில் வையுங்கள்.", // TODO verify
        },
        damaged: {
          q: "கிழிந்த பையில் உணவு வருகிறது. மையம் என்ன செய்ய வேண்டும்?", // TODO verify
          why: "சேதமடைந்த பொதி என்றால் உணவு மாசுபட்டிருக்கலாம்: பரிமாற வேண்டாம். நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை, யாரும் குற்றம் சாட்டப்படுவதில்லை.", // TODO verify
        },
        keepCold: {
          q: "கறி 2 மணி நேரத்துக்குள் பரிமாறப்படாது. அது எங்கே வைக்கப்பட வேண்டும்?", // TODO verify
          why: "5 °C அல்லது குறைவான குளிர்சாதனப் பெட்டியில் குளிர்விக்கவும். கார் அல்லது மேசை போதுமான குளிர் அல்ல.", // TODO verify
        },
      },
      options: {
        sixHours: "6 மணி நேரம் வரை", // TODO verify
        twoHours: "2 மணி நேரம் வரை", // TODO verify
        smell: "கெட்ட வாசனை வரும் வரை", // TODO verify
        wipe: "துணியில் துடைக்கவும்", // TODO verify
        gloves: "அழுக்குக் கைகளில் கையுறை அணியவும்", // TODO verify
        soap: "சவர்க்காரம் மற்றும் சுத்தமான நீரால் கழுவவும்", // TODO verify
        separate: "தனித்தனி, மூடிய கொள்கலன்களில்", // TODO verify
        sameBox: "மூடி இருந்தால் ஒரே பெட்டியில்", // TODO verify
        cold: "குளிராக இருந்தால் ஒன்றாக", // TODO verify
        serveFast: "கெடுவதற்கு முன் விரைவாகப் பரிமாறவும்", // TODO verify
        dontServe: "பரிமாற வேண்டாம், “ஏற்க முடியாது” என்பதைத் தேர்ந்தெடுக்கவும்", // TODO verify
        repack: "மீண்டும் பொதி செய்து பரிமாறவும்", // TODO verify
        counter: "மூடியுடன் மேசையில்", // TODO verify
        car: "காரில் மூடிய பெட்டியில்", // TODO verify
        fridge: "5 °C அல்லது குறைவான குளிர்சாதனப் பெட்டியில்", // TODO verify
      },
    },
    streak: {
      title: "காத்த வாக்குறுதித் தொடர்", // TODO verify
      private: "தனிப்பட்டது: நீங்கள் பகிரத் தேர்ந்தெடுக்கும் வரை உங்களுக்கு மட்டுமே தெரியும்.", // TODO verify
      unit: "தொடர்ச்சியாகக் காத்த வாக்குறுதிகள்", // TODO verify
      rules: {
        onTime: "சரியான நேரத்தில் வழங்கப்பட்டு மையம் பாதுகாப்பானது என உறுதிசெய்த ஒவ்வொரு பணிக்கும் +1.", // TODO verify
        noShow: "ஏற்றுக்கொண்ட பின் வராமல் இருப்பது அதை உடைக்கும்.", // TODO verify
        decline: "வாய்ப்பை மறுப்பது, அல்லது காலக்கெடுவுக்கு முன் “வர முடியாது” என்பது ஒருபோதும் அதை உடைக்காது.", // TODO verify
      },
      forgiven: "உறைய வைத்த வாரங்கள் தவறிய {count} பணிகளிலிருந்து உங்கள் தொடரைப் பாதுகாத்தன.", // TODO verify
      freezeTitle: "ஒரு வாரத்தை உறைய வை", // TODO verify
      freezeHint: "தேர்வுகள் அல்லது விடுமுறையா? மாதத்துக்கு {max} வாரங்கள் வரை உறைய வைக்கலாம். அந்த வாரம் வாய்ப்புகள் வராது, தொடர் பாதுகாப்பாக இருக்கும். இந்த மாதம் {left} மீதம்.", // TODO verify
      thisWeek: "இந்த வாரம்", // TODO verify
      freeze: "உறைய வைக்கத் தட்டவும்", // TODO verify
      frozenState: "உறைந்தது", // TODO verify
      frozen: "{week} வாரம் உறைய வைக்கப்பட்டது. அந்த வாரம் வாய்ப்புகள் இல்லை.", // TODO verify
      unfrozen: "{week} வாரம் மீண்டும் திறந்துள்ளது.", // TODO verify
      noOffers: "இந்த வாரம் உறைந்துள்ளது: புதிய வாய்ப்புகள் வராது.", // TODO verify
      refused: {
        past: "அந்த வாரம் ஏற்கனவே கடந்துவிட்டது.", // TODO verify
        already: "அந்த வாரம் ஏற்கனவே உறைந்துள்ளது.", // TODO verify
        monthLimit: "மாதத்துக்கு அதிகபட்சம் {max} வாரங்களே உறைய வைக்கலாம்.", // TODO verify
      },
      showLabel: "என் தொடரை அணிப் பக்கத்தில் காட்டு", // TODO verify
      showHint: "உங்கள் அணியும் சமூகப் பக்கத்தில் உள்ள மற்றவர்களும் பார்ப்பார்கள். இயல்பாக முடக்கப்பட்டது.", // TODO verify
      nowPublic: "உங்கள் தொடர் இப்போது அணிப் பக்கத்தில் தெரியும்.", // TODO verify
      nowPrivate: "உங்கள் தொடர் மீண்டும் தனிப்பட்டது.", // TODO verify
    },
    links: {
      community: "சமூகம் மற்றும் அணி லீக்", // TODO verify
      rules: "புள்ளிகள் எப்படி வேலை செய்கின்றன", // TODO verify
    },
    donorProfile: {
      description: "Sunrise Bakery க்கான புள்ளிகள் மற்றும் பதக்கங்கள். மையம் உறுதிசெய்த பாதுகாப்பான மீட்புகளிலிருந்து மட்டுமே புள்ளிகள்.", // TODO verify
      owner: "உரிமையாளர்", // TODO verify
      address: "முகவரி", // TODO verify
    },
  },
  community: {
    title: "சமூகம்", // TODO verify
    description: "அயல் இலக்குகள் மற்றும் அணி லீக். மையம் உறுதிசெய்த பாதுகாப்பான உணவுகள் மட்டும். தனிநபர் தரவரிசை இல்லை.", // TODO verify
    recipientsNote: "உணவு பெறுபவர்கள் இங்கே ஒருபோதும் எண்ணப்படுவதில்லை, தரவரிசைப்படுத்தப்படுவதில்லை, பெயரிடப்படுவதில்லை.", // TODO verify
    mission: {
      title: "அயல் இலக்குகள்", // TODO verify
      hint: "மையம் பாதுகாப்பானது என உறுதிசெய்த உணவுகளாக எண்ணப்படும். கிலோகிராம் ஒருபோதும் எண்ணப்படாது.", // TODO verify
      goal: "{area}: {month} இல் {meals} / {target} பாதுகாப்பான உணவுகள்", // TODO verify
    },
    league: {
      title: "அணி லீக்", // TODO verify
      hint: "செயலில் உள்ள ஒவ்வொரு உறுப்பினருக்கான சரியான நேர நிறைவு விகிதத்தின்படி, எனவே பெரிய அணிகள் அளவால் வெல்லாது.", // TODO verify
      ends: "பருவம் {day} {month} {year} இல் முடிகிறது.", // TODO verify
      whoCounts: "லீக்கில் யார் கணக்கிடப்படுவார்கள்?", // TODO verify
      qualify: "இந்தப் பருவத்தில் {min} பணிகள் செய்த பின் உறுப்பினர் கணக்கிடப்படுவார், எனவே ஒரு அதிர்ஷ்டப் பயணம் முதலிடம் பெற முடியாது.", // TODO verify
      notRanked: "இன்னும் தரவரிசை இல்லை", // TODO verify
      noIndividuals: "அணிகள் மட்டும்: தனிநபர்கள் ஒருபோதும் தரவரிசைப்படுத்தப்படுவதில்லை.", // TODO verify
      cols: {
        rank: "#", // TODO verify
        team: "அணி", // TODO verify
        active: "செயலில் உள்ள உறுப்பினர்கள்", // TODO verify
        rate: "சரியான நேர விகிதம்", // TODO verify
      },
    },
    shared: {
      title: "பகிரப்பட்ட தொடர்கள் · {team}", // TODO verify
      streak: "{name}: தொடர்ச்சியாக {count} காத்த வாக்குறுதிகள் (விருப்பப்படி பகிரப்பட்டது)", // TODO verify
    },
    rules: {
      title: "புள்ளிகள் எப்படி வேலை செய்கின்றன", // TODO verify
      description: "புள்ளிகள் நம்பகத்தன்மையையும் பாதுகாப்பையும் வெகுமதியளிக்கின்றன, அளவை ஒருபோதும் அல்ல. எல்லா விதிகளும் இங்கே.", // TODO verify
      earnsTitle: "புள்ளிகள் எதற்குக் கிடைக்கும்", // TODO verify
      earns: {
        volunteer: "தன்னார்வலர்கள்: உங்கள் விநியோகம் பாதுகாப்பானது என மையம் உறுதிசெய்யும்போது {volunteerBase} புள்ளிகள்.", // TODO verify
        volunteerOnTime: "சரியான நேரத்தில் வழங்கினால் மேலும் +{volunteerOnTimeBonus}.", // TODO verify
        donor: "நன்கொடையாளர்கள்: உங்கள் உணவு பாதுகாப்பாக வந்ததை மையம் உறுதிசெய்யும்போது {donorBase} புள்ளிகள்.", // TODO verify
        donorOnTime: "உணவு சரியான நேரத்தில் தயாராக இருந்தால் மேலும் +{donorOnTimeBonus}.", // TODO verify
      },
      neverTitle: "எதற்கு ஒருபோதும் புள்ளிகள் இல்லை", // TODO verify
      never: {
        kg: "நன்கொடை செய்த கிலோகிராம். எடை ஒருபோதும் எண்ணப்படாது.", // TODO verify
        receiving: "உணவு பெறுதல். தன்சல் மையத்தில் உண்பவர்கள் ஒருபோதும் மதிப்பிடப்படுவதில்லை, தரவரிசைப்படுத்தப்படுவதில்லை, பெயரிடப்படுவதில்லை.", // TODO verify
        listing: "உணவைப் பட்டியலிடுவது மட்டும். பாதுகாப்பாக மக்களை அடையும் வரை எதுவும் கணக்கில் வராது.", // TODO verify
        declining: "வாய்ப்பை மறுப்பதற்கு எந்த இழப்பும் இல்லை. இல்லை என்று சொல்வது எப்போதும் சரி.", // TODO verify
      },
      guardsTitle: "நியாயத்தைக் காக்கும் விதிகள்", // TODO verify
      guards: {
        host: "பாதுகாப்பாகப் பெறப்பட்டதை மையம் உறுதிசெய்தால் மட்டுமே புள்ளிகள் வழங்கப்படும்.", // TODO verify
        rejection: "மையத்தில் நிராகரிக்கப்பட்ட உணவு அனைவருக்கும் 0 புள்ளிகள்.", // TODO verify
        checkins: "கையளிப்புகள் நன்கொடையாளர் மற்றும் மையத்தில் சரிபார்ப்புக் குறியீடுகளைப் பயன்படுத்துகின்றன, எனவே பணியைப் போலியாக்க முடியாது.", // TODO verify
        cap: "ஒருவருக்கு நாளொன்றுக்கு {cap} புள்ளி வரம்பு. கூடுதல் மீட்புகள் இன்னும் உதவும், ஆனால் அதிகப் புள்ளிகள் இல்லை.", // TODO verify
        league: "அணி லீக் மொத்தத்தை அல்ல, செயலில் உள்ள உறுப்பினருக்கான சரியான நேர விகிதத்தைப் பயன்படுத்துகிறது; கணக்கிட 3 பணிகள் தேவை.", // TODO verify
      },
      recipients: "பெறுநர்களுக்கு ஒருபோதும் கணக்கு தேவையில்லை, அவர்கள் புள்ளிகள், பதக்கங்கள் அல்லது லீக்குகளின் பகுதியல்ல.", // TODO verify
      back: "சமூகப் பக்கத்துக்குத் திரும்பு", // TODO verify
    },
  },
  impact: {
    prototypeData: "முன்மாதிரி தரவு", // TODO verify
    seeImpact: "தாக்கத்தைப் பார்க்க", // TODO verify
    seeImpactCard: "உங்கள் தாக்க அட்டையைப் பார்க்க", // TODO verify
    kgTile: "குப்பைக்குச் செல்லாத உணவு (kg)", // TODO verify
    co2Tile: "தவிர்க்கப்பட்ட CO₂e (kg)", // TODO verify
    how: {
      button: "இது எப்படி மதிப்பிடப்படுகிறது?", // TODO verify
      title: "தாக்கத்தை நாம் எப்படி மதிப்பிடுகிறோம்", // TODO verify
      meals: "உணவுகள் எண்ணப்படுகின்றன, மதிப்பிடப்படுவதில்லை: தன்சல் மையத்தின் பொறுப்பாளர் பரிமாறிய எண்ணிக்கையை உள்ளிடுகிறார்.", // TODO verify
      kg: "குப்பைக்குச் செல்லாத உணவு ≈ உணவுகள் × {kg} kg, ஒரு வழக்கமான சமைத்த பங்கு.", // TODO verify
      co2: "தவிர்க்கப்பட்ட CO₂e ≈ உணவு kg × {co2}. வீணாகாமல் உண்ணப்பட்ட உணவுக்கான தோராயமான உலகச் சராசரி இது (FAO, 2013), உங்கள் சமையலறையின் அளவீடு அல்ல.", // TODO verify
      note: "மதிப்பீடுகள் முழுமையாக்கப்பட்டவை, ஒருபோதும் புள்ளிகள் தருவதில்லை. பொறுப்பாளர் பாதுகாப்பானது என உறுதிசெய்த உணவுகள் மட்டுமே கணக்கில் வரும்.", // TODO verify
    },
    card: {
      title: "தாக்க அட்டை", // TODO verify
      loading: "தாக்க அட்டை ஏற்றப்படுகிறது", // TODO verify
      back: "தாக்கத்திற்குத் திரும்ப", // TODO verify
      notFound: "இந்த மீட்புக்கு இன்னும் தாக்க அட்டை இல்லை", // TODO verify
      notFoundBody: "உணவு பாதுகாப்பாகப் பரிமாறப்பட்டதை தன்சல் மையம் உறுதிசெய்த பிறகு தாக்க அட்டைகள் தோன்றும்.", // TODO verify
      eyebrow: "தாக்க அட்டை · {date}", // TODO verify
      headline: "{point} இல் {meals} உணவுகள் பரிமாறப்பட்டன", // TODO verify
      dish: "{donor} இடமிருந்து {dish}", // TODO verify
      kg: "குப்பைக்குச் செல்லாத உணவு", // TODO verify
      kgValue: "{kg} kg", // TODO verify
      co2: "தவிர்க்கப்பட்ட CO₂e", // TODO verify
      co2Value: "{kg} kg CO₂e", // TODO verify
      thanksFrom: "— {point} குழு", // TODO verify
      footer: "உணவுகளை எண்ணியது பொறுப்பாளர். கிலோகிராம் மற்றும் CO₂e தோராயமான மதிப்பீடுகள். முன்மாதிரி · செயற்கைத் தரவு.", // TODO verify
      shareTitle: "உங்கள் தாக்கத்தைப் பகிருங்கள்", // TODO verify
      shareHint: "அட்டையைப் படமாகச் சேமிக்கவும், அல்லது உங்கள் தொலைபேசியிலிருந்து பகிரவும்.", // TODO verify
      shareText: "Daily Dansal மூலம் {donor} இடமிருந்து {meals} உணவுகள் {point} இல் பரிமாறப்பட்டன.", // TODO verify
      download: "படத்தைப் பதிவிறக்கு", // TODO verify
      share: "பகிர்", // TODO verify
      making: "படம் உருவாக்கப்படுகிறது…", // TODO verify
      downloaded: "படம் சேமிக்கப்பட்டது.", // TODO verify
      downloadFailed: "படத்தை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", // TODO verify
      shareFailed: "பகிர முடியவில்லை. பதிலாகப் படத்தைப் பதிவிறக்கவும்.", // TODO verify
      anonymous: "நன்றிக் குறிப்புகள் பெயரற்றவை. யார் உண்டார்கள் என்பதை நாம் ஒருபோதும் பகிர்வதில்லை.", // TODO verify
      viewRescue: "மீட்பைப் பார்க்க", // TODO verify
    },
    thanks: {
      warm: "உங்கள் உணவு சூடாகவும் நன்றாகப் பொதியிடப்பட்டும் வந்தது. நன்றி!", // TODO verify
      everyone: "இன்றிரவு வந்த அனைவருக்கும் புதிய தட்டு கிடைத்தது. எங்களை நினைத்ததற்கு நன்றி.", // TODO verify
      inTime: "சரியான நேரத்தில் வந்ததால் எதுவும் வீணாகவில்லை. நன்றி!", // TODO verify
      again: "மீண்டும் பகிர்ந்ததற்கு நன்றி. உங்கள் கருணை எங்கள் மையத்தை நடத்துகிறது.", // TODO verify
    },
    thanksPick: {
      label: "நன்கொடையாளருக்கு நன்றிக் குறிப்பு", // TODO verify
      hint: "பெயரற்றது. உண்ட எவரின் பெயரையும் குறிப்பிடாது.", // TODO verify
    },
    month: {
      title: "உங்கள் தாக்கம்", // TODO verify
      description: "{month} இல் {donor} பகிர்ந்த பாதுகாப்பான உணவுகள். பொறுப்பாளர் உறுதிசெய்த உணவுகள் மட்டுமே கணக்கில்.", // TODO verify
      summary: "இந்த மாதம்", // TODO verify
      meals: "பரிமாறிய உணவுகள்", // TODO verify
      rescues: "முடிந்த மீட்புகள்", // TODO verify
      chartTitle: "வாரத்திற்கு உணவுகள்", // TODO verify
      chartHint: "பொறுப்பாளர் உறுதிசெய்த உணவுகள், கடந்த {weeks} வாரங்கள்.", // TODO verify
      weekCol: "வாரம்", // TODO verify
      mealsCol: "உணவுகள்", // TODO verify
      weekOf: "{date} வாரம்", // TODO verify
      lowData: "குறைந்த தரவு முறை: வரைபடத்திற்குப் பதிலாக அட்டவணை.", // TODO verify
      earned: "இந்த வாரம் பெற்றது", // TODO verify
      badgeProgress: "இந்த வாரம் {count}/{target} நாட்கள்", // TODO verify
      cardsTitle: "தாக்க அட்டைகள்", // TODO verify
      cardsEmpty: "இன்னும் தாக்க அட்டைகள் இல்லை", // TODO verify
      cardsEmptyBody: "உங்கள் உணவு பாதுகாப்பாகப் பரிமாறப்பட்டதை பொறுப்பாளர் உறுதிசெய்த பிறகு ஒரு அட்டை இங்கே தோன்றும்.", // TODO verify
      cardLine: "{meals} உணவுகள் · {dish}", // TODO verify
      open: "தாக்க அட்டையைத் திற", // TODO verify
    },
    wall: {
      title: "பூஜ்ய-வீண் சுவர்", // TODO verify
      label: "என் வணிகத்தை பூஜ்ய-வீண் சுவரில் காட்டு", // TODO verify
      hint: "உங்கள் வணிகப் பெயர், பகுதி மற்றும் இந்த மாத உணவுகள் சமூகப் பக்கத்தில் தோன்றும். இயல்பாக முடக்கப்பட்டுள்ளது.", // TODO verify
      nowOn: "{donor} இப்போது பூஜ்ய-வீண் சுவரில் உள்ளது.", // TODO verify
      nowOff: "பூஜ்ய-வீண் சுவரிலிருந்து நீக்கப்பட்டது.", // TODO verify
      see: "சுவரைப் பார்க்க", // TODO verify
      publicHint: "பட்டியலிடத் தேர்ந்த வணிகங்கள், இந்த மாதம் பொறுப்பாளர் உறுதிசெய்த உணவுகளுடன்.", // TODO verify
      empty: "இன்னும் எந்த வணிகமும் சுவரில் சேரவில்லை.", // TODO verify
      meals: "{meals} உணவுகள்", // TODO verify
    },
    community: {
      title: "இந்த மாதம் இங்கே", // TODO verify
      hint: "கொழும்பு–மொரட்டுவை வழித்தடம், {month}. பொறுப்பாளர் உறுதிசெய்த மீட்புகள் மட்டும்.", // TODO verify
      pointsActive: "செயலில் உள்ள தன்சல் மையங்கள்", // TODO verify
    },
  },
  sms: {
    title: "கமலாவின் சாதாரண தொலைபேசிக்கு வருவது", // TODO verify
    description: "St. Anne's Hall இல் சந்தா செய்த ஒரு பகிரப்பட்ட சாதாரண தொலைபேசியின் SMS. பெயர்களோ எண்களோ காட்டப்படாது.", // TODO verify
    backHome: "முகப்புக்குத் திரும்பு", // TODO verify
    banner: "இந்தப் பக்கம் ஒரு சாதாரண தொலைபேசிக்கு வரும் SMS செய்திகளைக் காட்டுகிறது. செயலி, டேட்டா திட்டம், கணக்கு எதுவும் தேவையில்லை.", // TODO verify
    today: "இன்று", // TODO verify
    count: "{length}/{limit} எழுத்துகள்", // TODO verify
    parts: "{count} SMS", // TODO verify
    unsubscribed: "இந்தத் தொலைபேசி {point} இலிருந்து SMS ஐ நிறுத்தியுள்ளது.", // TODO verify
    subscribeAgain: "மீண்டும் சந்தா செய்", // TODO verify
    thread: {
      title: "Daily Dansal · {point}", // TODO verify
      label: "செய்திகள்", // TODO verify
      loading: "செய்திகள் ஏற்றப்படுகின்றன…", // TODO verify
      received: "பெறப்பட்டது", // TODO verify
      sent: "இந்தத் தொலைபேசி பதிலளித்தது", // TODO verify
      phoneLanguage: "தொலைபேசி மொழி: {language}", // TODO verify
    },
    reply: {
      quick: "விரைவு பதில்கள்", // TODO verify
      plates: "இன்றிரவுக்கான தட்டுகள்", // TODO verify
      fewer: "ஒரு தட்டு குறைவு", // TODO verify
      more: "ஒரு தட்டு அதிகம்", // TODO verify
      label: "பதிலைத் தட்டச்சு செய்யவும்", // TODO verify
      placeholder: "எ.கா. BATH 2", // TODO verify
      send: "அனுப்பு", // TODO verify
    },
    help: {
      title: "இது எப்படி வேலை செய்கிறது", // TODO verify
      intro: "ஒரு முக்கியச் சொல்லுடன் பதிலளிக்கவும். பெரிய அல்லது சிறிய எழுத்து இரண்டும் சரி.", // TODO verify
      bathKeyword: "BATH <எண்>", // TODO verify
      keywords: {
        BATH: "இன்றிரவு எத்தனை தட்டுகள் வைக்க வேண்டும் என மையத்திடம் சொல்லுங்கள் (1 முதல் {max}). கடைசி பதில் கணக்கில் கொள்ளப்படும்.", // TODO verify
        SI: "இனி வரும் செய்திகள் சிங்களத்தில்.", // TODO verify
        TA: "இனி வரும் செய்திகள் தமிழில்.", // TODO verify
        EN: "இனி வரும் செய்திகள் ஆங்கிலத்தில்.", // TODO verify
        STOP: "இந்த மையத்திலிருந்து எல்லாச் செய்திகளையும் நிறுத்து.", // TODO verify
        START: "STOP செய்த பின் மீண்டும் சந்தா செய்.", // TODO verify
        HELP: "முக்கியச் சொற்களின் பட்டியலை SMS மூலம் பெறு.", // TODO verify
      },
      notes: {
        demand: "BATH பதில்கள் மையத்தின் அடையாளமற்ற எதிர்பார்ப்பு எண்ணிக்கையில் மட்டுமே சேரும். யார் பதிலளித்தார் என்பதை மையம் ஒருபோதும் பார்க்காது.", // TODO verify
        language: "SI, TA, EN ஆகியவை தொலைபேசியின் மொழியை மாற்றும், இந்தப் பக்கத்தின் மொழியை அல்ல. பக்கத்துக்கு மேலே உள்ள மொழி மெனுவைப் பயன்படுத்தவும்.", // TODO verify
        privacy: "பெயர், அடையாள அட்டை அல்லது புகைப்படம் ஒருபோதும் கேட்கப்படாது. உணவு அனைவருக்கும் இலவசம்.", // TODO verify
      },
    },
    toast: {
      failed: "பதிலை அனுப்ப முடியவில்லை. முதலில் ஏதாவது தட்டச்சு செய்யவும்.", // TODO verify
      stopped: "{point} இலிருந்து சந்தா நீக்கப்பட்டது.", // TODO verify
      started: "{point} இல் மீண்டும் சந்தா செய்யப்பட்டது.", // TODO verify
      language: "தொலைபேசிக்கு இனி {language} மொழியில் செய்திகள் வரும்.", // TODO verify
      bath: "அனுப்பப்பட்டது. மையத்தின் அடையாளமற்ற எண்ணிக்கையில் இப்போது {plates} தட்டுகள் உள்ளன.", // TODO verify
    },
  },
  engine: {
    adopt: {
      reason: {
        history: "இதுவரை {count} பாதுகாப்பான ஒப்படைப்புகள்.", // TODO verify
        onRoute: "உங்கள் வழக்கமான வழியிலிருந்து சுமார் {km} கி.மீ.", // TODO verify
        surplus: "அந்த மாலை வழக்கமாக சுமார் {portions} பங்குகள் மீதமிருக்கும் (கடந்த {weeks} வாரங்கள், போயா, மழை நாட்கள் தவிர).", // TODO verify
      },
    },
    draft: {
      reason: {
        itemsFromText: "உங்கள் விவரத்தில் {count} உணவு வகைகள் அடையாளம் காணப்பட்டன.", // TODO verify
        typicalItemsVoice: "உருவகப்படுத்தப்பட்ட குரல் குறிப்பு: உங்களைப் போன்ற கடையில் வழக்கமாக மீதமாகும் உணவுகள் பயன்படுத்தப்பட்டன.", // TODO verify
        typicalItemsPhoto: "உருவகப்படுத்தப்பட்ட புகைப்படச் சோதனை: உங்களைப் போன்ற கடையில் வழக்கமாக மீதமாகும் உணவுகள் பயன்படுத்தப்பட்டன.", // TODO verify
        typicalItemsText: "உணவுப் பெயர் இல்லாததால், உங்களைப் போன்ற கடையில் வழக்கமாக மீதமாகும் உணவுகள் பயன்படுத்தப்பட்டன.", // TODO verify
        portionsFromText: "உங்கள் விவரத்திலிருந்து {portions} பங்குகள் எடுக்கப்பட்டன.", // TODO verify
        portionsFromForecast: "எண் இல்லாததால் இன்றிரவு முன்கணிப்பு ({portions} பங்குகள்) பயன்படுத்தப்பட்டது.", // TODO verify
        portionsDefault: "எண்ணோ முன்கணிப்போ இல்லாததால் {portions} பங்குகளில் தொடங்கப்பட்டது.", // TODO verify
        allergens: "சாத்தியமான ஒவ்வாமைகள் வழக்கமான சமையல் முறைகளும் உங்கள் சொற்களும் அடிப்படையானவை, ஆய்வகச் சோதனை அல்ல.", // TODO verify
        vegetarian: "எல்லா உணவுகளும் வழக்கமாகச் சைவம்.", // TODO verify
        noBeef: "மாட்டிறைச்சி குறிப்பிடப்படவில்லை, இந்த உணவுகளில் வழக்கமாக அது இருக்காது.", // TODO verify
        halal: "ஹலால் ஒருபோதும் ஊகிக்கப்படாது: உங்களுக்குத் தெரிந்தால் மட்டும் குறியிடுங்கள்.", // TODO verify
      },
    },
    safety: {
      explain: {
        room_temp: "{cookedAt} மணிக்கு சமைத்து அறை வெப்பநிலையில் வைக்கப்பட்டது: {hours} மணி நேரம் பாதுகாப்பானது (WHO Five Keys), எனவே {safeUntil} வரை.", // TODO verify
        hot_held: "{cookedAt} மணிக்கு சமைத்து 60 °C க்கு மேல் சூடாக வைக்கப்பட்டது: {hours} மணி நேரம் பாதுகாப்பானது, எனவே {safeUntil} வரை.", // TODO verify
        refrigerated: "{cookedAt} மணிக்கு சமைத்து குளிர்சாதனத்தில் வைக்கப்பட்டது: {hours} மணி நேரம் பாதுகாப்பானது, எனவே {safeUntil} வரை.", // TODO verify
      },
    },
    match: {
      exclude: {
        expired: "பட்டியல் காலாவதியாகிவிட்டது, எனவே பூட்டப்பட்டுள்ளது, பொருத்த முடியாது.", // TODO verify
        unavailable: "{name} இப்போது கிடைக்கவில்லை.", // TODO verify
        capacity: "{name} {capacity} பங்குகளை மட்டுமே கொண்டு செல்ல முடியும், ஆனால் இந்தப் பட்டியலில் {portions} உள்ளன.", // TODO verify
        tooSlow: "{name} {arrival} மணிக்கு வருவார், இது கடைசி பாதுகாப்பான வருகைக்கு ({latest}) பிறகு.", // TODO verify
        pointClosed: "வருகை நேரத்தில் ({arrival}) {point} மூடப்பட்டிருக்கும்.", // TODO verify
        notificationCap: "{name} இந்த வாரம் ஏற்கனவே {cap} அறிவிப்புகளைப் பெற்றுள்ளார் (வரம்பு).", // TODO verify
      },
      reason: {
        timeMargin: "பாதுகாப்பு கடிகாரம் முடிவதற்கு {minutes} நிமிடங்கள் முன் வந்தடையும்.", // TODO verify
        timeLate: "பாதுகாப்பு வரம்புக்கு மிக அருகில் வந்தடையும்.", // TODO verify
        onRoute: "இரண்டு நிறுத்தங்களும் {name} இன் வழக்கமான பாதையில் உள்ளன.", // TODO verify
        detour: "{name} இன் வழக்கமான பாதையிலிருந்து {minutes} நிமிட மாற்றுவழி.", // TODO verify
        capacity: "{capacity} இல் {portions} பங்குகளை எடுத்துச் செல்கிறது.", // TODO verify
        demandAll: "{point} க்கு இன்றிரவு இன்னும் சுமார் {meals} உணவுகள் தேவை.", // TODO verify
        demandPart: "{point} இன்றிரவு இன்னும் சுமார் {meals} உணவுகளை மட்டுமே ஏற்க முடியும்.", // TODO verify
        dietaryNone: "{point} க்கு உணவுக் கட்டுப்பாடுகள் இல்லை.", // TODO verify
        dietaryMet: "{point} இன் உணவுத் தேவைகளைப் பூர்த்தி செய்கிறது.", // TODO verify
        dietaryMissed: "{point} இன் உணவுத் தேவைகளைப் பூர்த்தி செய்யவில்லை.", // TODO verify
        fairness: "{name} க்கு இன்று ஏற்கனவே {offers} மீட்புகள் வழங்கப்பட்டன, எனவே மற்றவர்களுக்கு வாய்ப்பு (−{penalty}).", // TODO verify
      },
    },
    difficulty: {
      reason: {
        newDonor: "இந்த நன்கொடையாளருடன் {count} முந்தைய மீட்புகள் மட்டுமே: அனுபவமுள்ள தன்னார்வலர் பரிந்துரைக்கப்படுகிறார்.", // TODO verify
        manyPortions: "{portions} பங்குகள் பெரிய சுமை.", // TODO verify
        somePortions: "{portions} பங்குகளுக்கு பெரிய பை தேவை.", // TODO verify
        slowHandover: "இங்கு ஒப்படைப்பு பொதுவாக சுமார் {minutes} நிமிடங்கள் ஆகும்.", // TODO verify
        someWait: "ஒப்படைப்பில் சிறிது காத்திருப்பை எதிர்பாருங்கள் (சுமார் {minutes} நிமிடங்கள்).", // TODO verify
        hotHeld: "சூடான உணவுக்கு வெப்பம் காக்கும் பெட்டி தேவை.", // TODO verify
        easy: "சிறிய சுமை ({portions} பங்குகள்) மற்றும் விரைவான ஒப்படைப்பு (சுமார் {minutes} நிமிடங்கள்).", // TODO verify
      },
    },
    forecast: {
      method: "கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), போயா மற்றும் மழை நாட்கள் தவிர்த்து.", // TODO verify
      methodPoya: "கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), போயா நாள் என்பதால் ×1.3.", // TODO verify
      methodRain: "கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), மழைக்கு ×0.8.", // TODO verify
      methodPoyaRain: "கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), போயாவுக்கு ×1.3, மழைக்கு ×0.8.", // TODO verify
      methodNoData: "முன்னறிவிக்க இன்னும் போதுமான வரலாறு இல்லை.", // TODO verify
    },
    screening: {
      block: {
        expired: "பாதுகாப்பு கடிகார வரம்பைத் தாண்டிவிட்டது.", // TODO verify
        rawAtRoomTemp: "பச்சை இறைச்சி அல்லது மீன் அறை வெப்பநிலையில் வைக்கப்பட்டுள்ளது.", // TODO verify
      },
      check: {
        dairyEgg: "பால் அல்லது முட்டை உணவு {minutes} நிமிடங்கள் அறை வெப்பநிலையில்.", // TODO verify
        large: "{portions} பங்குகள் வழக்கத்துக்கு மாறாக அதிகம்: எண்ணிக்கையை உறுதிப்படுத்தவும்.", // TODO verify
        allergens: "ஒவ்வாமைப் பொருட்களை நன்கொடையாளர் உறுதிப்படுத்தவில்லை.", // TODO verify
      },
      ok: "எந்த விதியும் இந்தப் பட்டியலைக் குறிக்கவில்லை. வந்தவுடன் விருந்தோம்புநர் இன்னும் சரிபார்ப்பார்.", // TODO verify
    },
    points: {
      rejected: "மையத்தில் உணவு நிராகரிக்கப்பட்டது: அனைவருக்கும் 0 புள்ளிகள்.", // TODO verify
      cancelled: "ரத்து செய்யப்பட்ட மீட்புகளுக்கு புள்ளிகள் இல்லை.", // TODO verify
      pending: "விருந்தோம்புநர் பாதுகாப்பான பெறுதலை உறுதிப்படுத்திய பின்னரே புள்ளிகள் வழங்கப்படும்.", // TODO verify
      confirmed: "விருந்தோம்புநர் பாதுகாப்பான பெறுதலை உறுதிப்படுத்தினார்: +{points}.", // TODO verify
      onTime: "சரியான நேரத்தில்: +{points}.", // TODO verify
      capped: "தினசரி {cap} புள்ளி வரம்பு எட்டப்பட்டது.", // TODO verify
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
      "0": "ஞா", // TODO verify
      "1": "தி", // TODO verify
      "2": "செ", // TODO verify
      "3": "பு", // TODO verify
      "4": "வி", // TODO verify
      "5": "வெ", // TODO verify
      "6": "ச", // TODO verify
    },
    weekdayPlural: {
      "0": "ஞாயிறுகளில்", // TODO verify
      "1": "திங்கள்களில்", // TODO verify
      "2": "செவ்வாய்களில்", // TODO verify
      "3": "புதன்களில்", // TODO verify
      "4": "வியாழன்களில்", // TODO verify
      "5": "வெள்ளிகளில்", // TODO verify
      "6": "சனிக்கிழமைகளில்", // TODO verify
    },
    foodItems: {
      rice_curry: "சோறும் கறியும்", // TODO verify
      buns: "பன்", // TODO verify
      kottu: "கொத்து", // TODO verify
      string_hoppers: "இடியாப்பம்", // TODO verify
      dhal: "பருப்புக் கறி", // TODO verify
      bread: "பாண்", // TODO verify
      short_eats: "சிற்றுண்டிகள்", // TODO verify
      cake: "கேக்", // TODO verify
      fried_rice: "பிரைட் ரைஸ்", // TODO verify
      chicken_curry: "கோழிக் கறி", // TODO verify
    },
    diet: {
      vegetarian: "சைவம்", // TODO verify
      halal: "ஹலால்", // TODO verify
      no_beef: "மாட்டிறைச்சி இல்லை", // TODO verify
      contains_egg: "முட்டை உள்ளது", // TODO verify
    },
    allergens: {
      gluten: "குளூட்டன்", // TODO verify
      nuts: "கொட்டைகள்", // TODO verify
      dairy: "பால் பொருட்கள்", // TODO verify
      egg: "முட்டை", // TODO verify
      seafood: "கடல் உணவு", // TODO verify
    },
    storage: {
      room_temp: "அறை வெப்பநிலை", // TODO verify
      hot_held: "சூடாக வைக்கப்பட்டது", // TODO verify
      refrigerated: "குளிரூட்டப்பட்டது", // TODO verify
    },
    storageHint: {
      room_temp: "2 மணி நேரம் பாதுகாப்பானது", // TODO verify
      hot_held: "60 °C க்கு மேல் · 4 மணி நேரம் பாதுகாப்பானது", // TODO verify
      refrigerated: "5 °C க்குக் கீழ் · 24 மணி நேரம் பாதுகாப்பானது", // TODO verify
    },
    listings: {
      buns: "மீன் பன் மற்றும் டீ பன்", // TODO verify
      rice: "காய்கறி சோறு மற்றும் கறி", // TODO verify
      kottu: "கோழி கொத்து", // TODO verify
      biryani: "முட்டையுடன் கோழி பிரியாணி", // TODO verify
      rawFish: "பச்சை மீன் (சமைக்காதது)", // TODO verify
      stringHoppers: "இடியப்பம் மற்றும் பருப்புக் கறி", // TODO verify
    },
    missions: {
      katubeddaFridays: {
        title: "கட்டுபெத்த வெள்ளிக்கிழமை மூடல்கள்", // TODO verify
        description: "வெள்ளி மாலை மூடும்போது வளாகப் பகுதி சமையலறைகளிலிருந்து சேகரிக்கவும்.", // TODO verify
      },
      galleRoadLate: {
        title: "காலி வீதி இரவுப் பணி", // TODO verify
        description: "இரத்மலானை மற்றும் கல்கிசை இடையே இரவு கொத்துக் கடைகளைக் கவனிக்கவும்.", // TODO verify
      },
    },
    badges: {
      safeStarter: {
        name: "பாதுகாப்பான தொடக்கம்", // TODO verify
        description: "5 கேள்வி உணவுப் பாதுகாப்பு வினாடி வினாவில் தேர்ச்சி பெறுங்கள்.", // TODO verify
      },
      coldChainKeeper: {
        name: "குளிர் சங்கிலி காப்பாளர்", // TODO verify
        description: "எல்லா சரிபார்ப்பு உருப்படிகளும் குறிக்கப்பட்ட 5 கையளிப்புகள்.", // TODO verify
      },
      clockBeater: {
        name: "கடிகாரத்தை வென்றவர்", // TODO verify
        description: "பாதுகாப்புக் கடிகாரத்தில் 30+ நிமிடங்கள் மீதமிருக்க உறுதிசெய்யப்பட்ட 5 விநியோகங்கள்.", // TODO verify
      },
      zeroWasteWeek: {
        name: "வீணாகாத வாரம்", // TODO verify
        description: "ஒரு வாரத்தில் 5 நாட்கள் உபரி மீட்கப்பட்டு பாதுகாப்பானது என உறுதிசெய்யப்பட்டது.", // TODO verify
      },
    },
  },
  lab: {
    title: "உருவகப்படுத்தப்பட்ட AI எப்படி செயல்படுகிறது", // TODO verify
    intro: "ஒரு மாதிரிப் பட்டியலைத் தேர்ந்தெடுத்து கடிகாரத்தை நகர்த்தி ஒவ்வொரு விதியும் எப்படி மாறுகிறது எனப் பாருங்கள். ஒரே உள்ளீடு எப்போதும் ஒரே பதிலைத் தரும்.", // TODO verify
    note: "இவை செயற்கைத் தரவில் உறுதியான விதிகள். உற்பத்தியில் பட்டியல் அடையாளம் மற்றும் முன்னறிவிப்பு பயிற்றுவிக்கப்பட்ட மாதிரிகளாக இருக்கும்; உணவுப் பாதுகாப்பு விதி அடிப்படையிலேயே இருக்கும்.", // TODO verify
    backHome: "முகப்புக்குத் திரும்பு", // TODO verify
    controls: {
      title: "உள்ளீடுகள்", // TODO verify
      listing: "மாதிரிப் பட்டியல்", // TODO verify
      time: "தற்போதைய நேரம்", // TODO verify
      timeHint: "வெள்ளி 11 டிசம்பர் 2026, இலங்கை நேரம்", // TODO verify
      storage: "சேமிப்பு", // TODO verify
      reset: "உள்ளீடுகளை மீட்டமை", // TODO verify
    },
    storage: {
      room_temp: "அறை வெப்பநிலை", // TODO verify
      hot_held: "சூடாக (60 °C க்கு மேல்)", // TODO verify
      refrigerated: "குளிர்சாதனத்தில்", // TODO verify
    },
    listingMeta: "{donor} · {portions} பங்குகள் · {time} மணிக்கு சமைத்தது", // TODO verify
    rule: "விதி, AI அல்ல", // TODO verify
    why: "ஏன்?", // TODO verify
    safety: {
      title: "பாதுகாப்பு கடிகாரம்", // TODO verify
      safeUntil: "{time} வரை பாதுகாப்பானது", // TODO verify
      minutesLeft: "{minutes} நிமிடங்கள் மீதம்", // TODO verify
      expiredAgo: "{minutes} நிமிடங்களுக்கு முன் காலாவதியானது", // TODO verify
      locked: "பூட்டப்பட்டது: பொருத்த முடியாது.", // TODO verify
    },
    safetyStatus: {
      safe: "பாதுகாப்பானது", // TODO verify
      hurry: "விரைவு", // TODO verify
      expired: "காலாவதி", // TODO verify
    },
    matches: {
      blocked: "சோதனை இந்தப் பட்டியலைத் தடுத்ததால், அது தன்னார்வலர்களுக்கு ஒருபோதும் வழங்கப்படாது.", // TODO verify
      title: "தரவரிசைப் பொருத்தங்கள்", // TODO verify
      description: "ஒவ்வொரு தன்னார்வலர் மற்றும் தன்சல் மைய இணையும் 100 க்கு மதிப்பெண் பெற்றுள்ளது.", // TODO verify
      rank: "தரம்", // TODO verify
      volunteer: "தன்னார்வலர்", // TODO verify
      point: "தன்சல் மையம்", // TODO verify
      score: "மதிப்பெண்", // TODO verify
      breakdown: "மதிப்பெண் விவரம்", // TODO verify
      trip: "{minutes} நிமிடப் பயணம் · {time} மணிக்கு வருகை", // TODO verify
      showing: "தகுதியான {total} விருப்பங்களில் முதல் {count}", // TODO verify
      none: "இப்போது தகுதியான தன்னார்வலர் இல்லை", // TODO verify
      noneBody: "ஒவ்வொரு விருப்பமும் குறைந்தது ஒரு கடுமையான விதியை மீறுகிறது. கீழே வடிகட்டப்பட்ட பட்டியலைப் பாருங்கள்.", // TODO verify
      excludedTitle: "கடுமையான விதிகளால் {count} விருப்பங்கள் வடிகட்டப்பட்டன", // TODO verify
      excludedHint: "கடுமையான விதிகள்: இப்போது கிடைப்பவர், போதுமான இடம், பாதுகாப்பு கடிகாரம் முடிவதற்கு 15 நிமிடங்கள் முன் வருகை, மையம் திறந்திருத்தல், வாராந்திர அறிவிப்பு வரம்புக்குள்.", // TODO verify
      fairness: "நியாயம் −{points}", // TODO verify
      scoreLabel: "100 இல் {score} மதிப்பெண்", // TODO verify
    },
    factor: {
      timeMargin: "நேர இடைவெளி", // TODO verify
      detour: "மாற்றுவழி", // TODO verify
      capacity: "கொள்ளளவுப் பொருத்தம்", // TODO verify
      demand: "மையத் தேவை", // TODO verify
      dietary: "உணவுப் பொருத்தம்", // TODO verify
    },
    factorValue: "{label}: {weight} இல் {points}", // TODO verify
    vehicle: {
      walk: "நடந்து", // TODO verify
      bicycle: "மிதிவண்டி", // TODO verify
      scooter: "ஸ்கூட்டர்", // TODO verify
      three_wheeler: "முச்சக்கர வண்டி", // TODO verify
      car: "கார்", // TODO verify
    },
    difficulty: {
      title: "சேகரிப்புச் சிரமம்", // TODO verify
      easy: "எளிது", // TODO verify
      moderate: "மிதமானது", // TODO verify
      heavy: "கடினம்", // TODO verify
      new_donor: "புதிய நன்கொடையாளர்", // TODO verify
    },
    forecast: {
      title: "உபரி முன்னறிவிப்பு", // TODO verify
      description: "{donor}, இந்த வெள்ளி", // TODO verify
      range: "{low}–{high} பங்குகள்", // TODO verify
      poya: "போயா நாள்", // TODO verify
      rainy: "மழை மாலை", // TODO verify
    },
    screening: {
      title: "பட்டியல் சோதனை", // TODO verify
      ok: "குறிப்புகள் இல்லை", // TODO verify
      check: "சரிபார்ப்பு தேவை", // TODO verify
      block: "தடுக்கப்பட்டது", // TODO verify
      never: "சோதனை தடுக்கவோ குறிக்கவோ மட்டுமே முடியும். அது ஒருபோதும் உணவை அங்கீகரிப்பதில்லை.", // TODO verify
    },
  },
  landing: {
    brand: "Daily Dansal",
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
      pointsLink: "இன்றிரவு உணவு தேவையா? திறந்துள்ள தன்சல் மையங்களைப் பாருங்கள்", // TODO verify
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
      recipientLink: "SMS உள்பெட்டியைப் பார்", // TODO verify
    },
    footer: {
      copyright: "© 2026 Team Blind Bandits · NEXUS 2026 முன்மாதிரி · அனைத்து தரவும் செயற்கையானவை", // TODO verify
      platform: "தளம்", // TODO verify
      workspaces: "பணியிடங்கள்", // TODO verify
      resources: "வளங்கள்", // TODO verify
      points: "இன்றிரவு தன்சல் மையங்கள்", // TODO verify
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
