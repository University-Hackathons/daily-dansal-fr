# Translations to verify

Every Sinhala (si) and Tamil (ta) string below is a first draft and is marked `// TODO verify` in `src/lib/i18n/si.ts` and `src/lib/i18n/ta.ts`. Please have a native speaker check each one, fix the text in the dictionary file, and delete the `// TODO verify` comment on that line.

- Keys to check: **1617** (si: 1617, ta: 1617)
- Keep `{placeholders}` exactly as they are (a unit test checks this).
- Sinhala and Tamil SMS text fits 70 characters per message, not 160.
- Names of people, businesses and places stay in English on purpose (fictional proper nouns), so they are not listed.

Regenerate this file after changes by searching for `TODO verify` in the dictionaries.

## Sections

- [auth](#auth) (39)
- [common](#common) (8)
- [community](#community) (39)
- [data](#data) (57)
- [demo](#demo) (3)
- [demoClock](#democlock) (13)
- [designSystem](#designsystem) (149)
- [donor](#donor) (231)
- [engine](#engine) (58)
- [exceptions](#exceptions) (48)
- [gamification](#gamification) (93)
- [guidedDemo](#guideddemo) (25)
- [home](#home) (1)
- [host](#host) (93)
- [impact](#impact) (72)
- [lab](#lab) (66)
- [landing](#landing) (58)
- [map](#map) (6)
- [network](#network) (17)
- [notifications](#notifications) (6)
- [offline](#offline) (1)
- [publicPoints](#publicpoints) (24)
- [rescue](#rescue) (66)
- [ribbon](#ribbon) (1)
- [roles](#roles) (6)
- [safetyClock](#safetyclock) (11)
- [settings](#settings) (38)
- [simulated](#simulated) (2)
- [sms](#sms) (40)
- [stat](#stat) (1)
- [status](#status) (13)
- [theme](#theme) (2)
- [usability](#usability) (143)
- [volunteer](#volunteer) (167)
- [workspace](#workspace) (20)

## auth

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `auth.backHome` | Back to home | මුල් පිටුවට ආපසු | முகப்புக்குத் திரும்பு |
| `auth.demo.continueAs` | Continue as {role} | {role} ලෙස ඉදිරියට | {role} ஆகத் தொடர் |
| `auth.demo.description` | Reviewing the prototype? Open any role without an account. | මූලාකෘතිය සමාලෝචනය කරනවාද? ගිණුමක් නොමැතිව ඕනෑම භූමිකාවක් විවෘත කරන්න. | முன்மாதிரியை மதிப்பாய்வு செய்கிறீர்களா? கணக்கு இல்லாமல் எந்தப் பங்கையும் திறக்கவும். |
| `auth.demo.recipientNote` | Receiving food? No account needed. Dansal Points serve anyone, and updates come by SMS. | ආහාර ලබා ගන්නවාද? ගිණුමක් අවශ්‍ය නැත. දන්සල් ස්ථාන ඕනෑම කෙනෙකුට සේවය කරන අතර යාවත්කාලීන SMS මගින් ලැබේ. | உணவு பெறுகிறீர்களா? கணக்கு தேவையில்லை. தன்சல் மையங்கள் யாருக்கும் சேவை செய்கின்றன, புதுப்பிப்புகள் SMS மூலம் வரும். |
| `auth.demo.title` | Quick demo access | ඉක්මන් ආදර්ශන ප්‍රවේශය | விரைவு டெமோ அணுகல் |
| `auth.demoNotice` | Demo only: nothing is sent anywhere and your password is never saved. | ආදර්ශනය පමණි: කිසිවක් කොතැනකටවත් යවන්නේ නැත, ඔබේ මුරපදය කිසිදා සුරැකෙන්නේ නැත. | டெமோ மட்டும்: எதுவும் எங்கும் அனுப்பப்படாது, உங்கள் கடவுச்சொல் ஒருபோதும் சேமிக்கப்படாது. |
| `auth.errors.email` | Enter a valid email, or leave it empty. | වලංගු ඊමේල් එකක් ඇතුළත් කරන්න, නැතහොත් හිස්ව තබන්න. | சரியான மின்னஞ்சலை உள்ளிடவும், அல்லது காலியாக விடவும். |
| `auth.errors.name` | Enter your name. | ඔබේ නම ඇතුළත් කරන්න. | உங்கள் பெயரை உள்ளிடவும். |
| `auth.errors.passwordRequired` | Enter your password. | ඔබේ මුරපදය ඇතුළත් කරන්න. | உங்கள் கடவுச்சொல்லை உள்ளிடவும். |
| `auth.errors.passwordShort` | Use at least 8 characters. | අවම වශයෙන් අක්ෂර 8ක් භාවිත කරන්න. | குறைந்தது 8 எழுத்துகளைப் பயன்படுத்தவும். |
| `auth.errors.phone` | Enter a Sri Lankan mobile number, like 077 123 4567. | 077 123 4567 වැනි ශ්‍රී ලංකා ජංගම අංකයක් ඇතුළත් කරන්න. | 077 123 4567 போன்ற இலங்கை மொபைல் எண்ணை உள்ளிடவும். |
| `auth.errors.phoneRequired` | Enter your mobile number. | ඔබේ ජංගම අංකය ඇතුළත් කරන්න. | உங்கள் மொபைல் எண்ணை உள்ளிடவும். |
| `auth.errors.role` | Choose a role. | භූමිකාවක් තෝරන්න. | ஒரு பங்கைத் தேர்ந்தெடுக்கவும். |
| `auth.fields.emailOptional` | Email (optional) | ඊමේල් (අත්‍යවශ්‍ය නැත) | மின்னஞ்சல் (விருப்பத்தேர்வு) |
| `auth.fields.hidePassword` | Hide password | මුරපදය සඟවන්න | கடவுச்சொல்லை மறை |
| `auth.fields.name` | Full name | සම්පූර්ණ නම | முழுப் பெயர் |
| `auth.fields.password` | Password | මුරපදය | கடவுச்சொல் |
| `auth.fields.passwordHint` | At least 8 characters. | අවම වශයෙන් අක්ෂර 8ක්. | குறைந்தது 8 எழுத்துகள். |
| `auth.fields.phone` | Mobile number | ජංගම දුරකථන අංකය | மொபைல் எண் |
| `auth.fields.phonePlaceholder` | 07X XXX XXXX | 07X XXX XXXX | 07X XXX XXXX |
| `auth.fields.roleRegister` | I want to join as | මම එක්වීමට කැමති | நான் இணைய விரும்புவது |
| `auth.fields.roleSignIn` | Sign in as | මෙලෙස පිවිසෙන්න | இவராக உள்நுழை |
| `auth.fields.showPassword` | Show password | මුරපදය පෙන්වන්න | கடவுச்சொல்லைக் காட்டு |
| `auth.login.description` | Welcome back. Sign in to open your workspace. | නැවත සාදරයෙන් පිළිගනිමු. ඔබේ වැඩබිම විවෘත කිරීමට පිවිසෙන්න. | மீண்டும் வருக. உங்கள் பணியிடத்தைத் திறக்க உள்நுழையுங்கள். |
| `auth.login.noAccount` | New to Daily Dansal? | Daily Dansal වෙත අලුත්ද? | Daily Dansal க்குப் புதியவரா? |
| `auth.login.submit` | Sign in | පිවිසෙන්න | உள்நுழை |
| `auth.login.success` | Signed in. Opening your workspace. | පිවිසුණා. ඔබේ වැඩබිම විවෘත වෙමින්. | உள்நுழைந்தீர்கள். உங்கள் பணியிடம் திறக்கிறது. |
| `auth.login.switch` | Create an account | ගිණුමක් සාදන්න | கணக்கை உருவாக்கு |
| `auth.login.title` | Sign in | පිවිසෙන්න | உள்நுழை |
| `auth.panel.loginBody` | Sign in to pick up where you left off: listings, missions or incoming food. | ඔබ නතර කළ තැනින් ඉදිරියට යාමට පිවිසෙන්න: ලැයිස්තු, මෙහෙයුම් හෝ පැමිණෙන ආහාර. | நீங்கள் நிறுத்திய இடத்திலிருந்து தொடர உள்நுழையுங்கள்: பட்டியல்கள், பணிகள் அல்லது வரும் உணவு. |
| `auth.panel.loginTitle` | Already with us? | දැනටමත් අප සමඟද? | ஏற்கனவே எங்களுடன் உள்ளீர்களா? |
| `auth.panel.registerBody` | Join as a donor, volunteer or Dansal Point host and help safe surplus food reach people tonight. | දායකයෙකු, ස්වේච්ඡා සේවකයෙකු හෝ දන්සල් ස්ථාන සත්කාරකයෙකු ලෙස එක්වී ආරක්ෂිත ඉතිරි ආහාර අද රාත්‍රියේම අවශ්‍ය අයට ලබා දීමට උදව් කරන්න. | நன்கொடையாளர், தன்னார்வலர் அல்லது தன்சல் மைய நடத்துநராக இணைந்து பாதுகாப்பான மீதி உணவு இன்றிரவே மக்களைச் சென்றடைய உதவுங்கள். |
| `auth.panel.registerTitle` | New to Daily Dansal? | Daily Dansal වෙත අලුත්ද? | Daily Dansal க்குப் புதியவரா? |
| `auth.register.description` | For food businesses, volunteers and Dansal Points. Receiving food never needs an account. | ආහාර ව්‍යාපාර, ස්වේච්ඡා සේවකයන් සහ දන්සල් ස්ථාන සඳහා. ආහාර ලබා ගැනීමට කිසිදා ගිණුමක් අවශ්‍ය නැත. | உணவு வணிகங்கள், தன்னார்வலர்கள் மற்றும் தன்சல் மையங்களுக்கு. உணவு பெற ஒருபோதும் கணக்கு தேவையில்லை. |
| `auth.register.haveAccount` | Already have an account? | දැනටමත් ගිණුමක් තිබේද? | ஏற்கனவே கணக்கு உள்ளதா? |
| `auth.register.submit` | Create account | ගිණුම සාදන්න | கணக்கை உருவாக்கு |
| `auth.register.success` | Account created. Opening your workspace. | ගිණුම සෑදුණා. ඔබේ වැඩබිම විවෘත වෙමින්. | கணக்கு உருவாக்கப்பட்டது. உங்கள் பணியிடம் திறக்கிறது. |
| `auth.register.switch` | Sign in | පිවිසෙන්න | உள்நுழை |
| `auth.register.title` | Create an account | ගිණුමක් සාදන්න | கணக்கை உருவாக்கு |

## common

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `common.close` | Close | වසන්න | மூடு |
| `common.closeMenu` | Close menu | මෙනුව වසන්න | மெனுவை மூடு |
| `common.comingSoon` | Coming soon | ළඟදීම | விரைவில் |
| `common.loading` | Loading | පූරණය වෙමින් | ஏற்றுகிறது |
| `common.more` | More | තවත් | மேலும் |
| `common.openMenu` | Open menu | මෙනුව විවෘත කරන්න | மெனுவைத் திற |
| `common.skipToContent` | Skip to main content | ප්‍රධාන අන්තර්ගතයට යන්න | முதன்மை உள்ளடக்கத்திற்குச் செல் |
| `common.why` | Why? | ඇයි? | ஏன்? |

## community

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `community.description` | Neighbourhood goals and the team league. Safe, host-confirmed meals only. No individual rankings. | අසල්වැසි ඉලක්ක සහ කණ්ඩායම් ලීගය. ස්ථානය තහවුරු කළ ආරක්ෂිත ආහාර වේල් පමණි. පුද්ගල ශ්‍රේණිගත කිරීම් නැත. | அயல் இலக்குகள் மற்றும் அணி லீக். மையம் உறுதிசெய்த பாதுகாப்பான உணவுகள் மட்டும். தனிநபர் தரவரிசை இல்லை. |
| `community.league.cols.active` | Active members | සක්‍රිය සාමාජිකයින් | செயலில் உள்ள உறுப்பினர்கள் |
| `community.league.cols.rank` | # | # | # |
| `community.league.cols.rate` | On-time rate | නියමිත වේලාවට අනුපාතය | சரியான நேர விகிதம் |
| `community.league.cols.team` | Team | කණ්ඩායම | அணி |
| `community.league.ends` | Season ends {day} {month} {year}. | වාරය {year} {month} {day} අවසන් වේ. | பருவம் {day} {month} {year} இல் முடிகிறது. |
| `community.league.hint` | Ranked by on-time completion rate per active member, so big teams don't win on size. | සක්‍රිය සාමාජිකයෙකුට නියමිත වේලාවට සම්පූර්ණ කිරීමේ අනුපාතය අනුව, එබැවින් විශාල කණ්ඩායම් ප්‍රමාණයෙන් ජය නොගනී. | செயலில் உள்ள ஒவ்வொரு உறுப்பினருக்கான சரியான நேர நிறைவு விகிதத்தின்படி, எனவே பெரிய அணிகள் அளவால் வெல்லாது. |
| `community.league.noIndividuals` | Teams only: individuals are never ranked. | කණ්ඩායම් පමණි: පුද්ගලයන් කිසිදා ශ්‍රේණිගත නොකෙරේ. | அணிகள் மட்டும்: தனிநபர்கள் ஒருபோதும் தரவரிசைப்படுத்தப்படுவதில்லை. |
| `community.league.notRanked` | Not ranked yet | තවම ශ්‍රේණිගත නැත | இன்னும் தரவரிசை இல்லை |
| `community.league.qualify` | A member counts once they've done {min} missions this season, so one lucky trip can't top the table. | මෙම වාරයේ මෙහෙයුම් {min}ක් කළ පසු සාමාජිකයෙක් ගණන් ගැනේ, එබැවින් එක් වාසනාවන්ත ගමනකට ඉහළට යා නොහැක. | இந்தப் பருவத்தில் {min} பணிகள் செய்த பின் உறுப்பினர் கணக்கிடப்படுவார், எனவே ஒரு அதிர்ஷ்டப் பயணம் முதலிடம் பெற முடியாது. |
| `community.league.title` | Team league | කණ්ඩායම් ලීගය | அணி லீக் |
| `community.league.whoCounts` | Who counts in the league? | ලීගයේ ගණන් ගන්නේ කවුද? | லீக்கில் யார் கணக்கிடப்படுவார்கள்? |
| `community.mission.goal` | {area}: {meals} / {target} safe meals in {month} | {area}: {month} මාසයේ ආරක්ෂිත ආහාර වේල් {meals} / {target} | {area}: {month} இல் {meals} / {target} பாதுகாப்பான உணவுகள் |
| `community.mission.hint` | Counted in meals the host confirmed as safe. Kilograms never count. | ස්ථානය ආරක්ෂිත බව තහවුරු කළ ආහාර වේල් ලෙස ගණන් කෙරේ. කිලෝග්‍රෑම් කිසිදා ගණන් නොකෙරේ. | மையம் பாதுகாப்பானது என உறுதிசெய்த உணவுகளாக எண்ணப்படும். கிலோகிராம் ஒருபோதும் எண்ணப்படாது. |
| `community.mission.title` | Neighbourhood goals | අසල්වැසි ඉලක්ක | அயல் இலக்குகள் |
| `community.recipientsNote` | People who receive food are never counted, ranked or named here. | ආහාර ලබන අය මෙහි කිසිදා ගණන් කරනු, ශ්‍රේණිගත කරනු හෝ නම් කරනු නොලැබේ. | உணவு பெறுபவர்கள் இங்கே ஒருபோதும் எண்ணப்படுவதில்லை, தரவரிசைப்படுத்தப்படுவதில்லை, பெயரிடப்படுவதில்லை. |
| `community.rules.back` | Back to the community page | ප්‍රජා පිටුවට ආපසු | சமூகப் பக்கத்துக்குத் திரும்பு |
| `community.rules.description` | Points reward reliability and safety, never volume. Here is every rule. | ලකුණු විශ්වාසනීයත්වය සහ ආරක්ෂාව ඇගයීමට, කිසිදා ප්‍රමාණයට නොවේ. මෙන්න සියලු නීති. | புள்ளிகள் நம்பகத்தன்மையையும் பாதுகாப்பையும் வெகுமதியளிக்கின்றன, அளவை ஒருபோதும் அல்ல. எல்லா விதிகளும் இங்கே. |
| `community.rules.earns.donor` | Donors: {donorBase} points when the host confirms your food arrived safe. | පරිත්‍යාගශීලීන්: ඔබේ ආහාර ආරක්ෂිතව පැමිණි බව ස්ථානය තහවුරු කළ විට ලකුණු {donorBase}. | நன்கொடையாளர்கள்: உங்கள் உணவு பாதுகாப்பாக வந்ததை மையம் உறுதிசெய்யும்போது {donorBase} புள்ளிகள். |
| `community.rules.earns.donorOnTime` | +{donorOnTimeBonus} more if the food was ready on time. | ආහාර නියමිත වේලාවට සූදානම් නම් තවත් +{donorOnTimeBonus}. | உணவு சரியான நேரத்தில் தயாராக இருந்தால் மேலும் +{donorOnTimeBonus}. |
| `community.rules.earns.volunteer` | Volunteers: {volunteerBase} points when the host confirms your delivery was safe. | ස්වේච්ඡා සේවකයින්: ඔබේ බෙදාහැරීම ආරක්ෂිත බව ස්ථානය තහවුරු කළ විට ලකුණු {volunteerBase}. | தன்னார்வலர்கள்: உங்கள் விநியோகம் பாதுகாப்பானது என மையம் உறுதிசெய்யும்போது {volunteerBase} புள்ளிகள். |
| `community.rules.earns.volunteerOnTime` | +{volunteerOnTimeBonus} more if you delivered on time. | නියමිත වේලාවට ගෙන ගියේ නම් තවත් +{volunteerOnTimeBonus}. | சரியான நேரத்தில் வழங்கினால் மேலும் +{volunteerOnTimeBonus}. |
| `community.rules.earnsTitle` | What earns points | ලකුණු ලැබෙන්නේ කුමකටද | புள்ளிகள் எதற்குக் கிடைக்கும் |
| `community.rules.guards.cap` | A daily cap of {cap} points per person. Extra rescues still help, but don't earn more. | පුද්ගලයෙකුට දිනකට ලකුණු {cap} සීමාව. අමතර බේරාගැනීම් තවමත් උදව් වේ, නමුත් වැඩි ලකුණු නැත. | ஒருவருக்கு நாளொன்றுக்கு {cap} புள்ளி வரம்பு. கூடுதல் மீட்புகள் இன்னும் உதவும், ஆனால் அதிகப் புள்ளிகள் இல்லை. |
| `community.rules.guards.checkins` | Handovers use check-in codes at the donor and the Point, so a mission can't be faked. | භාරදීම් පරිත්‍යාගශීලියා සහ ස්ථානයේ පිවිසුම් කේත භාවිත කරයි, එබැවින් මෙහෙයුමක් ව්‍යාජ කළ නොහැක. | கையளிப்புகள் நன்கொடையாளர் மற்றும் மையத்தில் சரிபார்ப்புக் குறியீடுகளைப் பயன்படுத்துகின்றன, எனவே பணியைப் போலியாக்க முடியாது. |
| `community.rules.guards.host` | Points are released only when the host confirms safe receipt. | ලකුණු නිකුත් වන්නේ ස්ථානය ආරක්ෂිතව ලැබුණු බව තහවුරු කළ විට පමණි. | பாதுகாப்பாகப் பெறப்பட்டதை மையம் உறுதிசெய்தால் மட்டுமே புள்ளிகள் வழங்கப்படும். |
| `community.rules.guards.league` | The team league uses on-time rate per active member, not totals, and needs 3 missions to count. | කණ්ඩායම් ලීගය එකතුව නොව සක්‍රිය සාමාජිකයෙකුට නියමිත වේලාවට අනුපාතය භාවිත කරයි, ගණන් ගැනීමට මෙහෙයුම් 3ක් අවශ්‍යයි. | அணி லீக் மொத்தத்தை அல்ல, செயலில் உள்ள உறுப்பினருக்கான சரியான நேர விகிதத்தைப் பயன்படுத்துகிறது; கணக்கிட 3 பணிகள் தேவை. |
| `community.rules.guards.rejection` | Food rejected at the Point earns 0 points for everyone. | ස්ථානයේදී ප්‍රතික්ෂේප කළ ආහාර සැමට ලකුණු 0යි. | மையத்தில் நிராகரிக்கப்பட்ட உணவு அனைவருக்கும் 0 புள்ளிகள். |
| `community.rules.guardsTitle` | Rules that keep it fair | සාධාරණත්වය රකින නීති | நியாயத்தைக் காக்கும் விதிகள் |
| `community.rules.never.declining` | Declining an offer costs nothing. Saying no is always fine. | යෝජනාවක් ප්‍රතික්ෂේප කිරීමට කිසිවක් වැය නොවේ. නැහැ කීම සැමවිටම හරි. | வாய்ப்பை மறுப்பதற்கு எந்த இழப்பும் இல்லை. இல்லை என்று சொல்வது எப்போதும் சரி. |
| `community.rules.never.kg` | Kilograms donated. Weight is never counted. | පරිත්‍යාග කළ කිලෝග්‍රෑම්. බර කිසිදා ගණන් නොකෙරේ. | நன்கொடை செய்த கிலோகிராம். எடை ஒருபோதும் எண்ணப்படாது. |
| `community.rules.never.listing` | Just listing food. Nothing counts until it reaches people safely. | ආහාර ලැයිස්තුගත කිරීම පමණක්. ආරක්ෂිතව මිනිසුන් වෙත ළඟා වන තුරු කිසිවක් ගණන් නොවේ. | உணவைப் பட்டியலிடுவது மட்டும். பாதுகாப்பாக மக்களை அடையும் வரை எதுவும் கணக்கில் வராது. |
| `community.rules.never.receiving` | Receiving food. People who eat at a Dansal Point are never scored, ranked or named. | ආහාර ලැබීම. දන්සල් ස්ථානයක ආහාර ගන්නා අය කිසිදා ලකුණු කරනු, ශ්‍රේණිගත කරනු හෝ නම් කරනු නොලැබේ. | உணவு பெறுதல். தன்சல் மையத்தில் உண்பவர்கள் ஒருபோதும் மதிப்பிடப்படுவதில்லை, தரவரிசைப்படுத்தப்படுவதில்லை, பெயரிடப்படுவதில்லை. |
| `community.rules.neverTitle` | What never earns points | කිසිදා ලකුණු නොලැබෙන්නේ කුමකටද | எதற்கு ஒருபோதும் புள்ளிகள் இல்லை |
| `community.rules.recipients` | Recipients never need an account and are never part of points, badges or leagues. | ලබන්නන්ට කිසිදා ගිණුමක් අවශ්‍ය නැති අතර ලකුණු, ලාංඡන හෝ ලීගවල කොටසක් නොවේ. | பெறுநர்களுக்கு ஒருபோதும் கணக்கு தேவையில்லை, அவர்கள் புள்ளிகள், பதக்கங்கள் அல்லது லீக்குகளின் பகுதியல்ல. |
| `community.rules.title` | How points work | ලකුණු ක්‍රියා කරන ආකාරය | புள்ளிகள் எப்படி வேலை செய்கின்றன |
| `community.shared.streak` | {name}: {count} kept promises in a row (shared by choice) | {name}: පිළිවෙළින් රැකි පොරොන්දු {count} (කැමැත්තෙන් බෙදාගත්) | {name}: தொடர்ச்சியாக {count} காத்த வாக்குறுதிகள் (விருப்பப்படி பகிரப்பட்டது) |
| `community.shared.title` | Shared streaks · {team} | බෙදාගත් පෙළ · {team} | பகிரப்பட்ட தொடர்கள் · {team} |
| `community.title` | Community | ප්‍රජාව | சமூகம் |

## data

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `data.allergens.dairy` | Dairy | කිරි නිෂ්පාදන | பால் பொருட்கள் |
| `data.allergens.egg` | Egg | බිත්තර | முட்டை |
| `data.allergens.gluten` | Gluten | ග්ලූටන් | குளூட்டன் |
| `data.allergens.nuts` | Nuts | ඇට වර්ග | கொட்டைகள் |
| `data.allergens.seafood` | Seafood | මුහුදු ආහාර | கடல் உணவு |
| `data.badges.clockBeater.description` | 5 deliveries confirmed with 30+ minutes left on the Safety Clock. | ආරක්ෂිත ඔරලෝසුවේ මිනිත්තු 30+ ඉතිරිව තහවුරු කළ බෙදාහැරීම් 5ක්. | பாதுகாப்புக் கடிகாரத்தில் 30+ நிமிடங்கள் மீதமிருக்க உறுதிசெய்யப்பட்ட 5 விநியோகங்கள். |
| `data.badges.clockBeater.name` | Clock Beater | ඔරලෝසුව පරදවන්නා | கடிகாரத்தை வென்றவர் |
| `data.badges.coldChainKeeper.description` | 5 handovers with every checklist item ticked. | සියලු පිරික්සුම් ලකුණු කළ භාරදීම් 5ක්. | எல்லா சரிபார்ப்பு உருப்படிகளும் குறிக்கப்பட்ட 5 கையளிப்புகள். |
| `data.badges.coldChainKeeper.name` | Cold-Chain Keeper | සීතල දාම රකින්නා | குளிர் சங்கிலி காப்பாளர் |
| `data.badges.safeStarter.description` | Pass the 5-question food-safety quiz. | ප්‍රශ්න 5ක ආහාර ආරක්ෂණ ප්‍රශ්නාවලිය සමත් වන්න. | 5 கேள்வி உணவுப் பாதுகாப்பு வினாடி வினாவில் தேர்ச்சி பெறுங்கள். |
| `data.badges.safeStarter.name` | Safe Starter | ආරක්ෂිත ආරම්භය | பாதுகாப்பான தொடக்கம் |
| `data.badges.zeroWasteWeek.description` | Surplus rescued and confirmed safe on 5 days in one week. | එක් සතියක දින 5ක අතිරික්තය බේරා ආරක්ෂිත බව තහවුරු විය. | ஒரு வாரத்தில் 5 நாட்கள் உபரி மீட்கப்பட்டு பாதுகாப்பானது என உறுதிசெய்யப்பட்டது. |
| `data.badges.zeroWasteWeek.name` | Zero-Waste Week | අපතේ නොයන සතිය | வீணாகாத வாரம் |
| `data.diet.contains_egg` | Contains egg | බිත්තර අඩංගුයි | முட்டை உள்ளது |
| `data.diet.halal` | Halal | හලාල් | ஹலால் |
| `data.diet.no_beef` | No beef | හරක් මස් නැත | மாட்டிறைச்சி இல்லை |
| `data.diet.vegetarian` | Vegetarian | නිර්මාංශ | சைவம் |
| `data.foodItems.bread` | Bread | පාන් | பாண் |
| `data.foodItems.buns` | Buns | බනිස් | பன் |
| `data.foodItems.cake` | Cake | කේක් | கேக் |
| `data.foodItems.chicken_curry` | Chicken curry | කුකුළු මස් ව්‍යංජනය | கோழிக் கறி |
| `data.foodItems.dhal` | Dhal curry | පරිප්පු ව්‍යංජනය | பருப்புக் கறி |
| `data.foodItems.fried_rice` | Fried rice | ෆ්‍රයිඩ් රයිස් | பிரைட் ரைஸ் |
| `data.foodItems.kottu` | Kottu | කොත්තු | கொத்து |
| `data.foodItems.rice_curry` | Rice & curry | බත් සහ ව්‍යංජන | சோறும் கறியும் |
| `data.foodItems.short_eats` | Short eats | කෙටි කෑම | சிற்றுண்டிகள் |
| `data.foodItems.string_hoppers` | String hoppers | ඉඳිආප්ප | இடியாப்பம் |
| `data.listings.biryani` | Chicken biryani with egg | බිත්තර සමඟ චිකන් බුරියානි | முட்டையுடன் கோழி பிரியாணி |
| `data.listings.buns` | Fish buns and tea buns | මාළු බනිස් සහ තේ බනිස් | மீன் பன் மற்றும் டீ பன் |
| `data.listings.kottu` | Chicken kottu | චිකන් කොත්තු | கோழி கொத்து |
| `data.listings.rawFish` | Raw fish (uncooked) | අමු මාළු (නොපිසූ) | பச்சை மீன் (சமைக்காதது) |
| `data.listings.rice` | Vegetable rice and curry | එළවළු බත් සහ කරි | காய்கறி சோறு மற்றும் கறி |
| `data.listings.stringHoppers` | String hoppers and dhal curry | ඉඳිආප්ප සහ පරිප්පු කරි | இடியப்பம் மற்றும் பருப்புக் கறி |
| `data.missions.galleRoadLate.description` | Cover late-night kottu shops between Ratmalana and Mount Lavinia. | රත්මලාන සහ ගල්කිස්ස අතර රාත්‍රී කොත්තු කඩ ආවරණය කරන්න. | இரத்மலானை மற்றும் கல்கிசை இடையே இரவு கொத்துக் கடைகளைக் கவனிக்கவும். |
| `data.missions.galleRoadLate.title` | Galle Road late shift | ගාලු පාර රාත්‍රී මුර | காலி வீதி இரவுப் பணி |
| `data.missions.katubeddaFridays.description` | Collect from campus-area kitchens when they close on Friday evenings. | සිකුරාදා සවස වසා දමන විට කැම්පස් ආශ්‍රිත කුස්සිවලින් එකතු කරන්න. | வெள்ளி மாலை மூடும்போது வளாகப் பகுதி சமையலறைகளிலிருந்து சேகரிக்கவும். |
| `data.missions.katubeddaFridays.title` | Katubedda Friday closings | කටුබැද්ද සිකුරාදා වසා දැමීම් | கட்டுபெத்த வெள்ளிக்கிழமை மூடல்கள் |
| `data.storage.hot_held` | Hot-held | උණුසුම්ව තබා ඇත | சூடாக வைக்கப்பட்டது |
| `data.storage.refrigerated` | Refrigerated | ශීතකරණයේ | குளிரூட்டப்பட்டது |
| `data.storage.room_temp` | Room temperature | කාමර උෂ්ණත්වය | அறை வெப்பநிலை |
| `data.storageHint.hot_held` | Kept above 60 °C · safe for 4 hours | 60 °C ට වැඩියෙන් · පැය 4ක් ආරක්ෂිතයි | 60 °C க்கு மேல் · 4 மணி நேரம் பாதுகாப்பானது |
| `data.storageHint.refrigerated` | Kept below 5 °C · safe for 24 hours | 5 °C ට අඩුවෙන් · පැය 24ක් ආරක්ෂිතයි | 5 °C க்குக் கீழ் · 24 மணி நேரம் பாதுகாப்பானது |
| `data.storageHint.room_temp` | Safe for 2 hours | පැය 2ක් ආරක්ෂිතයි | 2 மணி நேரம் பாதுகாப்பானது |
| `data.weekdayPlural.0` | Sundays | ඉරිදා දිනවල | ஞாயிறுகளில் |
| `data.weekdayPlural.1` | Mondays | සඳුදා දිනවල | திங்கள்களில் |
| `data.weekdayPlural.2` | Tuesdays | අඟහරුවාදා දිනවල | செவ்வாய்களில் |
| `data.weekdayPlural.3` | Wednesdays | බදාදා දිනවල | புதன்களில் |
| `data.weekdayPlural.4` | Thursdays | බ්‍රහස්පතින්දා දිනවල | வியாழன்களில் |
| `data.weekdayPlural.5` | Fridays | සිකුරාදා දිනවල | வெள்ளிகளில் |
| `data.weekdayPlural.6` | Saturdays | සෙනසුරාදා දිනවල | சனிக்கிழமைகளில் |
| `data.weekdayShort.0` | Sun | ඉරි | ஞா |
| `data.weekdayShort.1` | Mon | සඳු | தி |
| `data.weekdayShort.2` | Tue | අඟ | செ |
| `data.weekdayShort.3` | Wed | බදා | பு |
| `data.weekdayShort.4` | Thu | බ්‍රහ | வி |
| `data.weekdayShort.5` | Fri | සිකු | வெ |
| `data.weekdayShort.6` | Sat | සෙන | ச |

## demo

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `demo.backHome` | Back to the home page | මුල් පිටුවට ආපසු | முகப்புப் பக்கத்திற்குத் திரும்பு |
| `demo.description` | Follow one donation from listing to match, collection and impact. The guided walkthrough is built in a later step. | එක් පරිත්‍යාගයක් ලැයිස්තුගත කිරීමේ සිට ගැළපීම, රැගෙන යාම සහ බලපෑම දක්වා අනුගමනය කරන්න. මඟ පෙන්වන ගමන පසු පියවරකදී ගොඩනැගේ. | ஒரு நன்கொடையைப் பட்டியலிடுவதிலிருந்து பொருத்தம், சேகரிப்பு மற்றும் தாக்கம் வரை பின்தொடருங்கள். வழிகாட்டப்பட்ட பயணம் பிந்தைய கட்டத்தில் உருவாக்கப்படும். |
| `demo.title` | Guided demo | මඟ පෙන්වන ආදර්ශනය | வழிகாட்டப்பட்ட காட்சி |

## demoClock

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `demoClock.collapse` | Hide demo clock controls | ආදර්ශන ඔරලෝසු පාලක සඟවන්න | டெமோ கடிகாரக் கட்டுப்பாடுகளை மறை |
| `demoClock.hint` | Moves time for the whole demo. Safety Clocks follow it. | මුළු ආදර්ශනයේම වේලාව ගෙන යයි. ආරක්ෂක ඔරලෝසු එය අනුගමනය කරයි. | முழு டெமோவின் நேரத்தையும் நகர்த்துகிறது. பாதுகாப்புக் கடிகாரங்கள் அதைப் பின்பற்றும். |
| `demoClock.jumped` | Demo time is now {time} | ආදර්ශන වේලාව දැන් {time} | டெமோ நேரம் இப்போது {time} |
| `demoClock.open` | Open the demo clock | ආදර්ශන ඔරලෝසුව විවෘත කරන්න | டெமோ கடிகாரத்தைத் திற |
| `demoClock.pause` | Pause | විරාමය | இடைநிறுத்து |
| `demoClock.paused` | Paused | විරාම කර ඇත | இடைநிறுத்தப்பட்டது |
| `demoClock.pill` | Demo {time} | ආදර්ශනය {time} | டெமோ {time} |
| `demoClock.play` | Play | ධාවනය | இயக்கு |
| `demoClock.plus15` | +15 min | +විනාඩි 15 | +15 நிமி |
| `demoClock.plus1h` | +1 h | +පැය 1 | +1 மணி |
| `demoClock.reset` | Back to 8:00 pm | රාත්‍රී 8:00 ට ආපසු | இரவு 8:00 க்குத் திரும்பு |
| `demoClock.running` | Running at real speed | සැබෑ වේගයෙන් ධාවනය වේ | உண்மையான வேகத்தில் இயங்குகிறது |
| `demoClock.title` | Demo clock | ආදර්ශන ඔරලෝසුව | டெமோ கடிகாரம் |

## designSystem

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `designSystem.badges.ai` | AI label | AI ලේබලය | AI லேபிள் |
| `designSystem.badges.base` | Base badge variants | මූලික ලාංඡන ප්‍රභේද | அடிப்படைப் பதக்க வகைகள் |
| `designSystem.badges.description` | Status always pairs an icon with a word. Colour is never the only signal. | තත්ත්වය සැමවිටම අයිකනයක් වචනයක් සමඟ යුගල කරයි. වර්ණය කිසිවිටෙක එකම සංඥාව නොවේ. | நிலை எப்போதும் ஐகானையும் சொல்லையும் இணைக்கிறது. வண்ணம் மட்டுமே ஒருபோதும் குறியீடாக இருக்காது. |
| `designSystem.badges.status` | Rescue status | බේරා ගැනීමේ තත්ත්වය | மீட்பு நிலை |
| `designSystem.badges.title` | Badges | ලාංඡන | பதக்கங்கள் |
| `designSystem.badges.variant.default` | Default | සාමාන්‍ය | இயல்பு |
| `designSystem.badges.variant.destructive` | Destructive | විනාශකාරී | அழிக்கும் |
| `designSystem.badges.variant.outline` | Outline | දාර සහිත | கோட்டுரு |
| `designSystem.badges.variant.secondary` | Secondary | ද්විතීයික | இரண்டாம் நிலை |
| `designSystem.buttons.add` | Add listing | ලැයිස්තුවක් එක් කරන්න | பட்டியலைச் சேர் |
| `designSystem.buttons.description` | Every size is at least 44px tall. Press Tab to move through them and see the focus ring. | සෑම ප්‍රමාණයක්ම අවම වශයෙන් 44px උසයි. ඒවා හරහා යාමට සහ නාභිගත වළල්ල දැකීමට Tab ඔබන්න. | ஒவ்வொரு அளவும் குறைந்தது 44px உயரம். அவற்றின் வழியே நகரவும் கவன வளையத்தைப் பார்க்கவும் Tab ஐ அழுத்தவும். |
| `designSystem.buttons.disabled` | Disabled | අක්‍රිය | முடக்கப்பட்டது |
| `designSystem.buttons.iconFirst` | icon + label | අයිකනය + ලේබලය | ஐகான் + லேபிள் |
| `designSystem.buttons.iconLast` | label + icon | ලේබලය + අයිකනය | லேபிள் + ஐகான் |
| `designSystem.buttons.icons` | Icon buttons | අයිකන බොත්තම් | ஐகான் பொத்தான்கள் |
| `designSystem.buttons.next` | Next step | ඊළඟ පියවර | அடுத்த படி |
| `designSystem.buttons.settings` | Settings | සැකසුම් | அமைப்புகள் |
| `designSystem.buttons.size.default` | Default | සාමාන්‍ය | இயல்பு |
| `designSystem.buttons.size.lg` | Large | විශාල | பெரியது |
| `designSystem.buttons.size.sm` | Small | කුඩා | சிறியது |
| `designSystem.buttons.size.xs` | Extra small | ඉතා කුඩා | மிகச் சிறியது |
| `designSystem.buttons.sizes` | Sizes | ප්‍රමාණ | அளவுகள் |
| `designSystem.buttons.states` | States | තත්ත්ව | நிலைகள் |
| `designSystem.buttons.title` | Buttons | බොත්තම් | பொத்தான்கள் |
| `designSystem.buttons.variant.default` | Primary | ප්‍රධාන | முதன்மை |
| `designSystem.buttons.variant.destructive` | Destructive | විනාශකාරී | அழிக்கும் |
| `designSystem.buttons.variant.ghost` | Ghost | විනිවිද | மங்கலான |
| `designSystem.buttons.variant.link` | Link | සබැඳිය | இணைப்பு |
| `designSystem.buttons.variant.outline` | Outline | දාර සහිත | கோட்டுரு |
| `designSystem.buttons.variant.secondary` | Secondary | ද්විතීයික | இரண்டாம் நிலை |
| `designSystem.buttons.variants` | Variants | ප්‍රභේද | வகைகள் |
| `designSystem.buttons.withIcon` | List food | ආහාර ලැයිස්තුගත කරන්න | உணவைப் பட்டியலிடு |
| `designSystem.cards.description` | Section headers, stat tiles, cards and empty states. | කොටස් ශීර්ෂ, සංඛ්‍යා ටයිල්, කාඩ්පත් සහ හිස් තත්ත්ව. | பகுதித் தலைப்புகள், புள்ளிவிவர ஓடுகள், அட்டைகள், வெற்று நிலைகள். |
| `designSystem.cards.emptyAction` | Change route | මාර්ගය වෙනස් කරන්න | வழியை மாற்று |
| `designSystem.cards.emptyBody` | We'll let you know when food is listed between Katubedda and Dehiwala. | Katubedda සහ Dehiwala අතර ආහාර ලැයිස්තුගත කළ විට අපි ඔබට දන්වන්නෙමු. | Katubedda, Dehiwala இடையே உணவு பட்டியலிடப்பட்டதும் தெரிவிப்போம். |
| `designSystem.cards.emptyTitle` | No missions on your route yet | ඔබේ මාර්ගයේ තවම මෙහෙයුම් නැත | உங்கள் வழியில் இன்னும் பணிகள் இல்லை |
| `designSystem.cards.listingAction` | View details | විස්තර බලන්න | விவரங்களைப் பார் |
| `designSystem.cards.listingBody` | Suggested for Hashini: on her Katubedda → Dehiwala route, 4 minutes off course. | Hashini සඳහා යෝජිතයි: ඇයගේ Katubedda → Dehiwala මාර්ගයේ, මිනිත්තු 4 ක අමතර ගමනක්. | Hashini க்குப் பரிந்துரை: அவரது Katubedda → Dehiwala வழியில், 4 நிமிட மாற்றுப் பாதை. |
| `designSystem.cards.listingTitle` | Rice and curry, 20 portions | බත් සහ කරි, කොටස් 20 | சோறும் கறியும், 20 பங்குகள் |
| `designSystem.cards.sectionAction` | See all | සියල්ල බලන්න | அனைத்தையும் பார் |
| `designSystem.cards.sectionDescription` | A section header with an optional action. | විකල්ප ක්‍රියාවක් සහිත කොටස් ශීර්ෂයක්. | விருப்பச் செயலுடன் கூடிய பகுதித் தலைப்பு. |
| `designSystem.cards.sectionTitle` | Today at St. Anne's Hall | අද St. Anne's Hall හි | இன்று St. Anne's Hall இல் |
| `designSystem.cards.statCo2` | CO₂e avoided this week | මෙම සතියේ වළක්වාගත් CO₂e | இந்த வாரம் தவிர்த்த CO₂e |
| `designSystem.cards.statCo2Note` | Based on average emissions for cooked rice. | පිසූ බත් සඳහා සාමාන්‍ය විමෝචන මත පදනම්ව. | சமைத்த சோற்றின் சராசரி உமிழ்வின் அடிப்படையில். |
| `designSystem.cards.statMeals` | Meals served at the Point | ස්ථානයේ බෙදූ ආහාර වේල් | மையத்தில் பரிமாறிய உணவுகள் |
| `designSystem.cards.statOnTime` | On-time pickups | වෙලාවට කළ එකතු කිරීම් | நேரத்தில் எடுத்தவை |
| `designSystem.cards.title` | Cards and layout | කාඩ්පත් සහ පිරිසැලසුම | அட்டைகள், தளவமைப்பு |
| `designSystem.colours.decorative` | Decorative dividers only | අලංකාර බෙදුම් රේඛා පමණි | அலங்காரப் பிரிப்புக் கோடுகள் மட்டும் |
| `designSystem.colours.description` | Hex is converted from the OKLCH tokens in globals.css. The ratio is the text colour on its surface: 4.5:1 is the AA minimum for body text, 3:1 for large text and UI parts. | Hex අගය globals.css හි OKLCH ටෝකන වලින් පරිවර්තනය කර ඇත. අනුපාතය යනු එහි පෘෂ්ඨය මත පෙළ වර්ණයයි: ප්‍රධාන පෙළ සඳහා AA අවම 4.5:1, විශාල පෙළ සහ UI කොටස් සඳහා 3:1. | Hex மதிப்பு globals.css இலுள்ள OKLCH டோக்கன்களிலிருந்து மாற்றப்பட்டது. விகிதம் என்பது அதன் மேற்பரப்பில் உரை வண்ணம்: சாதாரண உரைக்கு AA குறைந்தபட்சம் 4.5:1, பெரிய உரை, UI பகுதிகளுக்கு 3:1. |
| `designSystem.colours.groups.brand` | Brand and surfaces | සන්නාමය සහ පෘෂ්ඨ | பிராண்ட், மேற்பரப்புகள் |
| `designSystem.colours.groups.charts` | Charts | ප්‍රස්තාර | வரைபடங்கள் |
| `designSystem.colours.groups.lines` | Lines and focus | රේඛා සහ නාභිගත කිරීම | கோடுகள், கவனம் |
| `designSystem.colours.groups.status` | Status | තත්ත්වය | நிலை |
| `designSystem.colours.measuring` | Measuring… | මනිමින්… | அளவிடுகிறது… |
| `designSystem.colours.onSurface` | Text on surface | පෘෂ්ඨය මත පෙළ | மேற்பரப்பில் உரை |
| `designSystem.colours.surface` | Surface | පෘෂ්ඨය | மேற்பரப்பு |
| `designSystem.colours.text` | Text | පෙළ | உரை |
| `designSystem.colours.title` | Colour | වර්ණ | வண்ணம் |
| `designSystem.colours.uiFail` | Below 3:1 | 3:1 ට අඩුයි | 3:1 க்குக் கீழ் |
| `designSystem.colours.uiPass` | Meets 3:1 for UI | UI සඳහා 3:1 සපුරයි | UI க்கு 3:1 பூர்த்தி |
| `designSystem.colours.vsBackground` | Against background | පසුබිමට එරෙහිව | பின்னணிக்கு எதிராக |
| `designSystem.colours.wcag.AA Large` | AA large | AA විශාල | AA பெரியது |
| `designSystem.colours.wcag.Fail` | Below AA | AA ට අඩුයි | AA க்குக் கீழ் |
| `designSystem.forms.allergens` | Allergens | අසාත්මිකතා | ஒவ்வாமைப் பொருட்கள் |
| `designSystem.forms.businessName` | Business name | ව්‍යාපාරයේ නම | வணிகத்தின் பெயர் |
| `designSystem.forms.businessNameError` | Enter your business name | ඔබේ ව්‍යාපාරයේ නම ඇතුළත් කරන්න | உங்கள் வணிகத்தின் பெயரை உள்ளிடவும் |
| `designSystem.forms.businessNamePlaceholder` | e.g. Sunrise Bakery | උදා. Sunrise Bakery | எ.கா. Sunrise Bakery |
| `designSystem.forms.dairy` | Contains dairy | කිරි නිෂ්පාදන අඩංගුයි | பால் பொருட்கள் உள்ளன |
| `designSystem.forms.description` | Inputs are 44px tall with 16px text, so phones don't zoom in. Checkboxes, radios and switches have a 44px tap area around them. | ආදාන 44px උස සහ 16px පෙළ ඇති නිසා දුරකථන විශාලනය නොකරයි. පිරික්සුම් කොටු, රේඩියෝ සහ ස්විච වටා 44px තට්ටු ප්‍රදේශයක් ඇත. | உள்ளீடுகள் 44px உயரம், 16px உரை, எனவே தொலைபேசிகள் பெரிதாக்காது. தேர்வுப்பெட்டிகள், ரேடியோக்கள், சுவிட்சுகளைச் சுற்றி 44px தொடு பகுதி உள்ளது. |
| `designSystem.forms.notes` | Notes for the volunteer | ස්වේච්ඡා සේවකයාට සටහන් | தன்னார்வலருக்கான குறிப்புகள் |
| `designSystem.forms.notesPlaceholder` | e.g. Ask for Ruwan at the back door | උදා. පිටුපස දොරෙන් Ruwan ගැන අසන්න | எ.கா. பின் கதவில் Ruwan ஐக் கேளுங்கள் |
| `designSystem.forms.nuts` | Contains nuts | ඇට වර්ග අඩංගුයි | கொட்டைகள் உள்ளன |
| `designSystem.forms.pickup` | Pickup window | එකතු කිරීමේ කාලය | எடுக்கும் நேரம் |
| `designSystem.forms.pickupOptions.hour` | Within 1 hour | පැයක් ඇතුළත | 1 மணி நேரத்திற்குள் |
| `designSystem.forms.pickupOptions.now` | Now | දැන් | இப்போது |
| `designSystem.forms.pickupOptions.thirty` | Within 30 minutes | මිනිත්තු 30 ක් ඇතුළත | 30 நிமிடங்களுக்குள் |
| `designSystem.forms.storage` | How is the food stored? | ආහාර ගබඩා කර ඇත්තේ කෙසේද? | உணவு எப்படிச் சேமிக்கப்பட்டுள்ளது? |
| `designSystem.forms.storageOptions.chilled` | Chilled, below 5 °C | සිසිල්ව, 5 °C ට අඩු | குளிர்ச்சியாக, 5 °C க்குக் கீழ் |
| `designSystem.forms.storageOptions.hot` | Kept hot, above 63 °C | උණුසුම්ව, 63 °C ට වැඩි | சூடாக, 63 °C க்கு மேல் |
| `designSystem.forms.storageOptions.room` | Room temperature (2 h window) | කාමර උෂ්ණත්වය (පැය 2 කාලය) | அறை வெப்பநிலை (2 மணி நேரம்) |
| `designSystem.forms.storagePlaceholder` | Choose storage | ගබඩා කිරීම තෝරන්න | சேமிப்பைத் தேர்ந்தெடுக்கவும் |
| `designSystem.forms.title` | Form controls | පෝරම පාලන | படிவக் கட்டுப்பாடுகள் |
| `designSystem.forms.voiceReminders` | Voice-note reminders | හඬ සටහන් සිහිකැඳවීම් | குரல் குறிப்பு நினைவூட்டல்கள் |
| `designSystem.intro` | Tokens, type and components for the Daily Dansal prototype. Colour values and contrast ratios are read live from the page, so switch modes to re-check them. | Daily Dansal මූලාකෘතිය සඳහා ටෝකන, අකුරු සහ සංරචක. වර්ණ අගයන් සහ වෙනස අනුපාත පිටුවෙන් සජීවීව කියවේ, එබැවින් නැවත පරීක්ෂා කිරීමට ප්‍රකාර මාරු කරන්න. | Daily Dansal முன்மாதிரிக்கான டோக்கன்கள், எழுத்துரு, கூறுகள். வண்ண மதிப்புகளும் வேறுபாட்டு விகிதங்களும் பக்கத்திலிருந்து நேரடியாகப் படிக்கப்படுகின்றன; மீண்டும் சரிபார்க்கப் பயன்முறையை மாற்றவும். |
| `designSystem.layout.appShellBody` | Every role workspace renders inside AppShell. Each role passes its own navigation items as props. | සෑම භූමිකා වැඩ අවකාශයක්ම AppShell තුළ පෙන්වයි. සෑම භූමිකාවක්ම තමන්ගේම සංචාලන අයිතම props ලෙස ලබා දෙයි. | ஒவ்வொரு பாத்திரப் பணியிடமும் AppShell க்குள் காட்டப்படும். ஒவ்வொரு பாத்திரமும் தனது வழிசெலுத்தல் உருப்படிகளை props ஆகக் கொடுக்கும். |
| `designSystem.layout.appShellDesktop` | 1024px and up: full sidebar with labels, plus the top bar. | 1024px සහ ඉහළ: ලේබල සහිත සම්පූර්ණ පැති තීරුව සහ ඉහළ තීරුව. | 1024px மற்றும் மேல்: லேபிள்களுடன் முழுப் பக்கப்பட்டி, மேல் பட்டி. |
| `designSystem.layout.appShellLive` | Open a live workspace | සජීවී වැඩ අවකාශයක් විවෘත කරන්න | நேரடிப் பணியிடத்தைத் திற |
| `designSystem.layout.appShellMobile` | Below 768px: top bar and bottom navigation. "More" opens the full menu as a sheet. | 768px ට අඩු: ඉහළ තීරුව සහ පහළ සංචාලනය. "තවත්" සම්පූර්ණ මෙනුව පත්‍රයක් ලෙස විවෘත කරයි. | 768px க்குக் கீழ்: மேல் பட்டி, கீழ் வழிசெலுத்தல். "மேலும்" முழு மெனுவைத் தாளாகத் திறக்கும். |
| `designSystem.layout.appShellTablet` | 768–1023px: sidebar collapsed to an icon rail, with labels as tooltips. It can be expanded. | 768–1023px: පැති තීරුව අයිකන තීරුවකට හකුළා ඇත, ලේබල ඉඟි ලෙස. එය විහිදුවිය හැක. | 768–1023px: பக்கப்பட்டி ஐகான் வரிசையாகச் சுருங்கும், லேபிள்கள் குறிப்புகளாக. விரிவாக்கலாம். |
| `designSystem.layout.breakpointDesktop` | Desktop | ඩෙස්ක්ටොප් | டெஸ்க்டாப் |
| `designSystem.layout.breakpointMobile` | Mobile | ජංගම | கைபேசி |
| `designSystem.layout.breakpointTablet` | Tablet | ටැබ්ලට් | டேப்லெட் |
| `designSystem.layout.colDonor` | Donor | පරිත්‍යාගශීලියා | நன்கொடையாளர் |
| `designSystem.layout.colFood` | Food | ආහාර | உணவு |
| `designSystem.layout.colSafeUntil` | Safe until | ආරක්ෂිත වේලාව | பாதுகாப்பான நேரம் வரை |
| `designSystem.layout.colStatus` | Status | තත්ත්වය | நிலை |
| `designSystem.layout.description` | A real responsive web app, never a phone mock-up. Write styles for 360px first, then add md (768px) and lg (1024px) changes. Resize this window to see each pattern switch. | සැබෑ ප්‍රතිචාරාත්මක වෙබ් යෙදුමක්, කිසිවිටෙක දුරකථන අනුරුවක් නොවේ. මුලින්ම 360px සඳහා මෝස්තර ලියන්න, ඉන්පසු md (768px) සහ lg (1024px) වෙනස්කම් එක් කරන්න. එක් එක් රටාව මාරු වන ආකාරය දැකීමට මෙම කවුළුවේ ප්‍රමාණය වෙනස් කරන්න. | உண்மையான பதிலளிக்கும் வலைச் செயலி, ஒருபோதும் தொலைபேசி மாதிரி அல்ல. முதலில் 360px க்கு வடிவமைத்து, பின் md (768px), lg (1024px) மாற்றங்களைச் சேர்க்கவும். ஒவ்வொரு முறையும் மாறுவதைப் பார்க்க இந்தச் சாளரத்தின் அளவை மாற்றவும். |
| `designSystem.layout.dialogBody` | One component, same props: a bottom sheet (Drawer) below 768px and a centred Dialog from 768px. | එක් සංරචකයක්, එකම props: 768px ට අඩු පහළ පත්‍රයක් (Drawer) සහ 768px සිට මැද Dialog එකක්. | ஒரே கூறு, அதே props: 768px க்குக் கீழ் கீழ்த்தாள் (Drawer), 768px முதல் மைய Dialog. |
| `designSystem.layout.dialogCancel` | Cancel | අවලංගු කරන්න | ரத்து செய் |
| `designSystem.layout.dialogConfirm` | Confirm pickup | එකතු කිරීම තහවුරු කරන්න | எடுப்பை உறுதிசெய் |
| `designSystem.layout.dialogConfirmed` | Pickup confirmed (example only). | එකතු කිරීම තහවුරුයි (උදාහරණයක් පමණි). | எடுப்பு உறுதிசெய்யப்பட்டது (எடுத்துக்காட்டு மட்டும்). |
| `designSystem.layout.dialogExampleBody` | Bring an insulated bag. The host checks the food on arrival. | තාප පරිවාරක බෑගයක් ගෙනෙන්න. සත්කාරකයා පැමිණි විට ආහාර පරීක්ෂා කරයි. | வெப்பம் காக்கும் பையைக் கொண்டுவாருங்கள். வந்ததும் மையம் உணவைச் சரிபார்க்கும். |
| `designSystem.layout.dialogExampleDescription` | Sunrise Bakery · Rice and curry, 40 portions. Safe until 9:30 pm. | Sunrise Bakery · බත් සහ කරි, කොටස් 40. රාත්‍රී 9:30 දක්වා ආරක්ෂිතයි. | Sunrise Bakery · சோறும் கறியும், 40 பங்குகள். இரவு 9:30 வரை பாதுகாப்பானது. |
| `designSystem.layout.dialogExampleTitle` | Confirm pickup | එකතු කිරීම තහවුරු කරන්න | எடுப்பை உறுதிசெய் |
| `designSystem.layout.dialogOpen` | Open example | උදාහරණය විවෘත කරන්න | எடுத்துக்காட்டைத் திற |
| `designSystem.layout.pageContainerBody` | Centres page content and adds the standard gutters (16px, 24px from 640px, 32px from 1024px). Widths: narrow (max-w-3xl), default (max-w-6xl), wide (max-w-7xl). | පිටු අන්තර්ගතය මැදට ගෙන සම්මත මායිම් එක් කරයි (16px, 640px සිට 24px, 1024px සිට 32px). පළල: narrow (max-w-3xl), default (max-w-6xl), wide (max-w-7xl). | பக்க உள்ளடக்கத்தை மையப்படுத்தி நிலையான ஓரங்களைச் சேர்க்கும் (16px, 640px முதல் 24px, 1024px முதல் 32px). அகலங்கள்: narrow (max-w-3xl), default (max-w-6xl), wide (max-w-7xl). |
| `designSystem.layout.pageContainerDefault` | default · most pages | default · බොහෝ පිටු | default · பெரும்பாலான பக்கங்கள் |
| `designSystem.layout.pageContainerNarrow` | narrow · forms and reading | narrow · පෝරම සහ කියවීම | narrow · படிவங்கள், வாசிப்பு |
| `designSystem.layout.pageContainerWide` | wide · dense dashboards | wide · ඝන උපකරණ පුවරු | wide · அடர்த்தியான டாஷ்போர்டுகள் |
| `designSystem.layout.sampleBread` | Bread and buns · 25 portions | පාන් සහ බනිස් · කොටස් 25 | பாணும் பன்னும் · 25 பங்குகள் |
| `designSystem.layout.sampleKottu` | Vegetable kottu · 18 portions | එළවළු කොත්තු · කොටස් 18 | காய்கறி கொத்து · 18 பங்குகள் |
| `designSystem.layout.sampleRice` | Rice and curry · 40 portions | බත් සහ කරි · කොටස් 40 | சோறும் கறியும் · 40 பங்குகள் |
| `designSystem.layout.stickyBody` | The page's primary action. On mobile it sticks to the bottom of the screen, above the bottom navigation, with full-width buttons. From 768px it sits inline, right-aligned. | පිටුවේ ප්‍රධාන ක්‍රියාව. ජංගමයේ එය තිරයේ පහළට, පහළ සංචාලනයට ඉහළින්, සම්පූර්ණ පළල බොත්තම් සමඟ ඇලී පවතී. 768px සිට එය දකුණට පෙළගැසී පේළියේ පවතී. | பக்கத்தின் முதன்மைச் செயல். கைபேசியில் திரையின் கீழே, கீழ் வழிசெலுத்தலுக்கு மேலே, முழு அகலப் பொத்தான்களுடன் ஒட்டியிருக்கும். 768px முதல் வரிசையில் வலதுபுறம் இருக்கும். |
| `designSystem.layout.stickyFiller` | Form fields would go here. Scroll on a phone and the actions stay in reach. | පෝරම ක්ෂේත්‍ර මෙහි තිබෙනු ඇත. දුරකථනයක අනුචලනය කරන්න, ක්‍රියා ළඟා විය හැකිව පවතී. | படிவப் புலங்கள் இங்கே இருக்கும். தொலைபேசியில் உருட்டினாலும் செயல்கள் கைக்கெட்டும் தூரத்தில் இருக்கும். |
| `designSystem.layout.stickyPrimary` | Publish listing | ලැයිස්තුව ප්‍රකාශ කරන්න | பட்டியலை வெளியிடு |
| `designSystem.layout.stickySecondary` | Save draft | කෙටුම්පත සුරකින්න | வரைவைச் சேமி |
| `designSystem.layout.tableBody` | Lists of records are stacked cards on mobile and a table from 768px, where scanning columns helps. Wide tables scroll inside their own area, never the page. | වාර්තා ලැයිස්තු ජංගමයේ කාඩ්පත් ලෙසද, තීරු පරිලෝකනය උදව් වන 768px සිට වගුවක් ලෙසද පෙන්වයි. පළල් වගු පිටුව නොව ඒවායේම ප්‍රදේශය තුළ අනුචලනය වේ. | பதிவுப் பட்டியல்கள் கைபேசியில் அட்டைகளாகவும், நெடுவரிசைகளைப் பார்ப்பது உதவும் 768px முதல் அட்டவணையாகவும் இருக்கும். அகலமான அட்டவணைகள் பக்கம் அல்ல, தங்கள் பகுதிக்குள் உருளும். |
| `designSystem.layout.tableCaption` | Example rescues (synthetic) | උදාහරණ බේරා ගැනීම් (කෘත්‍රිම) | எடுத்துக்காட்டு மீட்புகள் (செயற்கை) |
| `designSystem.layout.tableTitle` | Cards → table | කාඩ්පත් → වගුව | அட்டைகள் → அட்டவணை |
| `designSystem.layout.title` | Layout & responsive patterns | පිරිසැලසුම සහ ප්‍රතිචාරාත්මක රටා | தளவமைப்பு, பதிலளிக்கும் முறைகள் |
| `designSystem.modes.description` | Saved on this device. They set data-text and data-contrast on the <html> element, so the whole app responds. | මෙම උපාංගයේ සුරැකේ. ඒවා <html> මූලද්‍රව්‍යයේ data-text සහ data-contrast සකසන නිසා සම්පූර්ණ යෙදුම ප්‍රතිචාර දක්වයි. | இந்தச் சாதனத்தில் சேமிக்கப்படும். அவை <html> உறுப்பில் data-text, data-contrast ஐ அமைப்பதால் முழுச் செயலியும் மாறும். |
| `designSystem.modes.title` | Accessibility modes | ප්‍රවේශ්‍යතා ප්‍රකාර | அணுகல்தன்மைப் பயன்முறைகள் |
| `designSystem.nav` | On this page | මෙම පිටුවේ | இந்தப் பக்கத்தில் |
| `designSystem.title` | Design system | නිර්මාණ පද්ධතිය | வடிவமைப்பு அமைப்பு |
| `designSystem.toasts.description` | Feedback for every success, warning and error goes through sonner. | සෑම සාර්ථකත්වයක්, අනතුරු ඇඟවීමක් සහ දෝෂයක් සඳහා ප්‍රතිචාරය sonner හරහා යයි. | ஒவ்வொரு வெற்றி, எச்சரிக்கை, பிழைக்கான பின்னூட்டமும் sonner வழியாகச் செல்லும். |
| `designSystem.toasts.error` | Error toast | දෝෂ පණිවිඩය | பிழைச் செய்தி |
| `designSystem.toasts.errorBody` | Food past its safety window can't be matched. | ආරක්ෂිත කාලය ඉක්මවූ ආහාර ගැළපිය නොහැක. | பாதுகாப்பு நேரத்தைக் கடந்த உணவைப் பொருத்த முடியாது. |
| `designSystem.toasts.errorTitle` | This listing has expired | මෙම ලැයිස්තුව කල් ඉකුත් වී ඇත | இந்தப் பட்டியல் காலாவதியாகிவிட்டது |
| `designSystem.toasts.success` | Success toast | සාර්ථක පණිවිඩය | வெற்றிச் செய்தி |
| `designSystem.toasts.successBody` | Volunteers on the Moratuwa route can see it now. | Moratuwa මාර්ගයේ ස්වේච්ඡා සේවකයින්ට දැන් එය පෙනේ. | Moratuwa வழியிலுள்ள தன்னார்வலர்கள் இப்போது பார்க்கலாம். |
| `designSystem.toasts.successTitle` | Listing published | ලැයිස්තුව ප්‍රකාශයට පත් කළා | பட்டியல் வெளியிடப்பட்டது |
| `designSystem.toasts.title` | Toasts | දැනුම්දීම් පණිවිඩ | அறிவிப்புச் செய்திகள் |
| `designSystem.toasts.warning` | Warning toast | අනතුරු ඇඟවීමේ පණිවිඩය | எச்சரிக்கைச் செய்தி |
| `designSystem.toasts.warningBody` | Hashini is 12 minutes away. Keep the food covered. | Hashini මිනිත්තු 12 ක් දුරින්. ආහාර වසා තබන්න. | Hashini 12 நிமிடத் தொலைவில். உணவை மூடி வைக்கவும். |
| `designSystem.toasts.warningTitle` | 45 minutes of safe time left | ආරක්ෂිත කාලය මිනිත්තු 45 ක් ඉතිරියි | பாதுகாப்பான நேரம் 45 நிமிடங்கள் மீதம் |
| `designSystem.type.description` | Inter for Latin text, Noto Sans Sinhala and Noto Sans Tamil for local scripts, in one font stack. 16px base, 1.5 line height. | ලතින් පෙළට Inter, දේශීය අකුරු සඳහා Noto Sans Sinhala සහ Noto Sans Tamil, එක් අකුරු පෙළක. මූලික 16px, පේළි උස 1.5. | லத்தீன் உரைக்கு Inter, உள்ளூர் எழுத்துகளுக்கு Noto Sans Sinhala, Noto Sans Tamil, ஒரே எழுத்துரு வரிசையில். அடிப்படை 16px, வரி உயரம் 1.5. |
| `designSystem.type.sample` | Fresh rice and curry, safe until 2:30 pm | නැවුම් බත් සහ කරි, ප.ව. 2:30 දක්වා ආරක්ෂිතයි | புதிய சோறும் கறியும், பிற்பகல் 2:30 வரை பாதுகாப்பானது |
| `designSystem.type.scale.body` | Body | ප්‍රධාන පෙළ | உரை |
| `designSystem.type.scale.bodyLarge` | Body large | විශාල ප්‍රධාන පෙළ | பெரிய உரை |
| `designSystem.type.scale.caption` | Caption | සිරස්තලය | தலைப்புக் குறிப்பு |
| `designSystem.type.scale.display` | Display | ප්‍රදර්ශන | காட்சி |
| `designSystem.type.scale.h1` | Heading 1 | ශීර්ෂය 1 | தலைப்பு 1 |
| `designSystem.type.scale.h2` | Heading 2 | ශීර්ෂය 2 | தலைப்பு 2 |
| `designSystem.type.scale.h3` | Heading 3 | ශීර්ෂය 3 | தலைப்பு 3 |
| `designSystem.type.scale.small` | Small | කුඩා | சிறியது |
| `designSystem.type.scripts` | Local scripts | දේශීය අකුරු | உள்ளூர் எழுத்துகள் |
| `designSystem.type.sinhala` | Sinhala | සිංහල | சிங்களம் |
| `designSystem.type.tamil` | Tamil | දෙමළ | தமிழ் |
| `designSystem.type.title` | Typography | අකුරු සැකසුම | எழுத்துருவியல் |

## donor

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `donor.dashboard.active.details` | Details | විස්තර | விவரங்கள் |
| `donor.dashboard.active.empty` | No active rescues | සක්‍රිය බේරාගැනීම් නැත | செயலில் உள்ள மீட்புகள் இல்லை |
| `donor.dashboard.active.emptyBody` | When you list surplus food, you can follow it here until it's served. | ඔබ අතිරික්ත ආහාර ලැයිස්තුගත කළ විට, ඒවා බෙදන තුරු මෙහි අනුගමනය කළ හැක. | மிகை உணவைப் பட்டியலிட்டதும், அது வழங்கப்படும் வரை இங்கே பின்தொடரலாம். |
| `donor.dashboard.active.expired` | Expired | කල් ඉකුත් | காலாவதியானது |
| `donor.dashboard.active.items` | Items | ආහාර | உணவுகள் |
| `donor.dashboard.active.minutesLeft` | {minutes} min left | විනාඩි {minutes}ක් ඉතිරියි | {minutes} நிமி மீதம் |
| `donor.dashboard.active.portions` | Portions | කොටස් | பங்குகள் |
| `donor.dashboard.active.portionsCount` | {count} portions | කොටස් {count} | {count} பங்குகள் |
| `donor.dashboard.active.safeUntil` | Safe until | ආරක්ෂිත දක්වා | பாதுகாப்பானது வரை |
| `donor.dashboard.active.status` | Status | තත්ත්වය | நிலை |
| `donor.dashboard.active.title` | Active rescues | සක්‍රිය බේරාගැනීම් | செயலில் உள்ள மீட்புகள் |
| `donor.dashboard.active.view` | View | බලන්න | பார் |
| `donor.dashboard.active.viewLabel` | View rescue: {items} | බේරාගැනීම බලන්න: {items} | மீட்பைப் பார்: {items} |
| `donor.dashboard.cta.body` | List tonight's leftovers in under a minute. A volunteer already heading your way collects them. | අද රාත්‍රී ඉතිරි ආහාර විනාඩියකට අඩු කාලයකින් ලැයිස්තුගත කරන්න. ඔබ දෙසට දැනටමත් එන ස්වේච්ඡා සේවකයෙක් ඒවා එකතු කරයි. | இன்றிரவு மீதமான உணவை ஒரு நிமிடத்திற்குள் பட்டியலிடுங்கள். ஏற்கனவே உங்கள் பக்கம் வரும் தன்னார்வலர் அதைச் சேகரிப்பார். |
| `donor.dashboard.cta.button` | List surplus food | අතිරික්ත ආහාර ලැයිස්තුගත කරන්න | மிகை உணவைப் பட்டியலிடு |
| `donor.dashboard.cta.title` | I have surplus | මට අතිරික්තයක් තිබේ | என்னிடம் மிகை உணவு உள்ளது |
| `donor.dashboard.forecast.disclaimer` | A simple average of past evenings, not a promise. List only what you actually have. | පසුගිය සන්ධ්‍යාවල සරල සාමාන්‍යයක් මිස පොරොන්දුවක් නොවේ. ඔබ සතුව ඇති දේ පමණක් ලැයිස්තුගත කරන්න. | கடந்த மாலைகளின் எளிய சராசரி, வாக்குறுதி அல்ல. உண்மையில் உள்ளதை மட்டும் பட்டியலிடுங்கள். |
| `donor.dashboard.forecast.how` | How is this calculated? | මෙය ගණනය කරන්නේ කෙසේද? | இது எப்படிக் கணக்கிடப்படுகிறது? |
| `donor.dashboard.forecast.howTitle` | How the forecast works | පුරෝකථනය ක්‍රියා කරන ආකාරය | முன்கணிப்பு எப்படிச் செயல்படுகிறது |
| `donor.dashboard.forecast.none` | Not enough history to forecast tonight yet. | අද රාත්‍රිය පුරෝකථනයට තවම ප්‍රමාණවත් ඉතිහාසයක් නැත. | இன்றிரவை முன்கணிக்கப் போதுமான வரலாறு இன்னும் இல்லை. |
| `donor.dashboard.forecast.poya` | Tonight is a poya day, so the forecast is ×1.3. | අද පෝය දිනයක් නිසා පුරෝකථනය ×1.3 කි. | இன்று போயா நாள், எனவே முன்கணிப்பு ×1.3. |
| `donor.dashboard.forecast.rainy` | Rain is expected tonight, so the forecast is ×0.8. | අද රාත්‍රී වැසි අපේක්ෂිත නිසා පුරෝකථනය ×0.8 කි. | இன்றிரவு மழை எதிர்பார்க்கப்படுகிறது, எனவே முன்கணிப்பு ×0.8. |
| `donor.dashboard.forecast.range` | Likely {low}–{high} portions tonight | අද රාත්‍රී කොටස් {low}–{high}ක් විය හැක | இன்றிரவு {low}–{high} பங்குகள் இருக்கலாம் |
| `donor.dashboard.forecast.title` | Tonight's forecast | අද රාත්‍රී පුරෝකථනය | இன்றிரவு முன்கணிப்பு |
| `donor.dashboard.hold.already` | You already have a volunteer held for tonight. | අද රාත්‍රියට ඔබට දැනටමත් ස්වේච්ඡා සේවකයෙක් රඳවා ඇත. | இன்றிரவுக்கு ஏற்கனவே ஒரு தன்னார்வலர் ஒதுக்கப்பட்டுள்ளார். |
| `donor.dashboard.hold.button` | Hold a volunteer for tonight | අද රාත්‍රියට ස්වේච්ඡා සේවකයෙක් රඳවන්න | இன்றிரவுக்கு ஒரு தன்னார்வலரை ஒதுக்கு |
| `donor.dashboard.hold.held` | Volunteer held for tonight | අද රාත්‍රියට ස්වේච්ඡා සේවකයෙක් රඳවා ඇත | இன்றிரவுக்குத் தன்னார்வலர் ஒதுக்கப்பட்டார் |
| `donor.dashboard.hold.heldHint` | Someone on your route will keep about {time} free for around {portions} portions. | ඔබේ මාර්ගයේ කෙනෙක් කොටස් {portions}ක් පමණ සඳහා {time} පමණ නිදහස්ව සිටී. | உங்கள் வழியிலுள்ள ஒருவர் சுமார் {portions} பங்குகளுக்காக {time} அளவில் நேரம் ஒதுக்குவார். |
| `donor.dashboard.hold.hint` | Asks a volunteer on your route to keep about {time} free for around {portions} portions. | ඔබේ මාර්ගයේ ස්වේච්ඡා සේවකයෙකුගෙන් කොටස් {portions}ක් පමණ සඳහා {time} පමණ නිදහස්ව තබන්නැයි ඉල්ලයි. | உங்கள் வழியிலுள்ள தன்னார்வலரிடம் சுமார் {portions} பங்குகளுக்காக {time} அளவில் நேரம் ஒதுக்கக் கேட்கிறது. |
| `donor.dashboard.hold.toast` | Volunteer held for tonight, around {time} | අද රාත්‍රී {time} පමණ සඳහා ස්වේච්ඡා සේවකයෙක් රඳවා ඇත | இன்றிரவு சுமார் {time} க்குத் தன்னார்வலர் ஒதுக்கப்பட்டார் |
| `donor.dashboard.stats.active` | Active now | දැන් සක්‍රිය | இப்போது செயலில் |
| `donor.dashboard.stats.meals` | Meals served | බෙදූ ආහාර වේල් | வழங்கப்பட்ட உணவுகள் |
| `donor.dashboard.stats.points` | Reliability points | විශ්වසනීයත්ව ලකුණු | நம்பகத்தன்மைப் புள்ளிகள் |
| `donor.dashboard.stats.rescues` | Rescues completed | සම්පූර්ණ කළ බේරාගැනීම් | முடிந்த மீட்புகள் |
| `donor.dashboard.stats.title` | Your impact | ඔබේ බලපෑම | உங்கள் தாக்கம் |
| `donor.new.back` | Back | ආපසු | பின் |
| `donor.new.capture.description` | Describe it | විස්තර කරන්න | விவரிக்கவும் |
| `donor.new.capture.descriptionPlaceholder` | e.g. 18 buns and 6 rice & curry packets | උදා: බනිස් 18ක් සහ බත් පැකට් 6ක් | எ.கா. 18 பன்களும் 6 சோற்றுப் பொதிகளும் |
| `donor.new.capture.hint` | Add a photo, a voice note or a few words. One is enough. | ඡායාරූපයක්, හඬ සටහනක් හෝ වචන කිහිපයක් එක් කරන්න. එකක් ප්‍රමාණවත්. | ஒரு புகைப்படம், குரல் குறிப்பு அல்லது சில சொற்களைச் சேர்க்கவும். ஒன்று போதும். |
| `donor.new.capture.orText` | or | හෝ | அல்லது |
| `donor.new.capture.photo` | Take a photo | ඡායාරූපයක් ගන්න | புகைப்படம் எடு |
| `donor.new.capture.photoAlt` | Your photo of the surplus food | අතිරික්ත ආහාරවල ඔබේ ඡායාරූපය | மிகை உணவின் உங்கள் புகைப்படம் |
| `donor.new.capture.photoLocal` | Stays on this device. Nothing is uploaded. | මෙම උපාංගයේම පවතී. කිසිවක් උඩුගත නොකෙරේ. | இந்தச் சாதனத்திலேயே இருக்கும். எதுவும் பதிவேற்றப்படாது. |
| `donor.new.capture.photoLowData` | Photos are off in low-data mode. Record a voice note or type instead. | අඩු දත්ත ප්‍රකාරයේ ඡායාරූප අක්‍රියයි. හඬ සටහනක් පටිගත කරන්න හෝ ටයිප් කරන්න. | குறைந்த தரவு முறையில் புகைப்படங்கள் முடக்கப்பட்டுள்ளன. குரல் குறிப்பைப் பதிவுசெய்யவும் அல்லது தட்டச்சு செய்யவும். |
| `donor.new.capture.photoRemove` | Remove photo | ඡායාරූපය ඉවත් කරන්න | புகைப்படத்தை நீக்கு |
| `donor.new.capture.photoRetake` | Retake photo | නැවත ඡායාරූපයක් ගන්න | மீண்டும் புகைப்படம் எடு |
| `donor.new.capture.title` | What's left over? | ඉතිරි වී ඇත්තේ කුමක්ද? | என்ன மீதம் உள்ளது? |
| `donor.new.capture.voice` | Record voice note | හඬ සටහනක් පටිගත කරන්න | குரல் குறிப்பைப் பதிவுசெய் |
| `donor.new.capture.voiceDone` | Voice note {time} | හඬ සටහන {time} | குரல் குறிப்பு {time} |
| `donor.new.capture.voiceRecording` | Recording… {time} | පටිගත කරමින්… {time} | பதிவுசெய்கிறது… {time} |
| `donor.new.capture.voiceRemove` | Delete voice note | හඬ සටහන මකන්න | குரல் குறிப்பை நீக்கு |
| `donor.new.capture.voiceSimulated` | Simulated: no audio is recorded. | අනුකරණයකි: ශබ්දයක් පටිගත නොවේ. | உருவகப்படுத்தல்: ஒலி எதுவும் பதிவாகாது. |
| `donor.new.capture.voiceStop` | Stop | නවත්වන්න | நிறுத்து |
| `donor.new.description` | Three quick steps. Nothing goes live until you press List it. | ඉක්මන් පියවර තුනක්. ඔබ ලැයිස්තුගත කරන්න ඔබන තුරු කිසිවක් සජීවී නොවේ. | மூன்று விரைவான படிகள். பட்டியலிடு என்பதை அழுத்தும் வரை எதுவும் வெளியாகாது. |
| `donor.new.draft.add` | Add | එක් කරන්න | சேர் |
| `donor.new.draft.addItem` | Add an item | ආහාරයක් එක් කරන්න | ஒரு உணவைச் சேர் |
| `donor.new.draft.addItemPlaceholder` | e.g. Fish buns | උදා: මාළු බනිස් | எ.கா. மீன் பன் |
| `donor.new.draft.allergens` | Possible allergens | විය හැකි අසාත්මිකතා | சாத்தியமான ஒவ்வாமைகள் |
| `donor.new.draft.allergensHint` | Tick every allergen that might be in the food. | ආහාරයේ තිබිය හැකි සෑම අසාත්මිකතාවක්ම සලකුණු කරන්න. | உணவில் இருக்கக்கூடிய ஒவ்வொரு ஒவ்வாமையையும் குறியிடுங்கள். |
| `donor.new.draft.analysing` | Analysing your listing… | ඔබේ ලැයිස්තුව විශ්ලේෂණය කරමින්… | உங்கள் பட்டியலைப் பகுப்பாய்வு செய்கிறது… |
| `donor.new.draft.checkBody` | It's a rule-based guess. Fix anything that's wrong. | මෙය නීති මත පදනම් වූ අනුමානයකි. වැරදි ඕනෑම දෙයක් නිවැරදි කරන්න. | இது விதிகளின் அடிப்படையிலான ஊகம். தவறானவற்றைத் திருத்துங்கள். |
| `donor.new.draft.checkTitle` | AI drafted this — please check | මෙය AI කෙටුම්පත් කළා — කරුණාකර පරීක්ෂා කරන්න | இதை AI வரைந்தது — தயவுசெய்து சரிபார்க்கவும் |
| `donor.new.draft.confirm` | I confirm the allergens are correct | අසාත්මිකතා නිවැරදි බව මම තහවුරු කරමි | ஒவ்வாமைகள் சரியானவை என உறுதிசெய்கிறேன் |
| `donor.new.draft.diet` | Diet | ආහාර රටාව | உணவு முறை |
| `donor.new.draft.items` | Food items | ආහාර වර්ග | உணவு வகைகள் |
| `donor.new.draft.portions` | Portions | කොටස් | பங்குகள் |
| `donor.new.draft.portionsHint` | A whole number from 1 to 200. | 1 සිට 200 දක්වා පූර්ණ සංඛ්‍යාවක්. | 1 முதல் 200 வரையிலான முழு எண். |
| `donor.new.draft.redraft` | Draft again | නැවත කෙටුම්පත් කරන්න | மீண்டும் வரை |
| `donor.new.draft.removeItem` | Remove {item} | {item} ඉවත් කරන්න | {item} ஐ நீக்கு |
| `donor.new.draft.title` | Check the draft | කෙටුම්පත පරීක්ෂා කරන්න | வரைவைச் சரிபார் |
| `donor.new.draft.why` | Why these? | ඇයි මේවා? | ஏன் இவை? |
| `donor.new.errors.allergensConfirm` | Please confirm the allergens are correct. | කරුණාකර අසාත්මිකතා නිවැරදි බව තහවුරු කරන්න. | ஒவ்வாமைகள் சரியானவை என உறுதிசெய்யவும். |
| `donor.new.errors.capture` | Add a photo, a voice note or a short description. | ඡායාරූපයක්, හඬ සටහනක් හෝ කෙටි විස්තරයක් එක් කරන්න. | ஒரு புகைப்படம், குரல் குறிப்பு அல்லது சிறு விவரத்தைச் சேர்க்கவும். |
| `donor.new.errors.cookedExpired` | That food is already past its safe time and can't be listed. | එම ආහාරය දැනටමත් ආරක්ෂිත වේලාව ඉක්මවා ඇති නිසා ලැයිස්තුගත කළ නොහැක. | அந்த உணவின் பாதுகாப்பான நேரம் ஏற்கனவே கடந்துவிட்டதால் பட்டியலிட முடியாது. |
| `donor.new.errors.cookedFuture` | That time is in the future. Use the time it was actually cooked. | එම වේලාව අනාගතයේය. සැබවින්ම පිසූ වේලාව යොදන්න. | அந்த நேரம் எதிர்காலத்தில் உள்ளது. உண்மையில் சமைத்த நேரத்தைப் பயன்படுத்துங்கள். |
| `donor.new.errors.cookedTime` | Enter the time it was cooked or taken off heat. | පිසූ හෝ ගින්නෙන් ඉවත් කළ වේලාව ඇතුළත් කරන්න. | சமைத்த அல்லது அடுப்பிலிருந்து எடுத்த நேரத்தை உள்ளிடவும். |
| `donor.new.errors.descriptionLong` | Keep the description under 300 characters. | විස්තරය අකුරු 300ට අඩුවෙන් තබන්න. | விவரத்தை 300 எழுத்துகளுக்குள் வையுங்கள். |
| `donor.new.errors.itemLong` | Keep item names under 40 characters. | ආහාර නම් අකුරු 40ට අඩුවෙන් තබන්න. | உணவுப் பெயர்களை 40 எழுத்துகளுக்குள் வையுங்கள். |
| `donor.new.errors.items` | Add at least one food item. | අවම වශයෙන් එක් ආහාරයක් එක් කරන්න. | குறைந்தது ஒரு உணவைச் சேர்க்கவும். |
| `donor.new.errors.notesLong` | Keep pickup notes under 200 characters. | එකතු කිරීමේ සටහන් අකුරු 200ට අඩුවෙන් තබන්න. | சேகரிப்புக் குறிப்புகளை 200 எழுத்துகளுக்குள் வையுங்கள். |
| `donor.new.errors.portions` | Portions must be a whole number from 1 to 200. | කොටස් 1 සිට 200 දක්වා පූර්ණ සංඛ්‍යාවක් විය යුතුය. | பங்குகள் 1 முதல் 200 வரையிலான முழு எண்ணாக இருக்க வேண்டும். |
| `donor.new.errors.summary` | Please fix the highlighted fields ({count}). | කරුණාකර සලකුණු කළ ක්ෂේත්‍ර නිවැරදි කරන්න ({count}). | குறியிடப்பட்ட புலங்களைத் திருத்துங்கள் ({count}). |
| `donor.new.live` | Listing live. Finding a rescuer… | ලැයිස්තුව සජීවීයි. බේරාගන්නෙකු සොයමින්… | பட்டியல் வெளியானது. மீட்பவரைத் தேடுகிறது… |
| `donor.new.next` | Next | ඊළඟ | அடுத்து |
| `donor.new.safety.cooked` | Cooked or taken off heat at | පිසූ හෝ ගින්නෙන් ඉවත් කළ වේලාව | சமைத்த அல்லது அடுப்பிலிருந்து எடுத்த நேரம் |
| `donor.new.safety.cookedHint` | Demo time now: {time} | දැන් ආදර්ශන වේලාව: {time} | இப்போதைய டெமோ நேரம்: {time} |
| `donor.new.safety.expired` | Already past its safe time | දැනටමත් ආරක්ෂිත වේලාව ඉක්මවා ඇත | ஏற்கனவே பாதுகாப்பான நேரம் கடந்துவிட்டது |
| `donor.new.safety.minutesLeft` | {minutes} min left | විනාඩි {minutes}ක් ඉතිරියි | {minutes} நிமி மீதம் |
| `donor.new.safety.notes` | Pickup notes (optional) | එකතු කිරීමේ සටහන් (විකල්ප) | சேகரிப்புக் குறிப்புகள் (விருப்பம்) |
| `donor.new.safety.notesPlaceholder` | e.g. Ask for Ruwan at the back door | උදා: පිටුපස දොරෙන් රුවන්ගෙන් අහන්න | எ.கா. பின்கதவில் ருவனைக் கேளுங்கள் |
| `donor.new.safety.preview` | Safety Clock preview | ආරක්ෂක ඔරලෝසු පෙරදසුන | பாதுகாப்புக் கடிகார முன்னோட்டம் |
| `donor.new.safety.safeUntil` | Safe until {time} | {time} දක්වා ආරක්ෂිතයි | {time} வரை பாதுகாப்பானது |
| `donor.new.safety.storage` | How is it kept? | එය තබා ඇත්තේ කෙසේද? | எப்படி வைக்கப்பட்டுள்ளது? |
| `donor.new.safety.title` | Food safety | ආහාර ආරක්ෂාව | உணவுப் பாதுகாப்பு |
| `donor.new.screen.block` | A food-safety rule stopped this listing: | ආහාර ආරක්ෂක නීතියක් මෙම ලැයිස්තුව නැවැත්වුවා: | ஒரு உணவுப் பாதுகாப்பு விதி இந்தப் பட்டியலை நிறுத்தியது: |
| `donor.new.screen.check` | A host needs to check this before it can be listed: | ලැයිස්තුගත කිරීමට පෙර සත්කාරකයෙකු මෙය පරීක්ෂා කළ යුතුය: | பட்டியலிடும் முன் ஒரு விருந்தோம்புநர் இதைச் சரிபார்க்க வேண்டும்: |
| `donor.new.screen.title` | This listing can't go live yet | මෙම ලැයිස්තුව තවම සජීවී කළ නොහැක | இந்தப் பட்டியலை இன்னும் வெளியிட முடியாது |
| `donor.new.steps.capture` | Capture | ග්‍රහණය | பதிவு |
| `donor.new.steps.current` | current step | වත්මන් පියවර | தற்போதைய படி |
| `donor.new.steps.done` | done | නිමයි | முடிந்தது |
| `donor.new.steps.draft` | Check draft | කෙටුම්පත පරීක්ෂා කරන්න | வரைவைச் சரிபார் |
| `donor.new.steps.label` | Listing steps | ලැයිස්තුගත කිරීමේ පියවර | பட்டியலிடும் படிகள் |
| `donor.new.steps.safety` | Safety | ආරක්ෂාව | பாதுகாப்பு |
| `donor.new.steps.stepOf` | Step {current} of {total} | පියවර {current} / {total} | படி {current} / {total} |
| `donor.new.submit` | List it | ලැයිස්තුගත කරන්න | பட்டியலிடு |
| `donor.new.submitting` | Listing… | ලැයිස්තුගත කරමින්… | பட்டியலிடுகிறது… |
| `donor.new.title` | List surplus food | අතිරික්ත ආහාර ලැයිස්තුගත කරන්න | மிகை உணவைப் பட்டியலிடு |
| `donor.records.back` | All records | සියලු වාර්තා | அனைத்துப் பதிவுகளும் |
| `donor.records.cardMeta` | {time} · {portions} portions · {storage} · safe until {safeUntil} | {time} · කොටස් {portions} · {storage} · {safeUntil} දක්වා ආරක්ෂිතයි | {time} · {portions} பங்குகள் · {storage} · {safeUntil} வரை பாதுகாப்பானது |
| `donor.records.columns.donor` | Your confirmation | ඔබේ තහවුරුව | உங்கள் உறுதிப்படுத்தல் |
| `donor.records.columns.host` | Host check | සත්කාරක පරීක්ෂාව | விருந்தோம்பல் சரிபார்ப்பு |
| `donor.records.columns.items` | Food | ආහාර | உணவு |
| `donor.records.columns.open` | Open record | වාර්තාව විවෘත කරන්න | பதிவைத் திற |
| `donor.records.columns.portions` | Portions | කොටස් | பங்குகள் |
| `donor.records.columns.safeUntil` | Safe until | ආරක්ෂිත වේලාව | பாதுகாப்பான நேரம் |
| `donor.records.columns.storage` | Storage | ගබඩා කිරීම | சேமிப்பு |
| `donor.records.columns.time` | Listed | ලැයිස්තු කළේ | பட்டியலிட்டது |
| `donor.records.columns.volunteer` | Volunteer confirmation | ස්වේච්ඡා සේවක තහවුරුව | தன்னார்வலர் உறுதிப்படுத்தல் |
| `donor.records.confirmations` | Confirmations | තහවුරු කිරීම් | உறுதிப்படுத்தல்கள் |
| `donor.records.confirmedAt` | Confirmed {time} | {time} ට තහවුරු කළා | {time}க்கு உறுதிப்படுத்தப்பட்டது |
| `donor.records.cookedAt` | Cooked or off heat | පිසූ හෝ ගින්නෙන් ඉවත් කළ වේලාව | சமைத்த அல்லது அடுப்பிலிருந்து எடுத்த நேரம் |
| `donor.records.description` | Every handover, checked and timed. | සෑම භාරදීමක්ම පරීක්ෂා කර වේලාව සටහන් කර ඇත. | ஒவ்வொரு ஒப்படைப்பும் சரிபார்க்கப்பட்டு நேரமிடப்பட்டது. |
| `donor.records.detailMeta` | {donor} · {date} · listed at {time} | {donor} · {date} · {time} ට ලැයිස්තු කළා | {donor} · {date} · {time}க்கு பட்டியலிடப்பட்டது |
| `donor.records.emptyBody` | Each listing you make appears here with its handover checks. | ඔබ කරන සෑම ලැයිස්තුවක්ම එහි භාරදීමේ පරීක්ෂා සමඟ මෙහි දිස්වේ. | நீங்கள் இடும் ஒவ்வொரு பட்டியலும் அதன் ஒப்படைப்புச் சரிபார்ப்புகளுடன் இங்கே தோன்றும். |
| `donor.records.emptyTitle` | No records yet | තවම වාර්තා නැත | இன்னும் பதிவுகள் இல்லை |
| `donor.records.food` | Food | ආහාර | உணவு |
| `donor.records.host.confirmed` | Safe · {meals} meals served | ආරක්ෂිතයි · ආහාර වේල් {meals}ක් බෙදුවා | பாதுகாப்பானது · {meals} உணவுகள் வழங்கப்பட்டன |
| `donor.records.host.rejected` | Not accepted: {reason} | පිළිගත්තේ නැත: {reason} | ஏற்கப்படவில்லை: {reason} |
| `donor.records.host.waiting` | Waiting for the host's check | සත්කාරක පරීක්ෂාව බලාපොරොත්තුවෙන් | விருந்தோம்பல் சரிபார்ப்புக்குக் காத்திருக்கிறது |
| `donor.records.hostNamed` | Host ({point}) | සත්කාරක ({point}) | விருந்தோம்பல் ({point}) |
| `donor.records.kind.checkin` | Volunteer arrived | ස්වේච්ඡා සේවකයා පැමිණියා | தன்னார்வலர் வந்தார் |
| `donor.records.kind.delivery` | Delivered to the Point | ස්ථානයට භාර දුන්නා | மையத்தில் ஒப்படைக்கப்பட்டது |
| `donor.records.kind.donor_handover` | Donor confirmed handover | දායකයා භාරදීම තහවුරු කළා | நன்கொடையாளர் ஒப்படைப்பை உறுதிப்படுத்தினார் |
| `donor.records.kind.host_confirm` | Host confirmed safe | සත්කාරක ආරක්ෂිත බව තහවුරු කළා | விருந்தோம்பல் பாதுகாப்பை உறுதிப்படுத்தியது |
| `donor.records.kind.host_reject` | Host did not accept | සත්කාරක පිළිගත්තේ නැත | விருந்தோம்பல் ஏற்கவில்லை |
| `donor.records.kind.pickup` | Volunteer confirmed pickup | ස්වේච්ඡා සේවකයා එකතු කිරීම තහවුරු කළා | தன்னார்வலர் சேகரிப்பை உறுதிப்படுத்தினார் |
| `donor.records.kind.point_checkin` | Volunteer checked in at the Point | ස්වේච්ඡා සේවකයා ස්ථානයේදී පිවිසුම සලකුණු කළා | தன்னார்வலர் மையத்தில் வருகையைப் பதிவுசெய்தார் |
| `donor.records.no` | No | නැත | இல்லை |
| `donor.records.noChecklist` | No handover yet. | තවම භාරදීමක් නැත. | இன்னும் ஒப்படைப்பு இல்லை. |
| `donor.records.notYet` | Not yet | තවම නැත | இன்னும் இல்லை |
| `donor.records.note` | A record of care, not a legal guarantee. | සැලකිල්ලේ වාර්තාවකි, නීතිමය සහතිකයක් නොවේ. | அக்கறையின் பதிவு, சட்டப்பூர்வ உத்தரவாதம் அல்ல. |
| `donor.records.print` | Print / save as PDF | මුද්‍රණය / PDF ලෙස සුරකින්න | அச்சிடு / PDF ஆகச் சேமி |
| `donor.records.printFooter` | Daily Dansal prototype · synthetic data · printed from the Assurance Record. | Daily Dansal මූලාකෘතිය · කෘත්‍රිම දත්ත · සහතික වාර්තාවෙන් මුද්‍රණය කළා. | Daily Dansal முன்மாதிரி · செயற்கைத் தரவு · உறுதிப் பதிவிலிருந்து அச்சிடப்பட்டது. |
| `donor.records.title` | Assurance Record | සහතික වාර්තාව | உறுதிப் பதிவு |
| `donor.records.trail` | Handover trail | භාරදීමේ සටහන | ஒப்படைப்புத் தடம் |
| `donor.records.view` | View | බලන්න | பார் |
| `donor.records.viewOne` | View record for {item} | {item} සඳහා වාර්තාව බලන්න | {item}க்கான பதிவைப் பார் |
| `donor.records.volunteerNamed` | Volunteer ({name}) | ස්වේච්ඡා සේවකයා ({name}) | தன்னார்வலர் ({name}) |
| `donor.records.yes` | Yes | ඔව් | ஆம் |
| `donor.rescue.back` | Back to home | මුල් පිටුවට | முகப்புக்குத் திரும்பு |
| `donor.rescue.chat.answers.backDoor` | Okay, I'll come to the back door. | හරි, පිටුපස දොරට එන්නම්. | சரி, பின் வாசலுக்கு வருகிறேன். |
| `donor.rescue.chat.answers.late` | No problem, I'll wait. | කමක් නැහැ, මම ඉන්නම්. | பரவாயில்லை, காத்திருக்கிறேன். |
| `donor.rescue.chat.answers.ready` | Great, see you soon! | හොඳයි, ඉක්මනින් හමුවෙමු! | நல்லது, விரைவில் சந்திப்போம்! |
| `donor.rescue.chat.description` | Simulated chat: nothing is sent. | අනුකරණය කළ කතාබහ: කිසිවක් යවන්නේ නැත. | உருவகப்படுத்திய அரட்டை: எதுவும் அனுப்பப்படாது. |
| `donor.rescue.chat.empty` | No messages yet. Pick a quick reply. | තවම පණිවිඩ නැත. ඉක්මන් පිළිතුරක් තෝරන්න. | இன்னும் செய்திகள் இல்லை. விரைவுப் பதிலைத் தேர்வுசெய்க. |
| `donor.rescue.chat.log` | Messages | පණිවිඩ | செய்திகள் |
| `donor.rescue.chat.open` | Message {name} | {name} ට පණිවිඩයක් | {name}க்கு செய்தி |
| `donor.rescue.chat.quick` | Quick replies | ඉක්මන් පිළිතුරු | விரைவுப் பதில்கள் |
| `donor.rescue.chat.replies.backDoor` | Please come to the back door. | කරුණාකර පිටුපස දොරට එන්න. | தயவுசெய்து பின் வாசலுக்கு வாருங்கள். |
| `donor.rescue.chat.replies.late` | Give me 5 more minutes, please. | කරුණාකර තව විනාඩි 5ක් දෙන්න. | தயவுசெய்து இன்னும் 5 நிமிடம் தாருங்கள். |
| `donor.rescue.chat.replies.ready` | The food is packed and ready. | ආහාර ඇසුරුම් කර සූදානම්. | உணவு பொதி செய்யப்பட்டு தயார். |
| `donor.rescue.chat.sent` | Message sent (simulated) | පණිවිඩය යැව්වා (අනුකරණය) | செய்தி அனுப்பப்பட்டது (உருவகம்) |
| `donor.rescue.chat.title` | Message {name} | {name} ට පණිවිඩයක් | {name}க்கு செய்தி |
| `donor.rescue.chat.you` | You | ඔබ | நீங்கள் |
| `donor.rescue.details` | What you listed | ඔබ ලැයිස්තුගත කළ දේ | நீங்கள் பட்டியலிட்டது |
| `donor.rescue.handover.bannerBody` | Check the food, then hand it over. | ආහාර පරීක්ෂා කර භාර දෙන්න. | உணவைச் சரிபார்த்து ஒப்படையுங்கள். |
| `donor.rescue.handover.bannerTitle` | {name} has arrived | {name} පැමිණියා | {name} வந்துவிட்டார் |
| `donor.rescue.handover.checklist` | Handover checklist | භාරදීමේ පිරික්සුම් ලැයිස්තුව | ஒப்படைப்புச் சரிபார்ப்புப் பட்டியல் |
| `donor.rescue.handover.close` | Close | වසන්න | மூடு |
| `donor.rescue.handover.confirm` | Confirm handover | භාරදීම තහවුරු කරන්න | ஒப்படைப்பை உறுதிப்படுத்து |
| `donor.rescue.handover.description` | Tick each item, then confirm. {name} scans the code to confirm too. | සෑම අයිතමයක්ම සලකුණු කර තහවුරු කරන්න. {name} ද කේතය ස්කෑන් කර තහවුරු කරයි. | ஒவ்வொன்றையும் குறித்து உறுதிப்படுத்துங்கள். {name}உம் குறியீட்டை ஸ்கேன் செய்து உறுதிப்படுத்துவார். |
| `donor.rescue.handover.done` | Handover confirmed. {name} will scan the code. | භාරදීම තහවුරුයි. {name} කේතය ස්කෑන් කරයි. | ஒப்படைப்பு உறுதியானது. {name} குறியீட்டை ஸ்கேன் செய்வார். |
| `donor.rescue.handover.expiredHint` | Past the Safety Clock. Do not hand this over. | ආරක්ෂිත ඔරලෝසුව ඉක්මවා ඇත. මෙය භාර නොදෙන්න. | பாதுகாப்புக் கடிகாரம் கடந்துவிட்டது. இதை ஒப்படைக்க வேண்டாம். |
| `donor.rescue.handover.failed` | Couldn't confirm the handover. Check the list and the Safety Clock. | භාරදීම තහවුරු කළ නොහැකි විය. ලැයිස්තුව සහ ආරක්ෂිත ඔරලෝසුව පරීක්ෂා කරන්න. | ஒப்படைப்பை உறுதிப்படுத்த முடியவில்லை. பட்டியலையும் பாதுகாப்புக் கடிகாரத்தையும் சரிபார்க்கவும். |
| `donor.rescue.handover.items.allergenLabel` | Allergen label attached | ආසාත්මිකතා ලේබලය අලවා ඇත | ஒவ்வாமை லேபிள் இணைக்கப்பட்டது |
| `donor.rescue.handover.items.photo` | Photo taken at pickup (optional) | එකතු කිරීමේදී ඡායාරූපය (විකල්ප) | சேகரிப்பின்போது புகைப்படம் (விருப்பம்) |
| `donor.rescue.handover.items.sealed` | Sealed and covered | මුද්‍රා තබා වසා ඇත | முத்திரையிட்டு மூடப்பட்டது |
| `donor.rescue.handover.items.withinSafeTime` | Still within safe time | තවමත් ආරක්ෂිත කාලය තුළ | இன்னும் பாதுகாப்பான நேரத்திற்குள் |
| `donor.rescue.handover.open` | Start handover | භාරදීම අරඹන්න | ஒப்படைப்பைத் தொடங்கு |
| `donor.rescue.handover.qr` | {name} scans this code to confirm | තහවුරු කිරීමට {name} මෙම කේතය ස්කෑන් කරයි | உறுதிப்படுத்த {name} இந்தக் குறியீட்டை ஸ்கேன் செய்வார் |
| `donor.rescue.handover.qrAlt` | Handover QR code for this rescue | මෙම ගලවා ගැනීමේ භාරදීමේ QR කේතය | இந்த மீட்புக்கான ஒப்படைப்பு QR குறியீடு |
| `donor.rescue.handover.readyHint` | All set. Confirm to hand over. | සියල්ල සූදානම්. භාර දීමට තහවුරු කරන්න. | எல்லாம் தயார். ஒப்படைக்க உறுதிப்படுத்துங்கள். |
| `donor.rescue.handover.requiredHint` | Tick the required items to confirm. | තහවුරු කිරීමට අවශ්‍ය අයිතම සලකුණු කරන්න. | உறுதிப்படுத்த தேவையானவற்றைக் குறிக்கவும். |
| `donor.rescue.handover.showCode` | Show code | කේතය පෙන්වන්න | குறியீட்டைக் காட்டு |
| `donor.rescue.handover.title` | Hand over to {name} | {name} ට භාර දෙන්න | {name}இடம் ஒப்படை |
| `donor.rescue.handover.waiting` | Waiting for {name} to scan the code | {name} කේතය ස්කෑන් කරන තෙක් රැඳී සිටී | {name} குறியீட்டை ஸ்கேன் செய்யக் காத்திருக்கிறது |
| `donor.rescue.handover.waitingBody` | You confirmed. Show the code so the volunteer can confirm too. | ඔබ තහවුරු කළා. ස්වේච්ඡා සේවකයාටද තහවුරු කිරීමට කේතය පෙන්වන්න. | நீங்கள் உறுதிப்படுத்தினீர்கள். தன்னார்வலரும் உறுதிப்படுத்த குறியீட்டைக் காட்டுங்கள். |
| `donor.rescue.handover.withinHint` | Checked by the Safety Clock: {minutes} min left. | ආරක්ෂිත ඔරලෝසුවෙන් පරීක්ෂා කළා: විනාඩි {minutes}ක් ඉතිරියි. | பாதுகாப்புக் கடிகாரம் சரிபார்த்தது: {minutes} நிமிடம் மீதம். |
| `donor.rescue.headline.cancelled` | Cancelled. | අවලංගු කළා. | ரத்துசெய்யப்பட்டது. |
| `donor.rescue.headline.confirmed` | {point} served {meals} meals. Thank you! | {point} ආහාර වේල් {meals}ක් බෙදුවා. ස්තූතියි! | {point} {meals} உணவுகளை வழங்கியது. நன்றி! |
| `donor.rescue.headline.delivered` | Delivered to {point}. The host is checking it. | {point} වෙත භාර දුන්නා. සත්කාරක එය පරීක්ෂා කරමින්. | {point} க்கு ஒப்படைக்கப்பட்டது. விருந்தோம்புநர் சரிபார்க்கிறார். |
| `donor.rescue.headline.draft` | Draft, not listed yet. | කෙටුම්පතකි, තවම ලැයිස්තුගත කර නැත. | வரைவு, இன்னும் பட்டியலிடப்படவில்லை. |
| `donor.rescue.headline.escalated` | Escalated: any nearby volunteer can take it. | ඉහළට යොමු කළා: අවට ඕනෑම ස්වේච්ඡා සේවකයෙකුට එය ගත හැක. | மேலே அனுப்பப்பட்டது: அருகிலுள்ள எந்தத் தன்னார்வலரும் எடுக்கலாம். |
| `donor.rescue.headline.expired` | The Safety Clock ran out, so it can't be collected. | ආරක්ෂක ඔරලෝසුව අවසන් වූ නිසා එය එකතු කළ නොහැක. | பாதுகாப்புக் கடிகாரம் முடிந்ததால் சேகரிக்க முடியாது. |
| `donor.rescue.headline.flagged` | A safety rule flagged this listing. | ආරක්ෂක නීතියක් මෙම ලැයිස්තුව සලකුණු කළා. | ஒரு பாதுகாப்பு விதி இந்தப் பட்டியலைக் குறியிட்டது. |
| `donor.rescue.headline.listed` | Finding a rescuer… | බේරාගන්නෙකු සොයමින්… | மீட்பவரைத் தேடுகிறது… |
| `donor.rescue.headline.matched` | {volunteer} will collect it around {eta}. | {volunteer} {eta} පමණ එය එකතු කරයි. | {volunteer} சுமார் {eta} க்கு அதைச் சேகரிப்பார். |
| `donor.rescue.headline.no_volunteer` | No volunteer is free yet. | තවම නිදහස් ස්වේච්ඡා සේවකයෙක් නැත. | இன்னும் தன்னார்வலர் கிடைக்கவில்லை. |
| `donor.rescue.headline.offered` | Offered to {volunteer}. Waiting for their answer. | {volunteer} වෙත යෝජනා කළා. පිළිතුර බලාපොරොත්තුවෙන්. | {volunteer} க்கு வழங்கப்பட்டது. பதிலுக்காகக் காத்திருக்கிறது. |
| `donor.rescue.headline.picked_up` | {volunteer} collected it at {time}. | {volunteer} {time} ට එය එකතු කළා. | {volunteer} {time} க்கு அதைச் சேகரித்தார். |
| `donor.rescue.headline.rejected_at_hub` | {point} couldn't accept it. | {point} හට එය පිළිගත නොහැකි විය. | {point} அதை ஏற்க முடியவில்லை. |
| `donor.rescue.listedAt` | Listed at {time} · {portions} portions | {time} ට ලැයිස්තුගත කළා · කොටස් {portions} | {time} க்குப் பட்டியலிடப்பட்டது · {portions} பங்குகள் |
| `donor.rescue.loading` | Loading rescue… | බේරාගැනීම පූරණය වෙමින්… | மீட்பை ஏற்றுகிறது… |
| `donor.rescue.match.factors` | Score breakdown | ලකුණු විස්තරය | மதிப்பெண் விவரம் |
| `donor.rescue.match.panel` | Match details | ගැළපීමේ විස්තර | பொருத்த விவரங்கள் |
| `donor.rescue.match.point` | Dansal Point | දන්සල් ස්ථානය | தன்சல் இடம் |
| `donor.rescue.match.score` | Match score {score}/100 | ගැළපීමේ ලකුණු {score}/100 | பொருத்த மதிப்பெண் {score}/100 |
| `donor.rescue.match.title` | Why this match? | මෙම ගැළපීම ඇයි? | ஏன் இந்தப் பொருத்தம்? |
| `donor.rescue.match.volunteer` | Volunteer | ස්වේච්ඡා සේවකයා | தன்னார்வலர் |
| `donor.rescue.match.waiting` | Matching starts as soon as the listing is live. | ලැයිස්තුව සජීවී වූ විගස ගැළපීම ආරම්භ වේ. | பட்டியல் வெளியானதும் பொருத்தம் தொடங்கும். |
| `donor.rescue.none` | None | නැත | இல்லை |
| `donor.rescue.notFound` | Rescue not found | බේරාගැනීම හමු නොවීය | மீட்பு கிடைக்கவில்லை |
| `donor.rescue.notFoundBody` | It may have been cleared by a demo reset. | ආදර්ශන යළි සැකසීමකින් එය මැකී ගොස් ඇති විය හැක. | டெமோ மீட்டமைப்பால் அது அழிக்கப்பட்டிருக்கலாம். |
| `donor.rescue.point.arrives` | Arrives around {time} | {time} පමණ පැමිණේ | சுமார் {time}க்கு வந்தடையும் |
| `donor.rescue.point.delivered` | Delivered at {time} | {time} ට භාර දුන්නා | {time}க்கு ஒப்படைக்கப்பட்டது |
| `donor.rescue.point.openToAll` | Open to all. Anyone can receive food here, no questions asked. | සැමට විවෘතයි. ප්‍රශ්න නොඅසා ඕනෑම කෙනෙකුට මෙහි ආහාර ලබාගත හැක. | அனைவருக்கும் திறந்தது. கேள்வியின்றி யார் வேண்டுமானாலும் இங்கே உணவு பெறலாம். |
| `donor.rescue.point.title` | Destination | ගමනාන්තය | சேருமிடம் |
| `donor.rescue.timeline.checkin` | {volunteer} arrived at {time} | {volunteer} {time} ට පැමිණියා | {volunteer} {time}க்கு வந்தார் |
| `donor.rescue.timeline.handover` | You confirmed the handover at {time} | ඔබ {time} ට භාරදීම තහවුරු කළා | நீங்கள் {time}க்கு ஒப்படைப்பை உறுதிப்படுத்தினீர்கள் |
| `donor.rescue.timeline.pending` | Not yet | තවම නැත | இன்னும் இல்லை |
| `donor.rescue.timeline.scanned` | {volunteer} scanned your handover code | {volunteer} ඔබේ භාරදීමේ කේතය ස්කෑන් කළා | {volunteer} உங்கள் ஒப்படைப்புக் குறியீட்டை ஸ்கேன் செய்தார் |
| `donor.rescue.timeline.state.current` | now | දැන් | இப்போது |
| `donor.rescue.timeline.state.done` | done | අවසන් | முடிந்தது |
| `donor.rescue.timeline.state.stopped` | stopped here | මෙතැනින් නතර විය | இங்கே நின்றது |
| `donor.rescue.timeline.state.upcoming` | not yet | තවම නැත | இன்னும் இல்லை |
| `donor.rescue.timeline.title` | Progress | ප්‍රගතිය | முன்னேற்றம் |
| `donor.rescue.volunteer.collected` | Collected at {time} | {time} ට එකතු කළා | {time}க்கு சேகரிக்கப்பட்டது |
| `donor.rescue.volunteer.eta` | Arriving around {time} | {time} පමණ පැමිණේ | சுமார் {time}க்கு வருவார் |
| `donor.rescue.volunteer.offered` | Could collect around {time} if they accept | පිළිගත්තොත් {time} පමණ එකතු කළ හැක | ஏற்றுக்கொண்டால் சுமார் {time}க்கு சேகரிக்கலாம் |
| `donor.rescue.volunteer.offeredTitle` | Offered to | යෝජනා කළේ | வழங்கப்பட்டது |
| `donor.rescue.volunteer.title` | Your volunteer | ඔබේ ස්වේච්ඡා සේවකයා | உங்கள் தன்னார்வலர் |

## engine

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `engine.adopt.reason.history` | {count} safe handovers so far. | මෙතෙක් ආරක්ෂිත භාරදීම් {count}. | இதுவரை {count} பாதுகாப்பான ஒப்படைப்புகள். |
| `engine.adopt.reason.onRoute` | About {km} km from your usual route. | ඔබේ සාමාන්‍ය මාර්ගයේ සිට කි.මී. {km} ක් පමණ. | உங்கள் வழக்கமான வழியிலிருந்து சுமார் {km} கி.மீ. |
| `engine.adopt.reason.surplus` | Usually about {portions} portions left that evening (last {weeks} weeks, poya and rainy days left out). | එදින සවස සාමාන්‍යයෙන් කොටස් {portions} ක් පමණ ඉතිරියි (පසුගිය සති {weeks}, පොහොය සහ වැසි දින හැර). | அந்த மாலை வழக்கமாக சுமார் {portions} பங்குகள் மீதமிருக்கும் (கடந்த {weeks} வாரங்கள், போயா, மழை நாட்கள் தவிர). |
| `engine.difficulty.reason.easy` | Small load ({portions} portions) and quick handovers (about {minutes} min). | කුඩා බරක් (කොටස් {portions}) සහ ඉක්මන් භාර දීම් (මිනිත්තු {minutes} ක් පමණ). | சிறிய சுமை ({portions} பங்குகள்) மற்றும் விரைவான ஒப்படைப்பு (சுமார் {minutes} நிமிடங்கள்). |
| `engine.difficulty.reason.hotHeld` | Hot food needs an insulated carrier. | උණු ආහාර සඳහා පරිවරණය කළ බඳුනක් අවශ්‍යයි. | சூடான உணவுக்கு வெப்பம் காக்கும் பெட்டி தேவை. |
| `engine.difficulty.reason.manyPortions` | {portions} portions is a big load. | කොටස් {portions} ක් විශාල බරකි. | {portions} பங்குகள் பெரிய சுமை. |
| `engine.difficulty.reason.newDonor` | Only {count} past rescues with this donor: suggest an experienced volunteer. | මෙම පරිත්‍යාගශීලියා සමඟ පෙර බේරා ගැනීම් {count} ක් පමණි: පළපුරුදු ස්වේච්ඡා සේවකයෙකු යෝජනා කෙරේ. | இந்த நன்கொடையாளருடன் {count} முந்தைய மீட்புகள் மட்டுமே: அனுபவமுள்ள தன்னார்வலர் பரிந்துரைக்கப்படுகிறார். |
| `engine.difficulty.reason.slowHandover` | Handovers here usually take about {minutes} min. | මෙහි භාර දීම සාමාන්‍යයෙන් මිනිත්තු {minutes} ක් පමණ ගතවේ. | இங்கு ஒப்படைப்பு பொதுவாக சுமார் {minutes} நிமிடங்கள் ஆகும். |
| `engine.difficulty.reason.somePortions` | {portions} portions needs a larger bag. | කොටස් {portions} සඳහා විශාල බෑගයක් අවශ්‍යයි. | {portions} பங்குகளுக்கு பெரிய பை தேவை. |
| `engine.difficulty.reason.someWait` | Expect a short wait at handover (about {minutes} min). | භාර දීමේදී කෙටි රැඳීමක් අපේක්ෂා කරන්න (මිනිත්තු {minutes} ක් පමණ). | ஒப்படைப்பில் சிறிது காத்திருப்பை எதிர்பாருங்கள் (சுமார் {minutes} நிமிடங்கள்). |
| `engine.draft.reason.allergens` | Possible allergens come from typical recipes and your words, not a lab test. | විය හැකි අසාත්මිකතා සාමාන්‍ය වට්ටෝරු සහ ඔබේ වචන මත පදනම් වේ, රසායනාගාර පරීක්ෂණයක් නොවේ. | சாத்தியமான ஒவ்வாமைகள் வழக்கமான சமையல் முறைகளும் உங்கள் சொற்களும் அடிப்படையானவை, ஆய்வகச் சோதனை அல்ல. |
| `engine.draft.reason.halal` | Halal is never guessed: tick it only if you know. | හලාල් කිසි විටෙක අනුමාන නොකෙරේ: ඔබ දන්නේ නම් පමණක් සලකුණු කරන්න. | ஹலால் ஒருபோதும் ஊகிக்கப்படாது: உங்களுக்குத் தெரிந்தால் மட்டும் குறியிடுங்கள். |
| `engine.draft.reason.itemsFromText` | Recognised {count} food item(s) in your description. | ඔබේ විස්තරයෙන් ආහාර වර්ග {count}ක් හඳුනා ගත්තා. | உங்கள் விவரத்தில் {count} உணவு வகைகள் அடையாளம் காணப்பட்டன. |
| `engine.draft.reason.noBeef` | No beef was mentioned and these items don't usually contain it. | හරක් මස් ගැන සඳහන් නොවූ අතර මෙම ආහාරවල සාමාන්‍යයෙන් එය නැත. | மாட்டிறைச்சி குறிப்பிடப்படவில்லை, இந்த உணவுகளில் வழக்கமாக அது இருக்காது. |
| `engine.draft.reason.portionsDefault` | No number or forecast, so started at {portions} portions. | සංඛ්‍යාවක් හෝ පුරෝකථනයක් නැති නිසා කොටස් {portions}කින් ආරම්භ කළා. | எண்ணோ முன்கணிப்போ இல்லாததால் {portions} பங்குகளில் தொடங்கப்பட்டது. |
| `engine.draft.reason.portionsFromForecast` | No number given, so used tonight's forecast ({portions} portions). | සංඛ්‍යාවක් නැති නිසා අද රාත්‍රී පුරෝකථනය (කොටස් {portions}) යොදා ගත්තා. | எண் இல்லாததால் இன்றிரவு முன்கணிப்பு ({portions} பங்குகள்) பயன்படுத்தப்பட்டது. |
| `engine.draft.reason.portionsFromText` | Took {portions} portions from your description. | ඔබේ විස්තරයෙන් කොටස් {portions}ක් ගත්තා. | உங்கள் விவரத்திலிருந்து {portions} பங்குகள் எடுக்கப்பட்டன. |
| `engine.draft.reason.typicalItemsPhoto` | Simulated photo check: used the items your kind of shop usually has left. | අනුකරණය කළ ඡායාරූප පරීක්ෂාව: ඔබ වැනි කඩයක සාමාන්‍යයෙන් ඉතිරි වන ආහාර යොදා ගත්තා. | உருவகப்படுத்தப்பட்ட புகைப்படச் சோதனை: உங்களைப் போன்ற கடையில் வழக்கமாக மீதமாகும் உணவுகள் பயன்படுத்தப்பட்டன. |
| `engine.draft.reason.typicalItemsText` | No food named, so used the items your kind of shop usually has left. | ආහාර නමක් නැති නිසා ඔබ වැනි කඩයක සාමාන්‍යයෙන් ඉතිරි වන ආහාර යොදා ගත්තා. | உணவுப் பெயர் இல்லாததால், உங்களைப் போன்ற கடையில் வழக்கமாக மீதமாகும் உணவுகள் பயன்படுத்தப்பட்டன. |
| `engine.draft.reason.typicalItemsVoice` | Simulated voice note: used the items your kind of shop usually has left. | අනුකරණය කළ හඬ සටහන: ඔබ වැනි කඩයක සාමාන්‍යයෙන් ඉතිරි වන ආහාර යොදා ගත්තා. | உருவகப்படுத்தப்பட்ட குரல் குறிப்பு: உங்களைப் போன்ற கடையில் வழக்கமாக மீதமாகும் உணவுகள் பயன்படுத்தப்பட்டன. |
| `engine.draft.reason.vegetarian` | Every item is usually vegetarian. | සියලු ආහාර සාමාන්‍යයෙන් නිර්මාංශයි. | எல்லா உணவுகளும் வழக்கமாகச் சைவம். |
| `engine.forecast.method` | Average of the last {count} same-weekday evenings ({mean} ± {sd} portions), skipping poya and rainy days. | පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), පොහොය සහ වැසි දින හැර. | கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), போயா மற்றும் மழை நாட்கள் தவிர்த்து. |
| `engine.forecast.methodNoData` | Not enough same-weekday history yet to forecast. | අනාවැකි කීමට තවම ප්‍රමාණවත් ඉතිහාසයක් නැත. | முன்னறிவிக்க இன்னும் போதுமான வரலாறு இல்லை. |
| `engine.forecast.methodPoya` | Average of the last {count} same-weekday evenings ({mean} ± {sd} portions), then ×1.3 because it is a poya day. | පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), පොහොය දිනයක් නිසා ×1.3. | கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), போயா நாள் என்பதால் ×1.3. |
| `engine.forecast.methodPoyaRain` | Average of the last {count} same-weekday evenings ({mean} ± {sd} portions), then ×1.3 for poya and ×0.8 for rain. | පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), පොහොයට ×1.3 සහ වැස්සට ×0.8. | கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), போயாவுக்கு ×1.3, மழைக்கு ×0.8. |
| `engine.forecast.methodRain` | Average of the last {count} same-weekday evenings ({mean} ± {sd} portions), then ×0.8 for rain. | පසුගිය එකම සතියේ දින සවස් {count} ක සාමාන්‍යය ({mean} ± {sd} කොටස්), වැස්ස නිසා ×0.8. | கடந்த {count} அதே வார நாள் மாலைகளின் சராசரி ({mean} ± {sd} பங்குகள்), மழைக்கு ×0.8. |
| `engine.match.exclude.capacity` | {name} can carry {capacity} portions, but this listing has {portions}. | {name} ට කොටස් {capacity} ක් ගෙන යා හැකි නමුත් මෙම ලැයිස්තුවේ {portions} ක් ඇත. | {name} {capacity} பங்குகளை மட்டுமே கொண்டு செல்ல முடியும், ஆனால் இந்தப் பட்டியலில் {portions} உள்ளன. |
| `engine.match.exclude.expired` | The listing has expired, so it is locked and can't be matched. | ලැයිස්තුව කල් ඉකුත් වී ඇත, එබැවින් එය අගුළු දමා ඇති අතර ගැළපිය නොහැක. | பட்டியல் காலாவதியாகிவிட்டது, எனவே பூட்டப்பட்டுள்ளது, பொருத்த முடியாது. |
| `engine.match.exclude.notificationCap` | {name} already had {cap} notifications this week (their limit). | {name} ට මෙම සතියේ දැනුම්දීම් {cap} ක් (සීමාව) දැනටමත් ලැබී ඇත. | {name} இந்த வாரம் ஏற்கனவே {cap} அறிவிப்புகளைப் பெற்றுள்ளார் (வரம்பு). |
| `engine.match.exclude.pointClosed` | {point} is closed at the arrival time ({arrival}). | පැමිණෙන වේලාවේදී ({arrival}) {point} වසා ඇත. | வருகை நேரத்தில் ({arrival}) {point} மூடப்பட்டிருக்கும். |
| `engine.match.exclude.tooSlow` | {name} would arrive at {arrival}, after the latest safe arrival ({latest}). | {name} {arrival} ට පැමිණෙනු ඇත, එය අවසන් ආරක්ෂිත පැමිණීමට ({latest}) පසුවය. | {name} {arrival} மணிக்கு வருவார், இது கடைசி பாதுகாப்பான வருகைக்கு ({latest}) பிறகு. |
| `engine.match.exclude.unavailable` | {name} isn't available right now. | {name} දැන් ලබා ගත නොහැක. | {name} இப்போது கிடைக்கவில்லை. |
| `engine.match.reason.capacity` | Carries {portions} of {capacity} portions. | කොටස් {capacity} න් {portions} ක් ගෙන යයි. | {capacity} இல் {portions} பங்குகளை எடுத்துச் செல்கிறது. |
| `engine.match.reason.demandAll` | {point} still needs about {meals} meals tonight. | {point} ට අද රාත්‍රියේ තවමත් ආහාර වේල් {meals} ක් පමණ අවශ්‍යයි. | {point} க்கு இன்றிரவு இன்னும் சுமார் {meals} உணவுகள் தேவை. |
| `engine.match.reason.demandPart` | {point} can only take about {meals} more meals tonight. | {point} ට අද රාත්‍රියේ තවත් ආහාර වේල් {meals} ක් පමණක් ගත හැක. | {point} இன்றிரவு இன்னும் சுமார் {meals} உணவுகளை மட்டுமே ஏற்க முடியும். |
| `engine.match.reason.detour` | A {minutes}-minute detour from {name}'s usual route. | {name} ගේ සුපුරුදු මාර්ගයෙන් මිනිත්තු {minutes} ක අපගමනයක්. | {name} இன் வழக்கமான பாதையிலிருந்து {minutes} நிமிட மாற்றுவழி. |
| `engine.match.reason.dietaryMet` | Meets {point}'s dietary needs. | {point} හි ආහාර අවශ්‍යතා සපුරයි. | {point} இன் உணவுத் தேவைகளைப் பூர்த்தி செய்கிறது. |
| `engine.match.reason.dietaryMissed` | Doesn't meet {point}'s dietary needs. | {point} හි ආහාර අවශ්‍යතා සපුරන්නේ නැත. | {point} இன் உணவுத் தேவைகளைப் பூர்த்தி செய்யவில்லை. |
| `engine.match.reason.dietaryNone` | {point} has no dietary restrictions. | {point} හි ආහාර සීමා නැත. | {point} க்கு உணவுக் கட்டுப்பாடுகள் இல்லை. |
| `engine.match.reason.fairness` | {name} was already offered {offers} rescues today, so others get a turn (−{penalty}). | {name} ට අද දැනටමත් බේරා ගැනීම් {offers} ක් පිරිනමා ඇත, එබැවින් අනෙක් අයට අවස්ථාව (−{penalty}). | {name} க்கு இன்று ஏற்கனவே {offers} மீட்புகள் வழங்கப்பட்டன, எனவே மற்றவர்களுக்கு வாய்ப்பு (−{penalty}). |
| `engine.match.reason.onRoute` | Both stops are on {name}'s usual route. | නැවතුම් දෙකම {name} ගේ සුපුරුදු මාර්ගයේ ඇත. | இரண்டு நிறுத்தங்களும் {name} இன் வழக்கமான பாதையில் உள்ளன. |
| `engine.match.reason.timeLate` | Would arrive too close to the safety limit. | ආරක්ෂක සීමාවට ඉතා ආසන්නව පැමිණෙනු ඇත. | பாதுகாப்பு வரம்புக்கு மிக அருகில் வந்தடையும். |
| `engine.match.reason.timeMargin` | Arrives {minutes} min before the Safety Clock runs out. | ආරක්ෂක ඔරලෝසුව අවසන් වීමට මිනිත්තු {minutes} කට පෙර පැමිණේ. | பாதுகாப்பு கடிகாரம் முடிவதற்கு {minutes} நிமிடங்கள் முன் வந்தடையும். |
| `engine.points.cancelled` | Cancelled rescues earn no points. | අවලංගු කළ බේරා ගැනීම් සඳහා ලකුණු නැත. | ரத்து செய்யப்பட்ட மீட்புகளுக்கு புள்ளிகள் இல்லை. |
| `engine.points.capped` | Daily limit of {cap} points reached. | දෛනික ලකුණු සීමාව {cap} ළඟා විය. | தினசரி {cap} புள்ளி வரம்பு எட்டப்பட்டது. |
| `engine.points.confirmed` | Host confirmed safe receipt: +{points}. | සත්කාරකයා ආරක්ෂිතව ලැබුණු බව තහවුරු කළේය: +{points}. | விருந்தோம்புநர் பாதுகாப்பான பெறுதலை உறுதிப்படுத்தினார்: +{points}. |
| `engine.points.onTime` | On time: +{points}. | නියමිත වේලාවට: +{points}. | சரியான நேரத்தில்: +{points}. |
| `engine.points.pending` | Points are released only after the host confirms safe receipt. | සත්කාරකයා ආරක්ෂිතව ලැබුණු බව තහවුරු කළ පසු පමණක් ලකුණු ලැබේ. | விருந்தோம்புநர் பாதுகாப்பான பெறுதலை உறுதிப்படுத்திய பின்னரே புள்ளிகள் வழங்கப்படும். |
| `engine.points.rejected` | Food was rejected at the Point: 0 points for everyone. | ආහාර ස්ථානයේදී ප්‍රතික්ෂේප විය: සැමට ලකුණු 0 යි. | மையத்தில் உணவு நிராகரிக்கப்பட்டது: அனைவருக்கும் 0 புள்ளிகள். |
| `engine.safety.explain.hot_held` | Cooked at {cookedAt} and kept hot above 60 °C: safe for {hours} hours, so until {safeUntil}. | {cookedAt} ට පිසූ අතර 60 °C ට වඩා උණුසුම්ව තබා ඇත: පැය {hours} ක් ආරක්ෂිතයි, එබැවින් {safeUntil} දක්වා. | {cookedAt} மணிக்கு சமைத்து 60 °C க்கு மேல் சூடாக வைக்கப்பட்டது: {hours} மணி நேரம் பாதுகாப்பானது, எனவே {safeUntil} வரை. |
| `engine.safety.explain.refrigerated` | Cooked at {cookedAt} and refrigerated: safe for {hours} hours, so until {safeUntil}. | {cookedAt} ට පිසූ අතර ශීතකරණයේ තබා ඇත: පැය {hours} ක් ආරක්ෂිතයි, එබැවින් {safeUntil} දක්වා. | {cookedAt} மணிக்கு சமைத்து குளிர்சாதனத்தில் வைக்கப்பட்டது: {hours} மணி நேரம் பாதுகாப்பானது, எனவே {safeUntil} வரை. |
| `engine.safety.explain.room_temp` | Cooked at {cookedAt} and kept at room temperature: safe for {hours} hours (WHO Five Keys), so until {safeUntil}. | {cookedAt} ට පිසූ අතර කාමර උෂ්ණත්වයේ තබා ඇත: පැය {hours} ක් ආරක්ෂිතයි (WHO Five Keys), එබැවින් {safeUntil} දක්වා. | {cookedAt} மணிக்கு சமைத்து அறை வெப்பநிலையில் வைக்கப்பட்டது: {hours} மணி நேரம் பாதுகாப்பானது (WHO Five Keys), எனவே {safeUntil} வரை. |
| `engine.screening.block.expired` | Past its Safety Clock limit. | ආරක්ෂක ඔරලෝසු සීමාව ඉක්මවා ඇත. | பாதுகாப்பு கடிகார வரம்பைத் தாண்டிவிட்டது. |
| `engine.screening.block.rawAtRoomTemp` | Raw meat or fish kept at room temperature. | අමු මස් හෝ මාළු කාමර උෂ්ණත්වයේ තබා ඇත. | பச்சை இறைச்சி அல்லது மீன் அறை வெப்பநிலையில் வைக்கப்பட்டுள்ளது. |
| `engine.screening.check.allergens` | Allergens not confirmed by the donor. | පරිත්‍යාගශීලියා ආසාත්මිකතා තහවුරු කර නැත. | ஒவ்வாமைப் பொருட்களை நன்கொடையாளர் உறுதிப்படுத்தவில்லை. |
| `engine.screening.check.dairyEgg` | Dairy or egg dish at room temperature for {minutes} min. | කිරි හෝ බිත්තර ආහාරයක් මිනිත්තු {minutes} ක් කාමර උෂ්ණත්වයේ. | பால் அல்லது முட்டை உணவு {minutes} நிமிடங்கள் அறை வெப்பநிலையில். |
| `engine.screening.check.large` | {portions} portions is unusually large: confirm the count. | කොටස් {portions} ක් අසාමාන්‍ය ලෙස විශාලයි: ගණන තහවුරු කරන්න. | {portions} பங்குகள் வழக்கத்துக்கு மாறாக அதிகம்: எண்ணிக்கையை உறுதிப்படுத்தவும். |
| `engine.screening.ok` | No rule flagged this listing. The host still checks it on arrival. | කිසිදු නීතියක් මෙම ලැයිස්තුව සලකුණු කළේ නැත. පැමිණි විට සත්කාරකයා තවමත් එය පරීක්ෂා කරයි. | எந்த விதியும் இந்தப் பட்டியலைக் குறிக்கவில்லை. வந்தவுடன் விருந்தோம்புநர் இன்னும் சரிபார்ப்பார். |

## exceptions

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `exceptions.alternatives.body` | Food that can't go to people can go to compost or animal feed instead of the bin. These partners collect in the area. | මිනිසුන්ට දිය නොහැකි ආහාර කුණු බඳුනට දමනවා වෙනුවට කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යැවිය හැකියි. මෙම හවුල්කරුවන් ප්‍රදේශයෙන් එකතු කරයි. | மக்களுக்கு வழங்க முடியாத உணவை குப்பைக்கு பதிலாக உரம் அல்லது கால்நடை தீவனத்துக்கு அனுப்பலாம். இந்தப் பங்காளிகள் இப்பகுதியில் சேகரிக்கிறார்கள். |
| `exceptions.alternatives.fictional` | Fictional partners for the prototype. | මූලාකෘතිය සඳහා කල්පිත හවුල්කරුවන්. | முன்மாதிரிக்கான கற்பனைப் பங்காளிகள். |
| `exceptions.alternatives.kinds.animalFeed` | Animal feed | සත්ව ආහාර | கால்நடை தீவனம் |
| `exceptions.alternatives.kinds.compost` | Compost | කොම්පෝස්ට් | உரம் |
| `exceptions.alternatives.title` | It can still do good | එයට තවමත් යහපතක් කළ හැකියි | இது இன்னும் பயன்படலாம் |
| `exceptions.block.notYou` | Thank you for thinking of others. This is a food-safety rule, not a judgement on your kitchen. | අන් අය ගැන සිතීමට ස්තූතියි. මෙය ආහාර ආරක්ෂණ නීතියක් මිස ඔබේ කුස්සිය ගැන තීරණයක් නොවේ. | மற்றவர்களை நினைத்ததற்கு நன்றி. இது உணவுப் பாதுகாப்பு விதி, உங்கள் சமையலறை பற்றிய மதிப்பீடு அல்ல. |
| `exceptions.block.title` | This food can't be shared with people | මෙම ආහාර මිනිසුන් සමඟ බෙදාගත නොහැකියි | இந்த உணவை மக்களுடன் பகிர முடியாது |
| `exceptions.block.why.expired` | Its 2-hour safety window has already passed, so it isn't safe to eat now. | එහි පැය 2 ආරක්ෂිත කාලය දැනටමත් ඉක්මවා ඇති නිසා දැන් කෑමට ආරක්ෂිත නැහැ. | இதன் 2 மணி நேர பாதுகாப்பு நேரம் கடந்துவிட்டது, எனவே இப்போது உண்ண பாதுகாப்பானது அல்ல. |
| `exceptions.block.why.rawAtRoomTemp` | Raw fish, meat or eggs can't be shared at room temperature: they can make people ill within hours. | අමු මාළු, මස් හෝ බිත්තර කාමර උෂ්ණත්වයේ බෙදාගත නොහැකියි: පැය කිහිපයකින් අසනීප විය හැකියි. | பச்சை மீன், இறைச்சி அல்லது முட்டையை அறை வெப்பநிலையில் பகிர முடியாது: சில மணி நேரத்தில் நோய் உண்டாக்கலாம். |
| `exceptions.check.confirm.allergens` | I've checked the allergens and listed them on the label | මම ඇලර්ජන පරීක්ෂා කර ලේබලයේ සඳහන් කළෙමි | ஒவ்வாமைப் பொருட்களைச் சரிபார்த்து லேபிளில் குறிப்பிட்டுள்ளேன் |
| `exceptions.check.confirm.dairyEgg` | I confirm it was kept covered and cool, and is still fine to eat | එය ආවරණය කර සිසිල්ව තබා ඇති බවත් තවමත් කෑමට සුදුසු බවත් මම තහවුරු කරමි | இது மூடி குளிர்ச்சியாக வைக்கப்பட்டது, இன்னும் உண்ணத் தகுந்தது என உறுதிப்படுத்துகிறேன் |
| `exceptions.check.confirm.large` | I confirm the portion count is right and it's packed to carry | කොටස් ගණන නිවැරදි බවත් ගෙනයාමට ඇසුරුම් කර ඇති බවත් මම තහවුරු කරමි | பங்குகளின் எண்ணிக்கை சரி, எடுத்துச் செல்லப் பொதி செய்யப்பட்டது என உறுதிப்படுத்துகிறேன் |
| `exceptions.check.host` | The host will see "⚠ check on arrival" with these items. | සත්කාරකයාට මෙම කරුණු සමඟ "⚠ පැමිණි විට පරීක්ෂා කරන්න" පෙනේ. | விருந்தோம்புநர் இவற்றுடன் "⚠ வந்தவுடன் சரிபார்க்கவும்" எனக் காண்பார். |
| `exceptions.check.hostIntro` | {donor} confirmed these. Please look at them first: | {donor} මේවා තහවුරු කළා. කරුණාකර පළමුව මේවා බලන්න: | {donor} இவற்றை உறுதிப்படுத்தினார். முதலில் இவற்றைப் பாருங்கள்: |
| `exceptions.check.intro` | Fix these in the form, or tick each one to confirm it. Nobody is asked to collect until every item is done. | මේවා පෝරමයේ නිවැරදි කරන්න, නැතහොත් තහවුරු කිරීමට එකින් එක සලකුණු කරන්න. සියල්ල අවසන් වන තුරු කිසිවෙකුගෙන් එකතු කරන්නැයි ඉල්ලන්නේ නැහැ. | இவற்றை படிவத்தில் சரிசெய்யுங்கள், அல்லது ஒவ்வொன்றையும் உறுதிப்படுத்த டிக் செய்யுங்கள். எல்லாம் முடியும் வரை யாரிடமும் சேகரிக்கக் கேட்கப்படாது. |
| `exceptions.check.legend` | Items to confirm | තහවුරු කළ යුතු දේ | உறுதிப்படுத்த வேண்டியவை |
| `exceptions.check.liveHost` | The host will check the items you confirmed on arrival. | ඔබ තහවුරු කළ කරුණු සත්කාරකයා පැමිණි විට පරීක්ෂා කරයි. | நீங்கள் உறுதிப்படுத்தியவற்றை விருந்தோம்புநர் வந்தவுடன் சரிபார்ப்பார். |
| `exceptions.check.onHold` | Saved but on hold: confirm or fix each item on the rescue page. | සුරැකිණි නමුත් රඳවා ඇත: ගලවාගැනීමේ පිටුවේ එක් එක් කරුණ තහවුරු කරන්න හෝ නිවැරදි කරන්න. | சேமிக்கப்பட்டது ஆனால் நிறுத்தப்பட்டுள்ளது: மீட்புப் பக்கத்தில் ஒவ்வொன்றையும் உறுதிப்படுத்துங்கள் அல்லது சரிசெய்யுங்கள். |
| `exceptions.check.publish` | Confirm and publish | තහවුරු කර ප්‍රකාශ කරන්න | உறுதிப்படுத்தி வெளியிடவும் |
| `exceptions.check.title` | Please check a few things first | කරුණාකර පළමුව කරුණු කිහිපයක් පරීක්ෂා කරන්න | முதலில் சில விஷயங்களைச் சரிபார்க்கவும் |
| `exceptions.collect.ask` | {portions} portions of {dish} at {donor}: no volunteer can take it in time. | {donor} හි {dish} කොටස් {portions}: කිසිදු ස්වේච්ඡා සේවකයෙකුට කලට ගත නොහැකියි. | {donor} இல் {dish} {portions} பங்குகள்: எந்தத் தன்னார்வலரும் நேரத்தில் எடுக்க முடியாது. |
| `exceptions.collect.back` | We have it here | එය අප ළඟ ඇත | இது எங்களிடம் உள்ளது |
| `exceptions.collect.backDone` | Marked as arrived. Please do the arrival check. | පැමිණි ලෙස සලකුණු කළා. කරුණාකර පැමිණීමේ පරීක්ෂාව කරන්න. | வந்ததாகக் குறிக்கப்பட்டது. வருகைச் சரிபார்ப்பைச் செய்யுங்கள். |
| `exceptions.collect.hint` | If your team can fetch it, say yes. You'll check it on arrival as usual. | ඔබේ කණ්ඩායමට එය ගෙනා හැකි නම්, ඔව් කියන්න. සුපුරුදු පරිදි පැමිණි විට පරීක්ෂා කරන්න. | உங்கள் குழுவால் எடுத்து வர முடிந்தால், ஆம் என்று சொல்லுங்கள். வழக்கம்போல வந்தவுடன் சரிபார்ப்பீர்கள். |
| `exceptions.collect.no` | Not tonight | අද රෑ නැහැ | இன்றிரவு முடியாது |
| `exceptions.collect.noDone` | No problem. The volunteers asked can still say yes. | ගැටලුවක් නැහැ. ඇසූ ස්වේච්ඡා සේවකයන්ට තවමත් එකඟ විය හැකියි. | பரவாயில்லை. கேட்கப்பட்ட தன்னார்வலர்கள் இன்னும் ஒப்புக்கொள்ளலாம். |
| `exceptions.collect.title` | Can you collect? | ඔබට එකතු කළ හැකිද? | நீங்கள் சேகரிக்க முடியுமா? |
| `exceptions.collect.yes` | Yes, we'll collect | ඔව්, අපි එකතු කරමු | ஆம், நாங்கள் சேகரிப்போம் |
| `exceptions.collect.yesDone` | Thank you. {donor} knows you're on your way. | ස්තූතියි. ඔබ එන බව {donor} දනී. | நன்றி. நீங்கள் வருவதை {donor} அறிவார். |
| `exceptions.expired.body` | Nobody could reach it before {time}, so it's locked and won't go to people. That's not on you: thank you for trying. It can still go to compost or animal feed. | {time} ට පෙර කිසිවෙකුට එය වෙත ළඟා විය නොහැකි වූ නිසා එය අගුළු දමා ඇති අතර මිනිසුන්ට නොයයි. එය ඔබේ වරදක් නොවේ: උත්සාහයට ස්තූතියි. එය තවමත් කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යා හැකියි. | {time} க்கு முன் யாரும் அடைய முடியவில்லை, எனவே இது பூட்டப்பட்டது, மக்களுக்குச் செல்லாது. இது உங்கள் தவறு அல்ல: முயற்சிக்கு நன்றி. இது இன்னும் உரம் அல்லது கால்நடை தீவனத்துக்குச் செல்லலாம். |
| `exceptions.expired.title` | The safety window has closed | ආරක්ෂිත කාලය අවසන් | பாதுகாப்பு நேரம் முடிந்தது |
| `exceptions.failed` | That didn't work. Please try again. | එය සාර්ථක වුණේ නැහැ. කරුණාකර නැවත උත්සාහ කරන්න. | அது வேலை செய்யவில்லை. மீண்டும் முயற்சிக்கவும். |
| `exceptions.looking.askNow` | Ask the Point and more volunteers now | දැන්ම ස්ථානයෙන් සහ තවත් ස්වේච්ඡා සේවකයන්ගෙන් අසන්න | இப்போதே மையத்திடமும் மேலும் தன்னார்வலர்களிடமும் கேளுங்கள் |
| `exceptions.looking.askedNow` | Asked the nearest Point and more volunteers. | ළඟම ස්ථානයෙන් සහ තවත් ස්වේච්ඡා සේවකයන්ගෙන් ඇසුවා. | அருகிலுள்ள மையத்திடமும் மேலும் தன்னார்வலர்களிடமும் கேட்டோம். |
| `exceptions.looking.auto` | After {time} (under {minutes} minutes left) we'll also ask the nearest Dansal Point and 3 volunteers at once. | {time} ට (මිනිත්තු {minutes} ට අඩු කාලයක් ඉතිරි විට) අපි ළඟම දන්සල් ස්ථානයෙන් සහ ස්වේච්ඡා සේවකයන් 3 දෙනෙකුගෙන් එකවර අසමු. | {time} மணிக்கு ({minutes} நிமிடங்களுக்கும் குறைவாக இருக்கும்போது) அருகிலுள்ள தன்சல் மையத்திடமும் 3 தன்னார்வலர்களிடமும் ஒரே நேரத்தில் கேட்போம். |
| `exceptions.looking.keepWaiting` | Keep waiting | දිගටම රැඳී සිටින්න | தொடர்ந்து காத்திருங்கள் |
| `exceptions.looking.noYes` | Nobody has said yes yet. We're asking the next volunteers on the way. | තවම කිසිවෙකු එකඟ වී නැහැ. අපි ඊළඟ ස්වේච්ඡා සේවකයන්ගෙන් අසමින් සිටිමු. | இன்னும் யாரும் ஒப்புக்கொள்ளவில்லை. அடுத்த தன்னார்வலர்களிடம் கேட்கிறோம். |
| `exceptions.looking.noneFit` | Nobody travelling your way right now can carry this much. | දැන් ඔබේ පැත්තට යන කිසිවෙකුට මෙපමණ ප්‍රමාණයක් ගෙනයා නොහැකියි. | இப்போது உங்கள் வழியில் செல்லும் யாராலும் இவ்வளவு எடுத்துச் செல்ல முடியாது. |
| `exceptions.looking.title` | Still looking… | තවමත් සොයමින්… | இன்னும் தேடுகிறோம்… |
| `exceptions.looking.waiting` | OK. We'll keep looking and let you know. | හරි. අපි දිගටම සොයා ඔබට දන්වන්නෙමු. | சரி. தொடர்ந்து தேடி உங்களுக்குத் தெரிவிப்போம். |
| `exceptions.rejected.title` | Not accepted at the Point | ස්ථානයේදී පිළිගත්තේ නැහැ | மையத்தில் ஏற்கப்படவில்லை |
| `exceptions.widened.body` | We asked {point} ("Can you collect?") and {count} volunteers at once. The first yes takes it. | අපි {point} ගෙන් ("ඔබට එකතු කළ හැකිද?") සහ ස්වේච්ඡා සේවකයන් {count} දෙනෙකුගෙන් එකවර ඇසුවා. පළමු එකඟතාවය ලැබෙන අය එය ගනී. | {point} இடமும் ("நீங்கள் சேகரிக்க முடியுமா?") {count} தன்னார்வலர்களிடமும் ஒரே நேரத்தில் கேட்டோம். முதலில் ஒப்புக்கொள்பவர் எடுப்பார். |
| `exceptions.widened.left` | {minutes} minutes left on the Safety Clock. | ආරක්ෂිත ඔරලෝසුවේ මිනිත්තු {minutes} ක් ඉතිරියි. | பாதுகாப்புக் கடிகாரத்தில் {minutes} நிமிடங்கள் உள்ளன. |
| `exceptions.widened.title` | We've widened the search | අපි සෙවීම පුළුල් කළා | தேடலை விரிவுபடுத்தினோம் |
| `exceptions.widened.volunteersOnly` | We asked {count} volunteers at once. The first yes takes it. | අපි ස්වේච්ඡා සේවකයන් {count} දෙනෙකුගෙන් එකවර ඇසුවා. පළමු එකඟතාවය ලැබෙන අය එය ගනී. | {count} தன்னார்வலர்களிடம் ஒரே நேரத்தில் கேட்டோம். முதலில் ஒப்புக்கொள்பவர் எடுப்பார். |
| `exceptions.withdraw` | Withdraw listing | ලැයිස්තුව ඉවත් කරන්න | பட்டியலைத் திரும்பப் பெறவும் |
| `exceptions.withdrawn` | Listing withdrawn. Nobody will be asked to collect it. | ලැයිස්තුව ඉවත් කළා. එකතු කරන්නැයි කිසිවෙකුගෙන් ඉල්ලන්නේ නැහැ. | பட்டியல் திரும்பப் பெறப்பட்டது. யாரிடமும் சேகரிக்கக் கேட்கப்படாது. |
| `exceptions.zeroPoints` | No points are given for this rescue. | මෙම ගලවාගැනීම සඳහා ලකුණු ලබා දෙන්නේ නැහැ. | இந்த மீட்புக்குப் புள்ளிகள் வழங்கப்படாது. |

## gamification

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `gamification.badges.earned` | Earned | ලැබුණා | பெற்றது |
| `gamification.badges.hint` | For safe, reliable habits. Never for kilograms or numbers of people. | ආරක්ෂිත, විශ්වාසදායක පුරුදු සඳහා. කිලෝග්‍රෑම් හෝ මිනිසුන් ගණන සඳහා කිසිදා නැත. | பாதுகாப்பான, நம்பகமான பழக்கங்களுக்காக. கிலோகிராம் அல்லது மக்கள் எண்ணிக்கைக்காக ஒருபோதும் இல்லை. |
| `gamification.badges.locked` | Locked | අගුළු දමා ඇත | பூட்டப்பட்டது |
| `gamification.badges.progress` | {current}/{target} | {current}/{target} | {current}/{target} |
| `gamification.badges.progressLabel` | Progress towards {badge} | {badge} දක්වා ප්‍රගතිය | {badge} நோக்கிய முன்னேற்றம் |
| `gamification.badges.title` | Badges | ලාංඡන | பதக்கங்கள் |
| `gamification.badges.unlocked` | Badge earned: {badge} | ලාංඡනය ලැබුණා: {badge} | பதக்கம் பெற்றீர்கள்: {badge} |
| `gamification.donorProfile.address` | Address | ලිපිනය | முகவரி |
| `gamification.donorProfile.description` | Points and badges for Sunrise Bakery. Points come only from host-confirmed safe rescues. | Sunrise Bakery සඳහා ලකුණු සහ ලාංඡන. ලකුණු ලැබෙන්නේ ස්ථානය තහවුරු කළ ආරක්ෂිත බේරාගැනීම්වලින් පමණි. | Sunrise Bakery க்கான புள்ளிகள் மற்றும் பதக்கங்கள். மையம் உறுதிசெய்த பாதுகாப்பான மீட்புகளிலிருந்து மட்டுமே புள்ளிகள். |
| `gamification.donorProfile.owner` | Owner | හිමිකරු | உரிமையாளர் |
| `gamification.links.community` | Community and team league | ප්‍රජාව සහ කණ්ඩායම් ලීගය | சமூகம் மற்றும் அணி லீக் |
| `gamification.links.rules` | How points work | ලකුණු ක්‍රියා කරන ආකාරය | புள்ளிகள் எப்படி வேலை செய்கின்றன |
| `gamification.months.apr` | Apr | අප්‍රේ | ஏப் |
| `gamification.months.aug` | Aug | අගෝ | ஆக |
| `gamification.months.dec` | Dec | දෙසැ | டிச |
| `gamification.months.feb` | Feb | පෙබ | பிப் |
| `gamification.months.jan` | Jan | ජන | ஜன |
| `gamification.months.jul` | Jul | ජූලි | ஜூலை |
| `gamification.months.jun` | Jun | ජූනි | ஜூன் |
| `gamification.months.mar` | Mar | මාර් | மார் |
| `gamification.months.may` | May | මැයි | மே |
| `gamification.months.nov` | Nov | නොවැ | நவ |
| `gamification.months.oct` | Oct | ඔක් | அக் |
| `gamification.months.sep` | Sep | සැප් | செப் |
| `gamification.points.capBody` | More rescues today still feed people, but earn no extra points. The cap keeps this about safe, steady help, not a race. | අද තවත් බේරාගැනීම් තවමත් මිනිසුන්ට ආහාර දෙයි, නමුත් අමතර ලකුණු නැත. සීමාව මෙය තරඟයක් නොව ආරක්ෂිත, ස්ථාවර උදව්වක් ලෙස තබයි. | இன்று மேலும் மீட்புகள் இன்னும் மக்களுக்கு உணவளிக்கும், ஆனால் கூடுதல் புள்ளிகள் இல்லை. வரம்பு இதைப் போட்டியாக அல்ல, பாதுகாப்பான நிலையான உதவியாக வைக்கிறது. |
| `gamification.points.capTitle` | You reached today's cap of {cap} points | ඔබ අද ලකුණු {cap} සීමාවට ළඟා විය | இன்றைய {cap} புள்ளி வரம்பை அடைந்துவிட்டீர்கள் |
| `gamification.points.cols.points` | Points | ලකුණු | புள்ளிகள் |
| `gamification.points.cols.rescue` | Rescue | බේරාගැනීම | மீட்பு |
| `gamification.points.cols.when` | When | කවදා | எப்போது |
| `gamification.points.cols.why` | Why | හේතුව | ஏன் |
| `gamification.points.emptyBody` | Points appear here after a host confirms safe receipt of a rescue. | ස්ථානය ආරක්ෂිතව ලැබුණු බව තහවුරු කළ පසු ලකුණු මෙහි පෙනේ. | மீட்பு பாதுகாப்பாகப் பெறப்பட்டதை மையம் உறுதிசெய்த பின் புள்ளிகள் இங்கே தோன்றும். |
| `gamification.points.emptyTitle` | No points yet | තවම ලකුණු නැත | இன்னும் புள்ளிகள் இல்லை |
| `gamification.points.ledger` | Points ledger | ලකුණු ලේඛනය | புள்ளிப் பதிவேடு |
| `gamification.points.ledgerHint` | Every entry comes from a host confirmation. Food rejected at the Point earns 0 for everyone. | සෑම ඇතුළත් කිරීමක්ම ස්ථානයේ තහවුරුවකින් පැමිණේ. ප්‍රතික්ෂේප කළ ආහාර සැමට 0යි. | ஒவ்வொரு பதிவும் மையத்தின் உறுதிப்படுத்தலிலிருந்து வருகிறது. நிராகரிக்கப்பட்ட உணவு அனைவருக்கும் 0. |
| `gamification.points.pendingCount` | Waiting for the host | ස්ථානයේ තහවුරුව බලාපොරොත්තුවෙන් | மையத்தின் உறுதிப்படுத்தலுக்காக |
| `gamification.points.pendingHint` | Points are released only when the host confirms the food arrived safe. | ආහාර ආරක්ෂිතව පැමිණි බව ස්ථානය තහවුරු කළ විට පමණක් ලකුණු ලැබේ. | உணவு பாதுகாப்பாக வந்ததை மையம் உறுதிசெய்தால் மட்டுமே புள்ளிகள் வழங்கப்படும். |
| `gamification.points.pendingTitle` | Pending: not points yet | බලාපොරොත්තුවෙන්: තවම ලකුණු නොවේ | நிலுவையில்: இன்னும் புள்ளிகள் இல்லை |
| `gamification.points.title` | Points | ලකුණු | புள்ளிகள் |
| `gamification.points.today` | Today (daily cap) | අද (දෛනික සීමාව) | இன்று (தினசரி வரம்பு) |
| `gamification.points.total` | Total points | මුළු ලකුණු | மொத்தப் புள்ளிகள் |
| `gamification.points.upTo` | up to {points} points after confirmation | තහවුරු කළ පසු ලකුණු {points} දක්වා | உறுதிப்படுத்திய பின் {points} புள்ளிகள் வரை |
| `gamification.quiz.check` | Check answers | පිළිතුරු පරීක්ෂා කරන්න | பதில்களைச் சரிபார் |
| `gamification.quiz.description` | Five quick questions on keeping cooked food safe. Get all five right to earn the badge. | පිසූ ආහාර ආරක්ෂිතව තබා ගැනීම ගැන ඉක්මන් ප්‍රශ්න පහක්. ලාංඡනයට පහම නිවැරදි විය යුතුය. | சமைத்த உணவைப் பாதுகாப்பாக வைப்பது பற்றிய ஐந்து விரைவுக் கேள்விகள். பதக்கம் பெற ஐந்தும் சரியாக இருக்க வேண்டும். |
| `gamification.quiz.notYet` | {right} of {total} right. Read the tips and try again. | {total}න් {right}ක් නිවැරදියි. ඉඟි කියවා නැවත උත්සාහ කරන්න. | {total} இல் {right} சரி. குறிப்புகளைப் படித்து மீண்டும் முயற்சிக்கவும். |
| `gamification.quiz.open` | Take the quiz | ප්‍රශ්නාවලිය කරන්න | வினாடி வினா செய் |
| `gamification.quiz.options.car` | In a closed box in the car | මෝටර් රථයේ වසා ඇති පෙට්ටියක | காரில் மூடிய பெட்டியில் |
| `gamification.quiz.options.cold` | Together, if it's cold | සීතල නම් එකට | குளிராக இருந்தால் ஒன்றாக |
| `gamification.quiz.options.counter` | On the counter with a lid | පියනක් සමඟ මේසය මත | மூடியுடன் மேசையில் |
| `gamification.quiz.options.dontServe` | Not serve it, and choose “Can't accept” | බෙදන්න එපා, “පිළිගත නොහැක” තෝරන්න | பரிமாற வேண்டாம், “ஏற்க முடியாது” என்பதைத் தேர்ந்தெடுக்கவும் |
| `gamification.quiz.options.fridge` | In a fridge at 5 °C or below | 5 °C හෝ අඩු ශීතකරණයක | 5 °C அல்லது குறைவான குளிர்சாதனப் பெட்டியில் |
| `gamification.quiz.options.gloves` | Put gloves on dirty hands | අපිරිසිදු අත්වලට අත්වැසුම් දමන්න | அழுக்குக் கைகளில் கையுறை அணியவும் |
| `gamification.quiz.options.repack` | Repack it and serve it | නැවත ඇසුරුම් කර බෙදන්න | மீண்டும் பொதி செய்து பரிமாறவும் |
| `gamification.quiz.options.sameBox` | In the same box if it has a lid | පියනක් ඇත්නම් එකම පෙට්ටියේ | மூடி இருந்தால் ஒரே பெட்டியில் |
| `gamification.quiz.options.separate` | In separate, closed containers | වෙනම, වසා ඇති බඳුන්වල | தனித்தனி, மூடிய கொள்கலன்களில் |
| `gamification.quiz.options.serveFast` | Serve it quickly before it spoils | නරක් වීමට පෙර ඉක්මනින් බෙදන්න | கெடுவதற்கு முன் விரைவாகப் பரிமாறவும் |
| `gamification.quiz.options.sixHours` | Up to 6 hours | පැය 6ක් දක්වා | 6 மணி நேரம் வரை |
| `gamification.quiz.options.smell` | Until it smells bad | නරක සුවඳ එන තුරු | கெட்ட வாசனை வரும் வரை |
| `gamification.quiz.options.soap` | Wash them with soap and clean water | සබන් සහ පිරිසිදු ජලයෙන් සෝදන්න | சவர்க்காரம் மற்றும் சுத்தமான நீரால் கழுவவும் |
| `gamification.quiz.options.twoHours` | Up to 2 hours | පැය 2ක් දක්වා | 2 மணி நேரம் வரை |
| `gamification.quiz.options.wipe` | Wipe them on a cloth | රෙද්දකින් පිසදමන්න | துணியில் துடைக்கவும் |
| `gamification.quiz.questions.damaged.q` | Food arrives with a torn bag. What should the host do? | ඉරුණු බෑගයක ආහාර පැමිණේ. ස්ථානය කුමක් කළ යුතුද? | கிழிந்த பையில் உணவு வருகிறது. மையம் என்ன செய்ய வேண்டும்? |
| `gamification.quiz.questions.damaged.why` | Damaged packaging means the food may be contaminated: don't serve it. Rejected food earns no points, and no one is blamed. | හානි වූ ඇසුරුම යනු ආහාර දූෂිත විය හැකි බවයි: බෙදන්න එපා. ප්‍රතික්ෂේප කළ ආහාරවලට ලකුණු නැත, කිසිවෙකුට දොස් නැත. | சேதமடைந்த பொதி என்றால் உணவு மாசுபட்டிருக்கலாம்: பரிமாற வேண்டாம். நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை, யாரும் குற்றம் சாட்டப்படுவதில்லை. |
| `gamification.quiz.questions.hands.q` | Before handling cooked food you should… | පිසූ ආහාර අල්ලන්න පෙර ඔබ… | சமைத்த உணவைக் கையாளும் முன் நீங்கள்… |
| `gamification.quiz.questions.hands.why` | Wash hands with soap and clean water. Gloves don't replace clean hands. | සබන් සහ පිරිසිදු ජලයෙන් අත් සෝදන්න. අත්වැසුම් පිරිසිදු අත් වෙනුවට නොවේ. | சவர்க்காரம் மற்றும் சுத்தமான நீரால் கைகளைக் கழுவுங்கள். கையுறைகள் சுத்தமான கைகளுக்கு மாற்றல்ல. |
| `gamification.quiz.questions.keepCold.q` | Curry won't be served within 2 hours. Where should it go? | කරිය පැය 2ක් ඇතුළත බෙදන්නේ නැත. එය කොහේ තැබිය යුතුද? | கறி 2 மணி நேரத்துக்குள் பரிமாறப்படாது. அது எங்கே வைக்கப்பட வேண்டும்? |
| `gamification.quiz.questions.keepCold.why` | Chill it in a fridge at 5 °C or below. A car or a counter is not cold enough. | 5 °C හෝ අඩු ශීතකරණයක සිසිල් කරන්න. මෝටර් රථයක් හෝ මේසයක් ප්‍රමාණවත් සීතල නැත. | 5 °C அல்லது குறைவான குளிர்சாதனப் பெட்டியில் குளிர்விக்கவும். கார் அல்லது மேசை போதுமான குளிர் அல்ல. |
| `gamification.quiz.questions.roomTemp.q` | Cooked rice is left at room temperature. How long is it safe to serve? | පිසූ බත් කාමර උෂ්ණත්වයේ තබා ඇත. බෙදීමට කොපමණ කාලයක් ආරක්ෂිතද? | சமைத்த சோறு அறை வெப்பநிலையில் உள்ளது. எவ்வளவு நேரம் பரிமாறப் பாதுகாப்பானது? |
| `gamification.quiz.questions.roomTemp.why` | Cooked food at room temperature is safe for up to 2 hours (WHO Five Keys). A normal smell doesn't mean it's safe. | කාමර උෂ්ණත්වයේ පිසූ ආහාර පැය 2ක් දක්වා ආරක්ෂිතයි (WHO යතුරු පහ). සාමාන්‍ය සුවඳ ආරක්ෂිත බව අදහස් නොකරයි. | அறை வெப்பநிலையில் சமைத்த உணவு 2 மணி நேரம் வரை பாதுகாப்பானது (WHO ஐந்து விசைகள்). சாதாரண வாசனை பாதுகாப்பு என்று அர்த்தமல்ல. |
| `gamification.quiz.questions.separate.q` | How should raw and cooked food travel? | අමු සහ පිසූ ආහාර ගෙන යා යුත්තේ කෙසේද? | பச்சை மற்றும் சமைத்த உணவு எப்படிக் கொண்டு செல்லப்பட வேண்டும்? |
| `gamification.quiz.questions.separate.why` | Keep raw and cooked food in separate containers so germs can't spread. | විෂබීජ නොපැතිරෙන ලෙස අමු සහ පිසූ ආහාර වෙනම බඳුන්වල තබන්න. | கிருமிகள் பரவாமல் இருக்க பச்சை மற்றும் சமைத்த உணவைத் தனித்தனி கொள்கலன்களில் வையுங்கள். |
| `gamification.quiz.title` | Safe Starter quiz | ආරක්ෂිත ආරම්භය ප්‍රශ්නාවලිය | பாதுகாப்பான தொடக்க வினாடி வினா |
| `gamification.streak.forgiven` | Frozen weeks protected your streak from {count} missed missions. | ශීත කළ සති ඔබේ පෙළ මඟ හැරුණු මෙහෙයුම් {count}කින් ආරක්ෂා කළා. | உறைய வைத்த வாரங்கள் தவறிய {count} பணிகளிலிருந்து உங்கள் தொடரைப் பாதுகாத்தன. |
| `gamification.streak.freeze` | Tap to freeze | ශීත කිරීමට තට්ටු කරන්න | உறைய வைக்கத் தட்டவும் |
| `gamification.streak.freezeHint` | Exams or a holiday? Freeze up to {max} weeks a month. You won't get offers that week, and the streak is safe. {left} left this month. | විභාග හෝ නිවාඩුවක්ද? මසකට සති {max}ක් දක්වා ශීත කරන්න. එම සතියේ යෝජනා නොලැබේ, පෙළ ආරක්ෂිතයි. මෙම මාසයේ {left}ක් ඉතිරියි. | தேர்வுகள் அல்லது விடுமுறையா? மாதத்துக்கு {max} வாரங்கள் வரை உறைய வைக்கலாம். அந்த வாரம் வாய்ப்புகள் வராது, தொடர் பாதுகாப்பாக இருக்கும். இந்த மாதம் {left} மீதம். |
| `gamification.streak.freezeTitle` | Freeze a week | සතියක් ශීත කරන්න | ஒரு வாரத்தை உறைய வை |
| `gamification.streak.frozen` | Week of {week} frozen. No offers that week. | {week} සතිය ශීත කළා. එම සතියේ යෝජනා නැත. | {week} வாரம் உறைய வைக்கப்பட்டது. அந்த வாரம் வாய்ப்புகள் இல்லை. |
| `gamification.streak.frozenState` | Frozen | ශීත කර ඇත | உறைந்தது |
| `gamification.streak.noOffers` | This week is frozen: you won't get new offers. | මෙම සතිය ශීත කර ඇත: නව යෝජනා නොලැබේ. | இந்த வாரம் உறைந்துள்ளது: புதிய வாய்ப்புகள் வராது. |
| `gamification.streak.nowPrivate` | Your streak is private again. | ඔබේ පෙළ නැවත පෞද්ගලිකයි. | உங்கள் தொடர் மீண்டும் தனிப்பட்டது. |
| `gamification.streak.nowPublic` | Your streak now shows on the team page. | ඔබේ පෙළ දැන් කණ්ඩායම් පිටුවේ පෙනේ. | உங்கள் தொடர் இப்போது அணிப் பக்கத்தில் தெரியும். |
| `gamification.streak.private` | Private: only you see this unless you choose to share it. | පෞද්ගලිකයි: ඔබ බෙදා ගැනීමට තීරණය කරන තුරු ඔබට පමණක් පෙනේ. | தனிப்பட்டது: நீங்கள் பகிரத் தேர்ந்தெடுக்கும் வரை உங்களுக்கு மட்டுமே தெரியும். |
| `gamification.streak.refused.already` | That week is already frozen. | එම සතිය දැනටමත් ශීත කර ඇත. | அந்த வாரம் ஏற்கனவே உறைந்துள்ளது. |
| `gamification.streak.refused.monthLimit` | You can freeze at most {max} weeks a month. | මසකට උපරිම සති {max}ක් පමණක් ශීත කළ හැක. | மாதத்துக்கு அதிகபட்சம் {max} வாரங்களே உறைய வைக்கலாம். |
| `gamification.streak.refused.past` | That week has already passed. | එම සතිය දැනටමත් ගෙවී ගොස් ඇත. | அந்த வாரம் ஏற்கனவே கடந்துவிட்டது. |
| `gamification.streak.rules.decline` | Declining an offer, or “Can't make it” before the deadline, never breaks it. | යෝජනාවක් ප්‍රතික්ෂේප කිරීම හෝ කාලසීමාවට පෙර “යා නොහැක” කිසිදා එය බිඳ නොදමයි. | வாய்ப்பை மறுப்பது, அல்லது காலக்கெடுவுக்கு முன் “வர முடியாது” என்பது ஒருபோதும் அதை உடைக்காது. |
| `gamification.streak.rules.noShow` | A no-show after accepting breaks it. | පිළිගත් පසු නොපැමිණීම එය බිඳ දමයි. | ஏற்றுக்கொண்ட பின் வராமல் இருப்பது அதை உடைக்கும். |
| `gamification.streak.rules.onTime` | +1 for each mission delivered on time and confirmed safe by the host. | නියමිත වේලාවට ගෙන ගොස් ස්ථානය ආරක්ෂිත බව තහවුරු කළ සෑම මෙහෙයුමකටම +1. | சரியான நேரத்தில் வழங்கப்பட்டு மையம் பாதுகாப்பானது என உறுதிசெய்த ஒவ்வொரு பணிக்கும் +1. |
| `gamification.streak.showHint` | Your team and others on the community page will see it. Off by default. | ඔබේ කණ්ඩායමට සහ ප්‍රජා පිටුවේ අනෙක් අයට පෙනේ. පෙරනිමියෙන් අක්‍රියයි. | உங்கள் அணியும் சமூகப் பக்கத்தில் உள்ள மற்றவர்களும் பார்ப்பார்கள். இயல்பாக முடக்கப்பட்டது. |
| `gamification.streak.showLabel` | Show my streak on the team page | මගේ පෙළ කණ්ඩායම් පිටුවේ පෙන්වන්න | என் தொடரை அணிப் பக்கத்தில் காட்டு |
| `gamification.streak.thisWeek` | This week | මෙම සතිය | இந்த வாரம் |
| `gamification.streak.title` | Kept-promise streak | රැකි පොරොන්දු පෙළ | காத்த வாக்குறுதித் தொடர் |
| `gamification.streak.unfrozen` | Week of {week} is open again. | {week} සතිය නැවත විවෘතයි. | {week} வாரம் மீண்டும் திறந்துள்ளது. |
| `gamification.streak.unit` | kept promises in a row | පිළිවෙළින් රැකි පොරොන්දු | தொடர்ச்சியாகக் காத்த வாக்குறுதிகள் |

## guidedDemo

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `guidedDemo.back` | Back | ආපසු | பின் |
| `guidedDemo.end` | End demo | ආදර්ශනය අවසන් කරන්න | விளக்கத்தை முடி |
| `guidedDemo.finish` | Finish | අවසන් කරන්න | முடி |
| `guidedDemo.next` | Next | ඊළඟ | அடுத்து |
| `guidedDemo.progress` | Step {n} of {total} | පියවර {total} න් {n} | படி {n} / {total} |
| `guidedDemo.steps.donorHome.body` | Ruwan has buns left over. Listing them takes under a minute, from his phone. | Ruwan ළඟ බනිස් ඉතිරි වී ඇත. ඒවා ලැයිස්තු කිරීමට ඔහුගේ දුරකථනයෙන් මිනිත්තුවකට අඩු කාලයක් ගතවේ. | Ruwan இடம் பன்கள் மீதமுள்ளன. அவற்றைப் பட்டியலிட அவரது தொலைபேசியில் ஒரு நிமிடத்துக்கும் குறைவு போதும். |
| `guidedDemo.steps.donorHome.title` | Closing time at Sunrise Bakery | Sunrise Bakery හි වසන වේලාව | Sunrise Bakery இல் மூடும் நேரம் |
| `guidedDemo.steps.end.body` | Listing → match → collection → impact, in about 30 minutes of demo time. Press Finish to end. | ලැයිස්තුව → ගැළපීම → එකතු කිරීම → බලපෑම, ආදර්ශන කාලයෙන් මිනිත්තු 30 ක් පමණ තුළ. අවසන් කිරීමට අවසන් කරන්න ඔබන්න. | பட்டியல் → பொருத்தம் → சேகரிப்பு → தாக்கம், சுமார் 30 நிமிட டெமோ நேரத்தில். முடிக்க முடி அழுத்துங்கள். |
| `guidedDemo.steps.end.title` | One donation, end to end | එක් පරිත්‍යාගයක්, මුල සිට අග දක්වා | ஒரு நன்கொடை, தொடக்கம் முதல் முடிவு வரை |
| `guidedDemo.steps.hostCheck.body` | The buns have arrived. The host checks time, packaging and look. Points are released only after this check. | බනිස් පැමිණ ඇත. සත්කාරකයා කාලය, ඇසුරුම සහ පෙනුම පරීක්ෂා කරයි. ලකුණු නිකුත් වන්නේ මෙම පරීක්ෂාවෙන් පසුව පමණි. | பன்கள் வந்துவிட்டன. விருந்தோம்புநர் நேரம், பொதி, தோற்றத்தைச் சரிபார்க்கிறார். இந்தச் சரிபார்ப்புக்குப் பிறகுதான் புள்ளிகள் வழங்கப்படும். |
| `guidedDemo.steps.hostCheck.title` | St. Anne's checks on arrival | St. Anne's පැමිණි විට පරීක්ෂා කරයි | St. Anne's வந்தவுடன் சரிபார்க்கிறது |
| `guidedDemo.steps.impact.body` | Meals served at the Point and waste avoided, with a thank-you, ready to share. Never who ate them. | ස්ථානයේ සේවය කළ ආහාර වේල් සහ වළක්වාගත් අපතේ යාම, ස්තූතියක් සමඟ, බෙදාගැනීමට සූදානම්. කවුරු කෑවාදැයි කිසිවිටෙක නොවේ. | மையத்தில் வழங்கப்பட்ட உணவுகள், தவிர்க்கப்பட்ட வீணடிப்பு, நன்றியுடன், பகிரத் தயார். யார் சாப்பிட்டார்கள் என்பது ஒருபோதும் இல்லை. |
| `guidedDemo.steps.impact.title` | Ruwan sees the impact | Ruwan බලපෑම දකී | Ruwan தாக்கத்தைக் காண்கிறார் |
| `guidedDemo.steps.mission.body` | She accepted. A code check-in and a short checklist at each end keep the handover safe and on record. | ඇය පිළිගත්තා. එක් එක් කෙළවරේ කේත පිවිසුමක් සහ කෙටි පිරික්සුම් ලැයිස්තුවක් භාරදීම ආරක්ෂිතව වාර්තාගත කරයි. | அவள் ஏற்றுக்கொண்டாள். ஒவ்வொரு முனையிலும் குறியீட்டு வருகையும் சிறு சரிபார்ப்புப் பட்டியலும் ஒப்படைப்பைப் பாதுகாப்பாகப் பதிவு செய்கின்றன. |
| `guidedDemo.steps.mission.title` | Collect and deliver | එකතු කර භාර දෙන්න | சேகரித்து ஒப்படையுங்கள் |
| `guidedDemo.steps.offer.body` | A short detour on her commute, with a pickup time and how hard the pickup will be. | ඇගේ ගමනේ කෙටි අතුරු මාර්ගයක්, රැගෙන යාමේ වේලාව සහ එය කොතරම් අපහසුද යන්න සමඟ. | அவளது பயணத்தில் ஒரு சிறிய மாற்றுவழி, எடுக்கும் நேரம் மற்றும் அது எவ்வளவு கடினம் என்பதுடன். |
| `guidedDemo.steps.offer.title` | Hashini gets the offer | Hashini ට ඉල්ලීම ලැබේ | Hashini க்கு வாய்ப்பு கிடைக்கிறது |
| `guidedDemo.steps.quickList.body` | A voice note or photo becomes a draft (AI simulated). Safety is decided by rules, never by AI. | හඬ සටහනක් හෝ ඡායාරූපයක් කෙටුම්පතක් බවට පත්වේ (AI අනුකරණය). ආරක්ෂාව තීරණය කරන්නේ නීති මඟින් මිස AI මඟින් නොවේ. | குரல் குறிப்பு அல்லது படம் வரைவாக மாறும் (AI உருவகப்படுத்தப்பட்டது). பாதுகாப்பை விதிகள் தீர்மானிக்கின்றன, AI அல்ல. |
| `guidedDemo.steps.quickList.title` | Speak, snap or type | කතා කරන්න, ඡායාරූපයක් ගන්න හෝ ටයිප් කරන්න | பேசுங்கள், படம் எடுங்கள் அல்லது தட்டச்சு செய்யுங்கள் |
| `guidedDemo.steps.safetyClock.body` | Cooked food at room temperature is safe for 2 hours (WHO Five Keys). When the clock runs out, the listing locks. | කාමර උෂ්ණත්වයේ පිසූ ආහාර පැය 2 ක් ආරක්ෂිතයි (WHO Five Keys). ඔරලෝසුව අවසන් වූ විට ලැයිස්තුව අගුළු වැටේ. | அறை வெப்பநிலையில் சமைத்த உணவு 2 மணி நேரம் பாதுகாப்பானது (WHO Five Keys). கடிகாரம் முடிந்ததும் பட்டியல் பூட்டப்படும். |
| `guidedDemo.steps.safetyClock.title` | The Safety Clock | ආරක්ෂිත ඔරලෝසුව | பாதுகாப்புக் கடிகாரம் |
| `guidedDemo.steps.sms.body` | Kamala's shared basic phone gets a simple SMS when the Point is open. No app, no account, no questions asked. | ස්ථානය විවෘත වූ විට Kamala ගේ බෙදාගත් සරල දුරකථනයට සරල SMS එකක් ලැබේ. යෙදුමක්, ගිණුමක් හෝ ප්‍රශ්න නැහැ. | மையம் திறந்திருக்கும்போது Kamala வின் பகிர்ந்த அடிப்படைத் தொலைபேசிக்கு எளிய SMS வரும். பயன்பாடு இல்லை, கணக்கு இல்லை, கேள்விகள் இல்லை. |
| `guidedDemo.steps.sms.title` | Anyone can receive food | ඕනෑම කෙනෙකුට ආහාර ලැබිය හැකියි | யார் வேண்டுமானாலும் உணவு பெறலாம் |
| `guidedDemo.steps.whyMatch.body` | The offer goes to Hashini, already riding this way. Every simulated score shows its reasons. | ඉල්ලීම දැනටමත් මෙම මාර්ගයේ යන Hashini වෙත යයි. සෑම අනුකරණ ලකුණක්ම එහි හේතු පෙන්වයි. | வாய்ப்பு ஏற்கனவே இந்த வழியில் செல்லும் Hashini க்குச் செல்கிறது. ஒவ்வொரு உருவக மதிப்பெண்ணும் அதன் காரணங்களைக் காட்டும். |
| `guidedDemo.steps.whyMatch.title` | Why this match? | මෙම ගැළපීම ඇයි? | ஏன் இந்தப் பொருத்தம்? |

## home

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `home.placeholder` | Daily Dansal — prototype coming soon | Daily Dansal — මූලාකෘතිය ළඟදීම | Daily Dansal — முன்மாதிரி விரைவில் |

## host

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `host.broadcast.compose` | Message | පණිවිඩය | செய்தி |
| `host.broadcast.counter` | {length}/{limit} · {messages} SMS | {length}/{limit} · SMS {messages} | {length}/{limit} · {messages} SMS |
| `host.broadcast.description` | Tell subscribed basic phones that food is ready. Plain SMS, no app needed. | ආහාර සූදානම් බව දායක වූ සරල දුරකථන වලට කියන්න. සරල SMS, යෙදුමක් අවශ්‍ය නැහැ. | உணவு தயார் என்று சந்தா செலுத்திய சாதாரண தொலைபேசிகளுக்குச் சொல்லுங்கள். சாதாரண SMS, செயலி தேவையில்லை. |
| `host.broadcast.errors.foods` | Choose at least one food type. | අවම වශයෙන් එක් ආහාර වර්ගයක් තෝරන්න. | குறைந்தது ஒரு உணவு வகையைத் தேர்ந்தெடுக்கவும். |
| `host.broadcast.errors.sameTime` | Start and end must be different. | ආරම්භය සහ අවසානය වෙනස් විය යුතුයි. | தொடக்கமும் முடிவும் வேறாக இருக்க வேண்டும். |
| `host.broadcast.errors.summary` | Check the highlighted fields. | ඉස්මතු කළ ක්ෂේත්‍ර පරීක්ෂා කරන්න. | முன்னிலைப்படுத்திய புலங்களைச் சரிபார்க்கவும். |
| `host.broadcast.errors.time` | Enter a time like 18:00. | 18:00 වැනි වේලාවක් ඇතුළත් කරන්න. | 18:00 போன்ற நேரத்தை உள்ளிடவும். |
| `host.broadcast.failed` | Couldn't send. Check the time window and food type. | යැවීමට නොහැකි වුණා. කාල පරාසය සහ ආහාර වර්ගය පරීක්ෂා කරන්න. | அனுப்ப முடியவில்லை. நேர இடைவெளியையும் உணவு வகையையும் சரிபார்க்கவும். |
| `host.broadcast.fixedParts` | Every message says “All welcome” and the reply keywords: BATH <number>, SI, TA. | සෑම පණිවිඩයකම “සැමට සාදරයෙන් පිළිගනිමු” සහ පිළිතුරු මූලපද ඇත: BATH <අංකය>, SI, TA. | ஒவ்வொரு செய்தியிலும் “அனைவரும் வரவேற்கப்படுகிறார்கள்” மற்றும் பதில் சொற்கள்: BATH <எண்>, SI, TA. |
| `host.broadcast.foods` | Food type | ආහාර වර්ගය | உணவு வகை |
| `host.broadcast.from` | From | සිට | முதல் |
| `host.broadcast.history` | Sent tonight | අද රාත්‍රියේ යැවූ | இன்றிரவு அனுப்பியவை |
| `host.broadcast.place` | Place | ස්ථානය | இடம் |
| `host.broadcast.preview` | What a basic phone receives | සරල දුරකථනයකට ලැබෙන දේ | சாதாரண தொலைபேசிக்கு வருவது |
| `host.broadcast.previewHint` | Each phone gets one language. Replying SI or TA switches it. | සෑම දුරකථනයකටම එක් භාෂාවක් ලැබේ. SI හෝ TA ලෙස පිළිතුරු දීමෙන් එය මාරු වේ. | ஒவ்வொரு தொலைபேசிக்கும் ஒரு மொழி. SI அல்லது TA என பதிலளித்தால் மாறும். |
| `host.broadcast.send` | Send to subscribers | දායකයින්ට යවන්න | சந்தாதாரர்களுக்கு அனுப்பு |
| `host.broadcast.sent` | Sent to {count} subscribed phones. | දායක වූ දුරකථන {count} වෙත යැව්වා. | சந்தா செலுத்திய {count} தொலைபேசிகளுக்கு அனுப்பப்பட்டது. |
| `host.broadcast.sentRow` | {time} · sent to {count} phones | {time} · දුරකථන {count} වෙත යැව්වා | {time} · {count} தொலைபேசிகளுக்கு அனுப்பப்பட்டது |
| `host.broadcast.subscribers` | {count} subscribed phones | දායක වූ දුරකථන {count} | சந்தா செலுத்திய {count} தொலைபேசிகள் |
| `host.broadcast.title` | Broadcast SMS | SMS යවන්න | SMS அனுப்பு |
| `host.broadcast.unicodeNote` | Sinhala and Tamil script fit 70 characters per SMS, not 160. | සිංහල සහ දෙමළ අකුරු SMS එකකට අක්ෂර 160 නොව 70 ක් පමණි. | சிங்கள, தமிழ் எழுத்துகள் ஒரு SMS இல் 160 அல்ல, 70 எழுத்துகள் மட்டுமே. |
| `host.broadcast.until` | Until | දක්වා | வரை |
| `host.check.accept` | Accept & serve | පිළිගෙන බෙදන්න | ஏற்று பரிமாறு |
| `host.check.accepted` | Accepted: {meals} meals to serve | පිළිගත්තා: බෙදීමට ආහාර වේල් {meals} | ஏற்கப்பட்டது: பரிமாற {meals} உணவுகள் |
| `host.check.acceptedBody` | Points released to {donor} and {volunteer}. Impact recorded. | {donor} සහ {volunteer} වෙත ලකුණු නිකුත් කළා. බලපෑම වාර්තා කළා. | {donor} மற்றும் {volunteer} க்குப் புள்ளிகள் வழங்கப்பட்டன. தாக்கம் பதிவுசெய்யப்பட்டது. |
| `host.check.back` | Back to checks | පරීක්ෂා වෙත ආපසු | சோதனைகளுக்குத் திரும்பு |
| `host.check.cantAccept` | Can't accept | පිළිගත නොහැක | ஏற்க முடியாது |
| `host.check.checks` | Arrival checks | පැමිණීමේ පරීක්ෂා | வருகைச் சோதனைகள் |
| `host.check.confirmReject` | Confirm: can't accept | තහවුරු කරන්න: පිළිගන්න බැහැ | உறுதிசெய்: ஏற்க முடியாது |
| `host.check.description` | {portions} portions from {donor}, brought by {volunteer}. Check before serving. | {donor} ගෙන් කොටස් {portions} ක්, {volunteer} විසින් ගෙනාවා. බෙදීමට පෙර පරීක්ෂා කරන්න. | {donor} இடமிருந்து {portions} பங்குகள், {volunteer} கொண்டுவந்தார். பரிமாறும் முன் சரிபார்க்கவும். |
| `host.check.errors.servings` | Enter a whole number of servings. | සම්පූර්ණ සංඛ්‍යාවක් ඇතුළත් කරන්න. | முழு எண்ணை உள்ளிடவும். |
| `host.check.errors.servingsMax` | Can't be more than the portions listed. | ලැයිස්තුගත කොටස් වලට වඩා වැඩි විය නොහැක. | பட்டியலிட்ட பங்குகளை விட அதிகமாக இருக்க முடியாது. |
| `host.check.expiredHint` | Past the Safety Clock. Do not serve this food. | ආරක්ෂිත ඔරලෝසුව ඉක්මවා ඇත. මෙම ආහාර බෙදන්න එපා. | பாதுகாப்புக் கடிகாரத்தைக் கடந்துவிட்டது. இந்த உணவைப் பரிமாற வேண்டாம். |
| `host.check.failed` | That didn't work. Check the list and the Safety Clock. | එය සාර්ථක වුණේ නැහැ. ලැයිස්තුව සහ ආරක්ෂිත ඔරලෝසුව පරීක්ෂා කරන්න. | அது வேலை செய்யவில்லை. பட்டியலையும் பாதுகாப்புக் கடிகாரத்தையும் சரிபார்க்கவும். |
| `host.check.items.looksNormal` | Looks and smells normal | පෙනුම සහ සුවඳ සාමාන්‍යයි | தோற்றமும் மணமும் இயல்பாக உள்ளன |
| `host.check.items.matchesListing` | Matches the listing | ලැයිස්තුවට ගැළපේ | பட்டியலுடன் பொருந்துகிறது |
| `host.check.items.packagingIntact` | Packaging intact | ඇසුරුම හොඳ තත්ත්වයේ | பொதி சேதமின்றி உள்ளது |
| `host.check.items.withinSafeTime` | Still within safe time | තවමත් ආරක්ෂිත කාලය තුළ | இன்னும் பாதுகாப்பான நேரத்திற்குள் |
| `host.check.noPoints` | No points are given for rejected food. | ප්‍රතික්ෂේප කළ ආහාර සඳහා ලකුණු නොලැබේ. | நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை. |
| `host.check.open` | Check arrival | පැමිණීම පරීක්ෂා කරන්න | வருகையைச் சரிபார் |
| `host.check.readyHint` | All checks passed. Count the servings, then accept. | සියලු පරීක්ෂා සමත්. බෙදන ප්‍රමාණය ගණන් කර පිළිගන්න. | எல்லாச் சோதனைகளும் சரி. பரிமாறல்களை எண்ணி ஏற்கவும். |
| `host.check.reason` | Reason | හේතුව | காரணம் |
| `host.check.reasons.not_as_listed` | Not as listed | ලැයිස්තුවට අනුව නොවේ | பட்டியலின்படி இல்லை |
| `host.check.reasons.other` | Other | වෙනත් | மற்றவை |
| `host.check.reasons.packaging` | Packaging damaged | ඇසුරුම හානි වී ඇත | பொதி சேதமடைந்துள்ளது |
| `host.check.reasons.temperature` | Not at a safe temperature | ආරක්ෂිත උෂ්ණත්වයක නැත | பாதுகாப்பான வெப்பநிலையில் இல்லை |
| `host.check.reasons.time` | Expired (past the Safety Clock) | කල් ඉකුත් වී ඇත (ආරක්ෂිත ඔරලෝසුව ඉක්මවා) | காலாவதியானது (பாதுகாப்புக் கடிகாரத்தைக் கடந்தது) |
| `host.check.rejectExplain` | No points are given for rejected food. The donor gets a kind note with ideas for the food (compost or animal feed), and our team reviews what happened. No one is blamed. | ප්‍රතික්ෂේප කළ ආහාර සඳහා ලකුණු නැහැ. පරිත්‍යාගශීලියාට ආහාර සඳහා අදහස් (කොම්පෝස්ට් හෝ සත්ව ආහාර) සමඟ කාරුණික සටහනක් ලැබේ, අපේ කණ්ඩායම සිදු වූ දේ සමාලෝචනය කරයි. කිසිවෙකුට දොස් නොකියයි. | நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை. நன்கொடையாளருக்கு உணவுக்கான யோசனைகளுடன் (உரம் அல்லது கால்நடைத் தீவனம்) அன்பான குறிப்பு அனுப்பப்படும், எங்கள் குழு நடந்ததை மதிப்பாய்வு செய்யும். யாரும் குறை சொல்லப்பட மாட்டார்கள். |
| `host.check.rejectTitle` | Can't accept this food | මෙම ආහාර පිළිගන්න බැහැ | இந்த உணவை ஏற்க முடியாது |
| `host.check.rejected` | Not accepted. No points are given for rejected food. | පිළිගත්තේ නැහැ. ප්‍රතික්ෂේප කළ ආහාර සඳහා ලකුණු නැහැ. | ஏற்கப்படவில்லை. நிராகரிக்கப்பட்ட உணவுக்குப் புள்ளிகள் இல்லை. |
| `host.check.rejectedBody` | {donor} gets a kind note with what to do with the food instead. | {donor} හට ආහාර සමඟ කළ යුතු දේ ගැන කාරුණික සටහනක් ලැබේ. | {donor} க்கு உணவை என்ன செய்யலாம் என்ற அன்பான குறிப்பு அனுப்பப்படும். |
| `host.check.requiredHint` | Tick every check to accept. | පිළිගැනීමට සියලු පරීක්ෂා සලකුණු කරන්න. | ஏற்க எல்லாச் சோதனைகளையும் குறிக்கவும். |
| `host.check.servings` | Servings to serve | බෙදිය යුතු ප්‍රමාණය | பரிமாற வேண்டியவை |
| `host.check.servingsHint` | Up to {portions} portions listed. | ලැයිස්තුගත කොටස් {portions} දක්වා. | பட்டியலிட்ட {portions} பங்குகள் வரை. |
| `host.check.title` | Arrival check: {dish} | පැමිණීමේ පරීක්ෂාව: {dish} | வருகைச் சோதனை: {dish} |
| `host.diet.no_pork` | No pork | ඌරු මස් නැත | பன்றி இறைச்சி இல்லை |
| `host.history.average` | Average per night (before tonight) | රාත්‍රියකට සාමාන්‍යය (අද රාත්‍රියට පෙර) | ஒரு இரவுக்குச் சராசரி (இன்றிரவுக்கு முன்) |
| `host.history.chartTitle` | Servings per night | රාත්‍රියකට බෙදූ ප්‍රමාණය | ஒரு இரவுக்குப் பரிமாறல்கள் |
| `host.history.countsOnly` | Counts only. We don't record who ate, and recipients never need an account. | ගණන් පමණි. කවුරු කෑවාදැයි අපි වාර්තා නොකරමු, ලබන්නන්ට කිසිවිටෙක ගිණුමක් අවශ්‍ය නැහැ. | எண்ணிக்கை மட்டுமே. யார் சாப்பிட்டார் என்பதை நாங்கள் பதிவு செய்வதில்லை, பெறுபவர்களுக்கு ஒருபோதும் கணக்கு தேவையில்லை. |
| `host.history.description` | Meals served per night at the Point. | ස්ථානයේ රාත්‍රියකට බෙදූ ආහාර වේල්. | மையத்தில் ஒவ்வொரு இரவும் பரிமாறிய உணவுகள். |
| `host.history.lowData` | Low-data mode: chart hidden, same numbers below. | අඩු දත්ත ප්‍රකාරය: ප්‍රස්තාරය සඟවා ඇත, එම සංඛ්‍යා පහතින්. | குறைந்த தரவு பயன்முறை: வரைபடம் மறைக்கப்பட்டது, அதே எண்கள் கீழே. |
| `host.history.night` | Night | රාත්‍රිය | இரவு |
| `host.history.servings` | Servings | බෙදූ ප්‍රමාණය | பரிமாறல்கள் |
| `host.history.showTable` | Show as a table | වගුවක් ලෙස පෙන්වන්න | அட்டவணையாகக் காட்டு |
| `host.history.summary` | Totals | එකතුව | மொத்தம் |
| `host.history.title` | History | ඉතිහාසය | வரலாறு |
| `host.history.tonight` | tonight | අද රාත්‍රිය | இன்றிரவு |
| `host.history.total` | Meals served, last {nights} nights | පසුගිය රාත්‍රී {nights} තුළ බෙදූ ආහාර වේල් | கடந்த {nights} இரவுகளில் பரிமாறிய உணவுகள் |
| `host.privacy` | We never collect recipient names, photos or IDs. | අපි ලබන්නන්ගේ නම්, ඡායාරූප හෝ හැඳුනුම්පත් කිසිදා එකතු නොකරමු. | பெறுநர்களின் பெயர்கள், புகைப்படங்கள் அல்லது அடையாள அட்டைகளை நாங்கள் ஒருபோதும் சேகரிப்பதில்லை. |
| `host.tonight.arrived` | Arrived {time} | {time} ට පැමිණියා | {time} க்கு வந்தது |
| `host.tonight.checkOnArrival` | ⚠ check on arrival | ⚠ පැමිණි විට පරීක්ෂා කරන්න | ⚠ வந்ததும் சரிபார்க்கவும் |
| `host.tonight.cols.action` | Action | ක්‍රියාව | செயல் |
| `host.tonight.cols.allergens` | Allergens | අසාත්මිකතා | ஒவ்வாமைப் பொருட்கள் |
| `host.tonight.cols.diet` | Diet | ආහාර වර්ගය | உணவு முறை |
| `host.tonight.cols.donor` | Donor | පරිත්‍යාගශීලියා | நன்கொடையாளர் |
| `host.tonight.cols.items` | Items | අයිතම | பொருட்கள் |
| `host.tonight.cols.portions` | Portions | කොටස් | பங்குகள் |
| `host.tonight.cols.safety` | Safety Clock | ආරක්ෂිත ඔරලෝසුව | பாதுகாப்புக் கடிகாரம் |
| `host.tonight.cols.when` | ETA | පැමිණීමේ වේලාව | வருகை நேரம் |
| `host.tonight.description` | Food on its way to you. Open to all until {until}. | ඔබ වෙත එමින් පවතින ආහාර. {until} දක්වා සැමට විවෘතයි. | உங்களை நோக்கி வரும் உணவு. {until} வரை அனைவருக்கும் திறந்திருக்கும். |
| `host.tonight.empty` | Nothing on its way yet | තවම කිසිවක් එමින් නැහැ | இன்னும் எதுவும் வரவில்லை |
| `host.tonight.emptyBody` | When a donor nearby lists food and a volunteer accepts, it appears here. | අසල පරිත්‍යාගශීලියෙකු ආහාර ලැයිස්තුගත කර ස්වේච්ඡා සේවකයෙකු පිළිගත් විට එය මෙහි පෙනේ. | அருகிலுள்ள நன்கொடையாளர் உணவைப் பட்டியலிட்டு, தன்னார்வலர் ஏற்றுக்கொண்டதும் அது இங்கே தோன்றும். |
| `host.tonight.eta` | ETA {time} | පැමිණීම {time} | வருகை {time} |
| `host.tonight.incoming` | Incoming rescues | එන ආහාර | வரும் உணவு |
| `host.tonight.loading` | Loading tonight's rescues… | අද රාත්‍රියේ බේරා ගැනීම් පූරණය වෙමින්… | இன்றிரவு மீட்புகள் ஏற்றப்படுகின்றன… |
| `host.tonight.none` | None | නැත | இல்லை |
| `host.tonight.stats.arrivals` | Expected arrivals | අපේක්ෂිත පැමිණීම් | எதிர்பார்க்கப்படும் வருகைகள் |
| `host.tonight.stats.people` | People expected from SMS replies | SMS පිළිතුරු අනුව අපේක්ෂිත පිරිස | SMS பதில்களின்படி எதிர்பார்க்கப்படும் நபர்கள் |
| `host.tonight.stats.peopleHow` | From anonymous SMS replies (a number only) | නිර්නාමික SMS පිළිතුරු වලින් (සංඛ්‍යාවක් පමණි) | அநாமதேய SMS பதில்களிலிருந்து (ஒரு எண் மட்டும்) |
| `host.tonight.stats.portions` | Portions incoming | එමින් පවතින කොටස් | வரவிருக்கும் பங்குகள் |
| `host.tonight.stats.served` | Meals served tonight | අද රාත්‍රියේ බෙදූ ආහාර වේල් | இன்றிரவு பரிமாறிய உணவுகள் |
| `host.tonight.summary` | Tonight in numbers | අද රාත්‍රිය සංඛ්‍යා වලින් | இன்றிரவு எண்களில் |
| `host.tonight.title` | Tonight at {point} | අද රෑ {point} | இன்றிரவு {point} |

## impact

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `impact.card.anonymous` | Thank-you notes are anonymous. We never share who ate. | ස්තුති සටහන් නිර්නාමිකයි. අනුභව කළේ කවුදැයි අපි කිසිදා බෙදා නොගනිමු. | நன்றிக் குறிப்புகள் பெயரற்றவை. யார் உண்டார்கள் என்பதை நாம் ஒருபோதும் பகிர்வதில்லை. |
| `impact.card.back` | Back to impact | බලපෑම වෙත ආපසු | தாக்கத்திற்குத் திரும்ப |
| `impact.card.co2` | CO₂e avoided | වැළැක්වූ CO₂e | தவிர்க்கப்பட்ட CO₂e |
| `impact.card.co2Value` | {kg} kg CO₂e | {kg} kg CO₂e | {kg} kg CO₂e |
| `impact.card.dish` | {dish} from {donor} | {donor} වෙතින් {dish} | {donor} இடமிருந்து {dish} |
| `impact.card.download` | Download image | රූපය බාගන්න | படத்தைப் பதிவிறக்கு |
| `impact.card.downloadFailed` | Couldn't make the image. Please try again. | රූපය සෑදිය නොහැකි විය. නැවත උත්සාහ කරන්න. | படத்தை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும். |
| `impact.card.downloaded` | Image saved. | රූපය සුරකින ලදී. | படம் சேமிக்கப்பட்டது. |
| `impact.card.eyebrow` | Impact card · {date} | බලපෑම් කාඩ්පත · {date} | தாக்க அட்டை · {date} |
| `impact.card.footer` | Meals counted by the host. Kilograms and CO₂e are rough estimates. Prototype · synthetic data. | වේල් ගණන් කළේ සත්කාරකයා විසිනි. කිලෝග්‍රෑම් සහ CO₂e දළ ඇස්තමේන්තු වේ. මූලාකෘතිය · කෘත්‍රිම දත්ත. | உணவுகளை எண்ணியது பொறுப்பாளர். கிலோகிராம் மற்றும் CO₂e தோராயமான மதிப்பீடுகள். முன்மாதிரி · செயற்கைத் தரவு. |
| `impact.card.headline` | {meals} meals served at {point} | {point} හි වේල් {meals}ක් බෙදන ලදී | {point} இல் {meals} உணவுகள் பரிமாறப்பட்டன |
| `impact.card.kg` | Food kept from the bin | කුණු බඳුනට නොගිය ආහාර | குப்பைக்குச் செல்லாத உணவு |
| `impact.card.kgValue` | {kg} kg | {kg} kg | {kg} kg |
| `impact.card.loading` | Loading the impact card | බලපෑම් කාඩ්පත පූරණය වෙමින් | தாக்க அட்டை ஏற்றப்படுகிறது |
| `impact.card.making` | Making image… | රූපය සාදමින්… | படம் உருவாக்கப்படுகிறது… |
| `impact.card.notFound` | No impact card for this rescue yet | මෙම බේරාගැනීමට තවම බලපෑම් කාඩ්පතක් නැත | இந்த மீட்புக்கு இன்னும் தாக்க அட்டை இல்லை |
| `impact.card.notFoundBody` | Impact cards appear after the Dansal Point confirms the food was safe and served. | ආහාර ආරක්ෂිතව බෙදූ බව දන්සල් ස්ථානය තහවුරු කළ පසු බලපෑම් කාඩ්පත් දිස්වේ. | உணவு பாதுகாப்பாகப் பரிமாறப்பட்டதை தன்சல் மையம் உறுதிசெய்த பிறகு தாக்க அட்டைகள் தோன்றும். |
| `impact.card.share` | Share | බෙදාගන්න | பகிர் |
| `impact.card.shareFailed` | Couldn't share. Try Download image instead. | බෙදාගත නොහැකි විය. ඒ වෙනුවට රූපය බාගන්න. | பகிர முடியவில்லை. பதிலாகப் படத்தைப் பதிவிறக்கவும். |
| `impact.card.shareHint` | Save the card as an image, or share it from your phone. | කාඩ්පත රූපයක් ලෙස සුරකින්න, නැතහොත් ඔබේ දුරකථනයෙන් බෙදාගන්න. | அட்டையைப் படமாகச் சேமிக்கவும், அல்லது உங்கள் தொலைபேசியிலிருந்து பகிரவும். |
| `impact.card.shareText` | {meals} meals from {donor} were served at {point} with Daily Dansal. | Daily Dansal සමඟ {donor} වෙතින් වේල් {meals}ක් {point} හි බෙදන ලදී. | Daily Dansal மூலம் {donor} இடமிருந்து {meals} உணவுகள் {point} இல் பரிமாறப்பட்டன. |
| `impact.card.shareTitle` | Share your impact | ඔබේ බලපෑම බෙදාගන්න | உங்கள் தாக்கத்தைப் பகிருங்கள் |
| `impact.card.thanksFrom` | — the team at {point} | — {point} කණ්ඩායම | — {point} குழு |
| `impact.card.title` | Impact card | බලපෑම් කාඩ්පත | தாக்க அட்டை |
| `impact.card.viewRescue` | See the rescue | බේරාගැනීම බලන්න | மீட்பைப் பார்க்க |
| `impact.co2Tile` | CO₂e avoided (kg) | වැළැක්වූ CO₂e (kg) | தவிர்க்கப்பட்ட CO₂e (kg) |
| `impact.community.hint` | The Colombo–Moratuwa corridor, {month}. Host-confirmed rescues only. | කොළඹ–මොරටුව මාර්ගය, {month}. සත්කාරකයා තහවුරු කළ බේරාගැනීම් පමණි. | கொழும்பு–மொரட்டுவை வழித்தடம், {month}. பொறுப்பாளர் உறுதிசெய்த மீட்புகள் மட்டும். |
| `impact.community.pointsActive` | Dansal Points active | ක්‍රියාත්මක දන්සල් ස්ථාන | செயலில் உள்ள தன்சல் மையங்கள் |
| `impact.community.title` | This month here | මෙම මාසයේ මෙහි | இந்த மாதம் இங்கே |
| `impact.how.button` | How is this estimated? | මෙය ඇස්තමේන්තු කරන්නේ කෙසේද? | இது எப்படி மதிப்பிடப்படுகிறது? |
| `impact.how.co2` | CO₂e avoided ≈ kg of food × {co2}. This is a rough global average (FAO, 2013) for food eaten instead of wasted, not a measurement of your kitchen. | වැළැක්වූ CO₂e ≈ ආහාර kg × {co2}. මෙය නාස්ති නොවී අනුභව කළ ආහාර සඳහා දළ ගෝලීය සාමාන්‍යයකි (FAO, 2013), ඔබේ කුස්සියේ මිනුමක් නොවේ. | தவிர்க்கப்பட்ட CO₂e ≈ உணவு kg × {co2}. வீணாகாமல் உண்ணப்பட்ட உணவுக்கான தோராயமான உலகச் சராசரி இது (FAO, 2013), உங்கள் சமையலறையின் அளவீடு அல்ல. |
| `impact.how.kg` | Food kept from the bin ≈ meals × {kg} kg, a typical cooked portion. | කුණු බඳුනට නොගිය ආහාර ≈ වේල් × {kg} kg, සාමාන්‍ය පිසූ කොටසක්. | குப்பைக்குச் செல்லாத உணவு ≈ உணவுகள் × {kg} kg, ஒரு வழக்கமான சமைத்த பங்கு. |
| `impact.how.meals` | Meals are counted, not estimated: the host at the Dansal Point enters how many were served. | ආහාර වේල් ගණන් කරනු ලැබේ, ඇස්තමේන්තු නොකෙරේ: දන්සල් ස්ථානයේ සත්කාරකයා බෙදූ වේල් ගණන ඇතුළත් කරයි. | உணவுகள் எண்ணப்படுகின்றன, மதிப்பிடப்படுவதில்லை: தன்சல் மையத்தின் பொறுப்பாளர் பரிமாறிய எண்ணிக்கையை உள்ளிடுகிறார். |
| `impact.how.note` | Estimates are rounded and never earn points. Only meals the host confirms as safe count. | ඇස්තමේන්තු වටයා ඇති අතර කිසිදා ලකුණු නොලැබේ. සත්කාරකයා ආරක්ෂිත යැයි තහවුරු කළ වේල් පමණක් ගණන් වේ. | மதிப்பீடுகள் முழுமையாக்கப்பட்டவை, ஒருபோதும் புள்ளிகள் தருவதில்லை. பொறுப்பாளர் பாதுகாப்பானது என உறுதிசெய்த உணவுகள் மட்டுமே கணக்கில் வரும். |
| `impact.how.title` | How we estimate impact | අපි බලපෑම ඇස්තමේන්තු කරන ආකාරය | தாக்கத்தை நாம் எப்படி மதிப்பிடுகிறோம் |
| `impact.kgTile` | Food kept from the bin (kg) | කුණු බඳුනට නොගිය ආහාර (kg) | குப்பைக்குச் செல்லாத உணவு (kg) |
| `impact.month.badgeProgress` | {count}/{target} days this week | මෙම සතියේ දින {count}/{target} | இந்த வாரம் {count}/{target} நாட்கள் |
| `impact.month.cardLine` | {meals} meals · {dish} | වේල් {meals} · {dish} | {meals} உணவுகள் · {dish} |
| `impact.month.cardsEmpty` | No impact cards yet | තවම බලපෑම් කාඩ්පත් නැත | இன்னும் தாக்க அட்டைகள் இல்லை |
| `impact.month.cardsEmptyBody` | A card appears here after the host confirms your food was safe and served. | ඔබේ ආහාර ආරක්ෂිතව බෙදූ බව සත්කාරකයා තහවුරු කළ පසු කාඩ්පතක් මෙහි දිස්වේ. | உங்கள் உணவு பாதுகாப்பாகப் பரிமாறப்பட்டதை பொறுப்பாளர் உறுதிசெய்த பிறகு ஒரு அட்டை இங்கே தோன்றும். |
| `impact.month.cardsTitle` | Impact cards | බලපෑම් කාඩ්පත් | தாக்க அட்டைகள் |
| `impact.month.chartHint` | Host-confirmed meals, last {weeks} weeks. | සත්කාරකයා තහවුරු කළ වේල්, පසුගිය සති {weeks}. | பொறுப்பாளர் உறுதிசெய்த உணவுகள், கடந்த {weeks} வாரங்கள். |
| `impact.month.chartTitle` | Meals per week | සතියකට වේල් | வாரத்திற்கு உணவுகள் |
| `impact.month.description` | Safe meals {donor} shared in {month}. Only host-confirmed meals count. | {month} තුළ {donor} බෙදාගත් ආරක්ෂිත වේල්. සත්කාරකයා තහවුරු කළ වේල් පමණක් ගණන් වේ. | {month} இல் {donor} பகிர்ந்த பாதுகாப்பான உணவுகள். பொறுப்பாளர் உறுதிசெய்த உணவுகள் மட்டுமே கணக்கில். |
| `impact.month.earned` | Earned this week | මෙම සතියේ ලැබුණා | இந்த வாரம் பெற்றது |
| `impact.month.lowData` | Low-data mode: showing a table instead of a chart. | අඩු දත්ත ප්‍රකාරය: ප්‍රස්ථාරය වෙනුවට වගුවක් පෙන්වයි. | குறைந்த தரவு முறை: வரைபடத்திற்குப் பதிலாக அட்டவணை. |
| `impact.month.meals` | Meals served | බෙදූ වේල් | பரிமாறிய உணவுகள் |
| `impact.month.mealsCol` | Meals | වේල් | உணவுகள் |
| `impact.month.open` | Open impact card | බලපෑම් කාඩ්පත විවෘත කරන්න | தாக்க அட்டையைத் திற |
| `impact.month.rescues` | Rescues completed | සම්පූර්ණ කළ බේරාගැනීම් | முடிந்த மீட்புகள் |
| `impact.month.summary` | This month | මෙම මාසය | இந்த மாதம் |
| `impact.month.title` | Your impact | ඔබේ බලපෑම | உங்கள் தாக்கம் |
| `impact.month.weekCol` | Week | සතිය | வாரம் |
| `impact.month.weekOf` | Week of {date} | {date} සතිය | {date} வாரம் |
| `impact.prototypeData` | Prototype data | මූලාකෘති දත්ත | முன்மாதிரி தரவு |
| `impact.seeImpact` | See impact | බලපෑම බලන්න | தாக்கத்தைப் பார்க்க |
| `impact.seeImpactCard` | See your impact card | ඔබේ බලපෑම් කාඩ්පත බලන්න | உங்கள் தாக்க அட்டையைப் பார்க்க |
| `impact.thanks.again` | Thank you for sharing again. Your kindness keeps our Point going. | නැවතත් බෙදාගත්තාට ස්තුතියි. ඔබේ කරුණාව අපේ ස්ථානය පවත්වාගෙන යයි. | மீண்டும் பகிர்ந்ததற்கு நன்றி. உங்கள் கருணை எங்கள் மையத்தை நடத்துகிறது. |
| `impact.thanks.everyone` | Everyone who came tonight got a fresh plate. Thank you for thinking of us. | අද රාත්‍රී පැමිණි සැමට නැවුම් පිඟානක් ලැබුණා. අප ගැන සිතුවාට ස්තුතියි. | இன்றிரவு வந்த அனைவருக்கும் புதிய தட்டு கிடைத்தது. எங்களை நினைத்ததற்கு நன்றி. |
| `impact.thanks.inTime` | It reached us in good time, so nothing went to waste. Thank you! | කලට වේලාවට ලැබුණු නිසා කිසිවක් නාස්ති වුණේ නැහැ. ස්තුතියි! | சரியான நேரத்தில் வந்ததால் எதுவும் வீணாகவில்லை. நன்றி! |
| `impact.thanks.warm` | Your food arrived warm and well packed. Thank you! | ඔබේ ආහාර උණුසුම්ව හොඳින් ඇසුරුම් කර ලැබුණා. ස්තුතියි! | உங்கள் உணவு சூடாகவும் நன்றாகப் பொதியிடப்பட்டும் வந்தது. நன்றி! |
| `impact.thanksPick.hint` | Anonymous. It never names anyone who ate. | නිර්නාමිකයි. අනුභව කළ කිසිවෙකුගේ නම සඳහන් නොකරයි. | பெயரற்றது. உண்ட எவரின் பெயரையும் குறிப்பிடாது. |
| `impact.thanksPick.label` | Thank-you note to the donor | පරිත්‍යාගශීලියාට ස්තුති සටහන | நன்கொடையாளருக்கு நன்றிக் குறிப்பு |
| `impact.wall.empty` | No business has joined the wall yet. | තවම කිසිදු ව්‍යාපාරයක් බිත්තියට එක් වී නැත. | இன்னும் எந்த வணிகமும் சுவரில் சேரவில்லை. |
| `impact.wall.hint` | Your business name, area and meals this month appear on the community page. Off by default. | ඔබේ ව්‍යාපාරයේ නම, ප්‍රදේශය සහ මෙම මාසයේ වේල් ප්‍රජා පිටුවේ දිස්වේ. පෙරනිමියෙන් අක්‍රියයි. | உங்கள் வணிகப் பெயர், பகுதி மற்றும் இந்த மாத உணவுகள் சமூகப் பக்கத்தில் தோன்றும். இயல்பாக முடக்கப்பட்டுள்ளது. |
| `impact.wall.label` | Show my business on the Zero-Waste Wall | මගේ ව්‍යාපාරය ශුන්‍ය නාස්ති බිත්තියේ පෙන්වන්න | என் வணிகத்தை பூஜ்ய-வீண் சுவரில் காட்டு |
| `impact.wall.meals` | {meals} meals | වේල් {meals} | {meals} உணவுகள் |
| `impact.wall.nowOff` | Removed from the Zero-Waste Wall. | ශුන්‍ය නාස්ති බිත්තියෙන් ඉවත් කරන ලදී. | பூஜ்ய-வீண் சுவரிலிருந்து நீக்கப்பட்டது. |
| `impact.wall.nowOn` | {donor} is on the Zero-Waste Wall. | {donor} දැන් ශුන්‍ය නාස්ති බිත්තියේ ඇත. | {donor} இப்போது பூஜ்ய-வீண் சுவரில் உள்ளது. |
| `impact.wall.publicHint` | Businesses that chose to be listed, with host-confirmed meals this month. | ලැයිස්තුගත වීමට තෝරාගත් ව්‍යාපාර, මෙම මාසයේ සත්කාරකයා තහවුරු කළ වේල් සමඟ. | பட்டியலிடத் தேர்ந்த வணிகங்கள், இந்த மாதம் பொறுப்பாளர் உறுதிசெய்த உணவுகளுடன். |
| `impact.wall.see` | See the wall | බිත්තිය බලන්න | சுவரைப் பார்க்க |
| `impact.wall.title` | Zero-Waste Wall | ශුන්‍ය නාස්ති බිත්තිය | பூஜ்ய-வீண் சுவர் |

## lab

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `lab.backHome` | Back to home | මුල් පිටුවට | முகப்புக்குத் திரும்பு |
| `lab.controls.listing` | Sample listing | නියැදි ලැයිස්තුව | மாதிரிப் பட்டியல் |
| `lab.controls.reset` | Reset inputs | ආදාන යළි සකසන්න | உள்ளீடுகளை மீட்டமை |
| `lab.controls.storage` | Storage | ගබඩා කිරීම | சேமிப்பு |
| `lab.controls.time` | Current time | වත්මන් වේලාව | தற்போதைய நேரம் |
| `lab.controls.timeHint` | Evening of Friday 11 Dec 2026, Sri Lanka time | 2026 දෙසැම්බර් 11 සිකුරාදා, ශ්‍රී ලංකා වේලාව | வெள்ளி 11 டிசம்பர் 2026, இலங்கை நேரம் |
| `lab.controls.title` | Inputs | ආදාන | உள்ளீடுகள் |
| `lab.difficulty.easy` | Easy | පහසු | எளிது |
| `lab.difficulty.heavy` | Heavy | බර | கடினம் |
| `lab.difficulty.moderate` | Moderate | මධ්‍යම | மிதமானது |
| `lab.difficulty.new_donor` | New donor | නව පරිත්‍යාගශීලී | புதிய நன்கொடையாளர் |
| `lab.difficulty.title` | Pickup difficulty | එකතු කිරීමේ අපහසුව | சேகரிப்புச் சிரமம் |
| `lab.factor.capacity` | Capacity fit | ධාරිතා ගැළපීම | கொள்ளளவுப் பொருத்தம் |
| `lab.factor.demand` | Point demand | ස්ථාන ඉල්ලුම | மையத் தேவை |
| `lab.factor.detour` | Detour | අපගමනය | மாற்றுவழி |
| `lab.factor.dietary` | Dietary fit | ආහාර ගැළපීම | உணவுப் பொருத்தம் |
| `lab.factor.timeMargin` | Time margin | කාල ඉඩ | நேர இடைவெளி |
| `lab.factorValue` | {label}: {points} of {weight} | {label}: {weight} න් {points} | {label}: {weight} இல் {points} |
| `lab.forecast.description` | {donor}, this Friday | {donor}, මෙම සිකුරාදා | {donor}, இந்த வெள்ளி |
| `lab.forecast.poya` | Poya day | පොහොය දිනය | போயா நாள் |
| `lab.forecast.rainy` | Rainy evening | වැසි සහිත සවස | மழை மாலை |
| `lab.forecast.range` | {low}–{high} portions | කොටස් {low}–{high} | {low}–{high} பங்குகள் |
| `lab.forecast.title` | Surplus forecast | අතිරික්ත අනාවැකිය | உபரி முன்னறிவிப்பு |
| `lab.intro` | Pick a sample listing and move the clock to watch every rule react. The same input always gives the same answer. | නියැදි ලැයිස්තුවක් තෝරා ඔරලෝසුව චලනය කර සෑම නීතියක්ම ප්‍රතිචාර දක්වන ආකාරය බලන්න. එකම ආදානය සැමවිටම එකම පිළිතුර දෙයි. | ஒரு மாதிரிப் பட்டியலைத் தேர்ந்தெடுத்து கடிகாரத்தை நகர்த்தி ஒவ்வொரு விதியும் எப்படி மாறுகிறது எனப் பாருங்கள். ஒரே உள்ளீடு எப்போதும் ஒரே பதிலைத் தரும். |
| `lab.listingMeta` | {donor} · {portions} portions · cooked {time} | {donor} · කොටස් {portions} · {time} ට පිසූ | {donor} · {portions} பங்குகள் · {time} மணிக்கு சமைத்தது |
| `lab.matches.blocked` | Screening blocked this listing, so it is never offered to volunteers. | පරීක්ෂාව මෙම ලැයිස්තුව අවහිර කළ බැවින් එය කිසි විටෙක ස්වේච්ඡා සේවකයින්ට පිරිනමන්නේ නැත. | சோதனை இந்தப் பட்டியலைத் தடுத்ததால், அது தன்னார்வலர்களுக்கு ஒருபோதும் வழங்கப்படாது. |
| `lab.matches.breakdown` | Score breakdown | ලකුණු විස්තරය | மதிப்பெண் விவரம் |
| `lab.matches.description` | Every volunteer and Dansal Point pair, scored out of 100. | සෑම ස්වේච්ඡා සේවක සහ දන්සල් ස්ථාන යුගලයක්ම 100 න් ලකුණු කර ඇත. | ஒவ்வொரு தன்னார்வலர் மற்றும் தன்சல் மைய இணையும் 100 க்கு மதிப்பெண் பெற்றுள்ளது. |
| `lab.matches.excludedHint` | Hard rules: available now, enough space, arrives 15 min before the Safety Clock ends, Point open, under the weekly notification limit. | දැඩි නීති: දැන් ලබා ගත හැකි, ප්‍රමාණවත් ඉඩ, ආරක්ෂක ඔරලෝසුව අවසන් වීමට මිනිත්තු 15 කට පෙර පැමිණීම, ස්ථානය විවෘතයි, සතිපතා දැනුම්දීම් සීමාවට අඩුයි. | கடுமையான விதிகள்: இப்போது கிடைப்பவர், போதுமான இடம், பாதுகாப்பு கடிகாரம் முடிவதற்கு 15 நிமிடங்கள் முன் வருகை, மையம் திறந்திருத்தல், வாராந்திர அறிவிப்பு வரம்புக்குள். |
| `lab.matches.excludedTitle` | {count} options filtered out by hard rules | දැඩි නීති මගින් විකල්ප {count} ක් පෙරා ඇත | கடுமையான விதிகளால் {count} விருப்பங்கள் வடிகட்டப்பட்டன |
| `lab.matches.fairness` | Fairness −{points} | සාධාරණත්වය −{points} | நியாயம் −{points} |
| `lab.matches.none` | No eligible volunteer right now | දැන් සුදුසු ස්වේච්ඡා සේවකයෙකු නැත | இப்போது தகுதியான தன்னார்வலர் இல்லை |
| `lab.matches.noneBody` | Every option breaks at least one hard rule. See the filtered list below. | සෑම විකල්පයක්ම අවම වශයෙන් එක් දැඩි නීතියක් කඩයි. පහත පෙරූ ලැයිස්තුව බලන්න. | ஒவ்வொரு விருப்பமும் குறைந்தது ஒரு கடுமையான விதியை மீறுகிறது. கீழே வடிகட்டப்பட்ட பட்டியலைப் பாருங்கள். |
| `lab.matches.point` | Dansal Point | දන්සල් ස්ථානය | தன்சல் மையம் |
| `lab.matches.rank` | Rank | ශ්‍රේණිය | தரம் |
| `lab.matches.score` | Score | ලකුණු | மதிப்பெண் |
| `lab.matches.scoreLabel` | Score {score} out of 100 | ලකුණු 100 න් {score} | 100 இல் {score} மதிப்பெண் |
| `lab.matches.showing` | Top {count} of {total} eligible options | සුදුසු විකල්ප {total} න් ඉහළම {count} | தகுதியான {total} விருப்பங்களில் முதல் {count} |
| `lab.matches.title` | Ranked matches | ශ්‍රේණිගත ගැළපීම් | தரவரிசைப் பொருத்தங்கள் |
| `lab.matches.trip` | {minutes} min trip · arrives {time} | මිනිත්තු {minutes} ගමන · {time} ට පැමිණේ | {minutes} நிமிடப் பயணம் · {time} மணிக்கு வருகை |
| `lab.matches.volunteer` | Volunteer | ස්වේච්ඡා සේවකයා | தன்னார்வலர் |
| `lab.note` | These are deterministic rules on synthetic data. In production, listing recognition and forecasting would be trained models; food safety stays rule-based. | මේවා කෘත්‍රිම දත්ත මත නිශ්චිත නීති වේ. නිෂ්පාදනයේදී ලැයිස්තු හඳුනාගැනීම සහ අනාවැකි පුහුණු කළ ආකෘති වනු ඇත; ආහාර ආරක්ෂාව නීති මත පදනම්ව පවතී. | இவை செயற்கைத் தரவில் உறுதியான விதிகள். உற்பத்தியில் பட்டியல் அடையாளம் மற்றும் முன்னறிவிப்பு பயிற்றுவிக்கப்பட்ட மாதிரிகளாக இருக்கும்; உணவுப் பாதுகாப்பு விதி அடிப்படையிலேயே இருக்கும். |
| `lab.rule` | Rule, not AI | නීතියක්, AI නොවේ | விதி, AI அல்ல |
| `lab.safety.expiredAgo` | Expired {minutes} min ago | මිනිත්තු {minutes} කට පෙර කල් ඉකුත් විය | {minutes} நிமிடங்களுக்கு முன் காலாவதியானது |
| `lab.safety.locked` | Locked: it can't be matched. | අගුළු දමා ඇත: ගැළපිය නොහැක. | பூட்டப்பட்டது: பொருத்த முடியாது. |
| `lab.safety.minutesLeft` | {minutes} min left | මිනිත්තු {minutes} ක් ඉතිරියි | {minutes} நிமிடங்கள் மீதம் |
| `lab.safety.safeUntil` | Safe until {time} | {time} දක්වා ආරක්ෂිතයි | {time} வரை பாதுகாப்பானது |
| `lab.safety.title` | Safety Clock | ආරක්ෂක ඔරලෝසුව | பாதுகாப்பு கடிகாரம் |
| `lab.safetyStatus.expired` | Expired | කල් ඉකුත් | காலாவதி |
| `lab.safetyStatus.hurry` | Hurry | ඉක්මන් කරන්න | விரைவு |
| `lab.safetyStatus.safe` | Safe | ආරක්ෂිතයි | பாதுகாப்பானது |
| `lab.screening.block` | Blocked | අවහිර කර ඇත | தடுக்கப்பட்டது |
| `lab.screening.check` | Needs a check | පරීක්ෂාවක් අවශ්‍යයි | சரிபார்ப்பு தேவை |
| `lab.screening.never` | Screening can only block or flag. It never approves food. | පරීක්ෂාවට අවහිර කිරීමට හෝ සලකුණු කිරීමට පමණක් හැක. එය කිසි විටෙක ආහාර අනුමත නොකරයි. | சோதனை தடுக்கவோ குறிக்கவோ மட்டுமே முடியும். அது ஒருபோதும் உணவை அங்கீகரிப்பதில்லை. |
| `lab.screening.ok` | No flags | සලකුණු නැත | குறிப்புகள் இல்லை |
| `lab.screening.title` | Listing screening | ලැයිස්තු පරීක්ෂාව | பட்டியல் சோதனை |
| `lab.storage.hot_held` | Hot-held (above 60 °C) | උණුසුම්ව (60 °C ට වැඩි) | சூடாக (60 °C க்கு மேல்) |
| `lab.storage.refrigerated` | Refrigerated | ශීතකරණයේ | குளிர்சாதனத்தில் |
| `lab.storage.room_temp` | Room temperature | කාමර උෂ්ණත්වය | அறை வெப்பநிலை |
| `lab.title` | How the simulated AI works | අනුකරණය කළ AI ක්‍රියා කරන ආකාරය | உருவகப்படுத்தப்பட்ட AI எப்படி செயல்படுகிறது |
| `lab.vehicle.bicycle` | Bicycle | බයිසිකලය | மிதிவண்டி |
| `lab.vehicle.car` | Car | මෝටර් රථය | கார் |
| `lab.vehicle.scooter` | Scooter | ස්කූටරය | ஸ்கூட்டர் |
| `lab.vehicle.three_wheeler` | Three-wheeler | ත්‍රීරෝද රථය | முச்சக்கர வண்டி |
| `lab.vehicle.walk` | On foot | පයින් | நடந்து |
| `lab.why` | Why? | ඇයි? | ஏன்? |

## landing

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `landing.footer.copyright` | © 2026 Team Blind Bandits · NEXUS 2026 prototype · all data synthetic | © 2026 Team Blind Bandits · NEXUS 2026 මූලාකෘතිය · සියලු දත්ත කෘත්‍රිමයි | © 2026 Team Blind Bandits · NEXUS 2026 முன்மாதிரி · அனைத்து தரவும் செயற்கையானவை |
| `landing.footer.platform` | Platform | වේදිකාව | தளம் |
| `landing.footer.points` | Dansal Points tonight | අද රෑ දන්සල් ස්ථාන | இன்றிரவு தன்சல் மையங்கள் |
| `landing.footer.resources` | Resources | සම්පත් | வளங்கள் |
| `landing.footer.workspaces` | Workspaces | වැඩබිම් | பணியிடங்கள் |
| `landing.hero.description` | Daily Dansal hands safe surplus cooked food from local businesses to volunteers already travelling that way, and on to open-to-all Dansal Points, all within its 2-hour safety window. | Daily Dansal ප්‍රදේශයේ ව්‍යාපාරවල ආරක්ෂිත ඉතිරි පිසූ ආහාර, දැනටමත් ඒ මඟින් ගමන් කරන ස්වේච්ඡා සේවකයන් හරහා, සැමට විවෘත දන්සල් ස්ථාන වෙත, පැය 2ක ආරක්ෂිත කාලය තුළ ලබා දෙයි. | Daily Dansal உள்ளூர் வணிகங்களின் பாதுகாப்பான மீதி சமைத்த உணவை, ஏற்கனவே அவ்வழியே பயணிக்கும் தன்னார்வலர்கள் மூலம், அனைவருக்கும் திறந்த தன்சல் மையங்களுக்கு, 2 மணி நேர பாதுகாப்புக் காலத்திற்குள் சேர்க்கிறது. |
| `landing.hero.eyebrow` | Colombo–Moratuwa · safe surplus food | කොළඹ–මොරටුව · ආරක්ෂිත ඉතිරි ආහාර | கொழும்பு–மொரட்டுவை · பாதுகாப்பான மீதி உணவு |
| `landing.hero.pointsLink` | Need a meal tonight? See open Dansal Points | අද රෑ කෑමක් අවශ්‍යද? විවෘත දන්සල් ස්ථාන බලන්න | இன்றிரவு உணவு தேவையா? திறந்துள்ள தன்சல் மையங்களைப் பாருங்கள் |
| `landing.hero.previewConfirmed` | 13:40 · Checked safe at St. Anne's Hall | 13:40 · St. Anne's Hall හිදී ආරක්ෂිත බව පරීක්ෂා කළා | 13:40 · St. Anne's Hall இல் பாதுகாப்பானது என சரிபார்க்கப்பட்டது |
| `landing.hero.previewListed` | 12:58 · Rice and curry listed | 12:58 · බත් සහ කරි ලැයිස්තුගත කළා | 12:58 · சோறும் கறியும் பட்டியலிடப்பட்டது |
| `landing.hero.previewMatched` | 13:02 · Hashini is on her way | 13:02 · Hashini පැමිණෙමින් සිටී | 13:02 · Hashini வந்துகொண்டிருக்கிறார் |
| `landing.hero.previewPicked` | 13:15 · Collected at Sunrise Bakery | 13:15 · Sunrise Bakery වෙතින් රැගෙන ගියා | 13:15 · Sunrise Bakery இல் எடுக்கப்பட்டது |
| `landing.hero.previewTitle` | One rescue, 42 minutes | එක් බේරා ගැනීමක්, මිනිත්තු 42 | ஒரு மீட்பு, 42 நிமிடங்கள் |
| `landing.hero.primary` | Start guided demo | මඟ පෙන්වන ආදර්ශනය අරඹන්න | வழிகாட்டப்பட்ட காட்சியைத் தொடங்கு |
| `landing.hero.secondary` | See how it works | එය ක්‍රියා කරන ආකාරය බලන්න | இது எப்படி செயல்படுகிறது என்று பார் |
| `landing.hero.title` | Tonight's surplus, tomorrow's shared meal. | අද රාත්‍රියේ ඉතිරිය, හෙට බෙදාගන්නා ආහාර වේල. | இன்றிரவின் மீதி, நாளைய பகிர்ந்த உணவு. |
| `landing.howItWorks.clockDescription` | A fixed rule starts a 2-hour countdown. Expired food is locked and can never be matched. | ස්ථාවර නීතියක් පැය 2ක ගණන් කිරීමක් අරඹයි. කල් ඉකුත් වූ ආහාර අගුළු දමා ඇති අතර කිසිදා ගැළපිය නොහැක. | ஒரு நிலையான விதி 2 மணி நேர எண்ணிக்கையைத் தொடங்குகிறது. காலாவதியான உணவு பூட்டப்பட்டு ஒருபோதும் பொருத்தப்படாது. |
| `landing.howItWorks.clockLink` | See the Safety Clock | ආරක්ෂිත ඔරලෝසුව බලන්න | பாதுகாப்புக் கடிகாரத்தைப் பார் |
| `landing.howItWorks.clockTitle` | Safety Clock | ආරක්ෂිත ඔරලෝසුව | பாதுகாப்புக் கடிகாரம் |
| `landing.howItWorks.description` | One donation, from listing to impact, in four steps. Open any step to try it. | එක් පරිත්‍යාගයක්, ලැයිස්තුගත කිරීමේ සිට බලපෑම දක්වා, පියවර හතරකින්. උත්සාහ කිරීමට ඕනෑම පියවරක් විවෘත කරන්න. | ஒரு நன்கொடை, பட்டியலிடுவதிலிருந்து தாக்கம் வரை, நான்கு படிகளில். முயற்சிக்க எந்தப் படியையும் திறக்கவும். |
| `landing.howItWorks.listDescription` | A donor lists surplus food and when it came off the heat, by voice note or text. | දායකයා ඉතිරි ආහාර සහ ඒවා ගින්නෙන් ඉවත් කළ වේලාව හඬ පණිවිඩයකින් හෝ පෙළකින් ලැයිස්තුගත කරයි. | நன்கொடையாளர் மீதி உணவையும் அது அடுப்பிலிருந்து இறக்கப்பட்ட நேரத்தையும் குரல் செய்தி அல்லது உரை மூலம் பட்டியலிடுகிறார். |
| `landing.howItWorks.listLink` | Try listing food | ආහාර ලැයිස්තුගත කර බලන්න | உணவைப் பட்டியலிட்டுப் பார் |
| `landing.howItWorks.listTitle` | List | ලැයිස්තුගත කරන්න | பட்டியலிடு |
| `landing.howItWorks.matchDescription` | Simple, explainable rules suggest a volunteer already travelling that way, and show why. | සරල, පැහැදිලි කළ හැකි නීති දැනටමත් ඒ මඟින් යන ස්වේච්ඡා සේවකයෙකු යෝජනා කර හේතුව පෙන්වයි. | எளிய, விளக்கக்கூடிய விதிகள் ஏற்கனவே அவ்வழியே பயணிக்கும் தன்னார்வலரைப் பரிந்துரைத்து காரணத்தைக் காட்டுகின்றன. |
| `landing.howItWorks.matchLink` | See volunteer missions | ස්වේච්ඡා මෙහෙයුම් බලන්න | தன்னார்வலர் பணிகளைப் பார் |
| `landing.howItWorks.matchTitle` | Match | ගැළපීම | பொருத்து |
| `landing.howItWorks.servedDescription` | The Dansal Point confirms the food is safe and serves anyone. Everyone sees meals served, never who ate them. | දන්සල් ස්ථානය ආහාර ආරක්ෂිත බව තහවුරු කර ඕනෑම කෙනෙකුට සේවය කරයි. සැමට පෙනෙන්නේ සැපයූ ආහාර වේල් මිස ඒවා කෑවේ කවුද යන්න නොවේ. | தன்சல் மையம் உணவு பாதுகாப்பானது என உறுதிசெய்து யாருக்கும் வழங்குகிறது. அனைவரும் வழங்கிய உணவுகளைப் பார்க்கலாம், யார் சாப்பிட்டார்கள் என்பதை அல்ல. |
| `landing.howItWorks.servedLink` | See meals served | සැපයූ ආහාර වේල් බලන්න | வழங்கிய உணவுகளைப் பார் |
| `landing.howItWorks.servedTitle` | Served & seen | සේවය කළා සහ දුටුවා | வழங்கப்பட்டது, காணப்பட்டது |
| `landing.howItWorks.step` | Step {n} | පියවර {n} | படி {n} |
| `landing.howItWorks.title` | How it works | එය ක්‍රියා කරන ආකාරය | இது எப்படி செயல்படுகிறது |
| `landing.nav.about` | Why it matters | එය වැදගත් වන්නේ ඇයි | இது ஏன் முக்கியம் |
| `landing.nav.designSystem` | Design system | නිර්මාණ පද්ධතිය | வடிவமைப்பு அமைப்பு |
| `landing.nav.howItWorks` | How it works | එය ක්‍රියා කරන ආකාරය | இது எப்படி செயல்படுகிறது |
| `landing.nav.roles` | Roles | භූමිකා | பங்குகள் |
| `landing.nav.signIn` | Sign in | පිවිසෙන්න | உள்நுழை |
| `landing.nav.startDemo` | Start guided demo | මඟ පෙන්වන ආදර්ශනය අරඹන්න | வழிகாட்டப்பட்ட காட்சியைத் தொடங்கு |
| `landing.overview.accountsLabel` | Accounts or forms needed to receive food | ආහාර ලබා ගැනීමට අවශ්‍ය ගිණුම් හෝ පෝරම | உணவு பெறத் தேவையான கணக்குகள் அல்லது படிவங்கள் |
| `landing.overview.description` | Built for the Colombo–Moratuwa corridor, where good food is thrown away every evening a few kilometres from people who need it. These are design rules, not usage figures. | කොළඹ–මොරටුව මාර්ගය සඳහා නිර්මිතයි. එහි සෑම සවසකම හොඳ ආහාර, අවශ්‍ය අයට කිලෝමීටර කිහිපයක් දුරින් ඉවත දමනු ලැබේ. මේවා නිර්මාණ නීති මිස භාවිත සංඛ්‍යා නොවේ. | கொழும்பு–மொரட்டுவை வழித்தடத்திற்காக உருவாக்கப்பட்டது. அங்கு ஒவ்வொரு மாலையும் தேவைப்படுவோரிடமிருந்து சில கிலோமீட்டர் தொலைவில் நல்ல உணவு வீசப்படுகிறது. இவை வடிவமைப்பு விதிகள், பயன்பாட்டு எண்ணிக்கைகள் அல்ல. |
| `landing.overview.languagesLabel` | Languages: English, Sinhala and Tamil | භාෂා: ඉංග්‍රීසි, සිංහල සහ දෙමළ | மொழிகள்: ஆங்கிலம், சிங்களம், தமிழ் |
| `landing.overview.rolesLabel` | Roles working on one shared rescue | එක් බේරා ගැනීමක වැඩ කරන භූමිකා | ஒரே மீட்பில் பணியாற்றும் பங்குகள் |
| `landing.overview.safetyLabel` | Safety window for cooked food at room temperature | කාමර උෂ්ණත්වයේ පිසූ ආහාර සඳහා ආරක්ෂිත කාලය | அறை வெப்பநிலையில் சமைத்த உணவுக்கான பாதுகாப்புக் காலம் |
| `landing.overview.safetyUnit` | h | පැය | மணி |
| `landing.overview.title` | Why Daily Dansal | Daily Dansal ඇයි | ஏன் Daily Dansal |
| `landing.roles.description` | Follow the same donation from each side. Every person, business and number here is fictional. | එකම පරිත්‍යාගය එක් එක් පැත්තෙන් අනුගමනය කරන්න. මෙහි සිටින සියලු පුද්ගලයන්, ව්‍යාපාර සහ අංක ප්‍රබන්ධයකි. | ஒரே நன்கொடையை ஒவ்வொரு பக்கத்திலிருந்தும் பின்தொடருங்கள். இங்குள்ள அனைத்து நபர்களும், வணிகங்களும், எண்களும் கற்பனையானவை. |
| `landing.roles.donorDescription` | Owns Sunrise Bakery in Moratuwa. Lists tonight's surplus in under a minute, by voice note or text. | මොරටුවේ Sunrise Bakery හිමිකරු. අද රාත්‍රියේ ඉතිරිය විනාඩියකටත් අඩු කාලයකින් හඬ පණිවිඩයකින් හෝ පෙළකින් ලැයිස්තුගත කරයි. | மொரட்டுவையில் Sunrise Bakery உரிமையாளர். இன்றிரவின் மீதியை ஒரு நிமிடத்திற்குள் குரல் செய்தி அல்லது உரை மூலம் பட்டியலிடுகிறார். |
| `landing.roles.donorLink` | Open the donor workspace | දායක වැඩබිම විවෘත කරන්න | நன்கொடையாளர் பணியிடத்தைத் திற |
| `landing.roles.donorTitle` | Donor · Ruwan | දායකයා · Ruwan | நன்கொடையாளர் · Ruwan |
| `landing.roles.hostDescription` | Checks food on arrival with a QR code, then serves anyone who comes. No questions asked. | පැමිණි විට QR කේතයකින් ආහාර පරීක්ෂා කර, පැමිණෙන ඕනෑම කෙනෙකුට සේවය කරයි. ප්‍රශ්න නැත. | வந்தவுடன் QR குறியீட்டால் உணவைச் சரிபார்த்து, வரும் எவருக்கும் வழங்குகிறது. கேள்விகள் இல்லை. |
| `landing.roles.hostLink` | Open the host workspace | සත්කාරක වැඩබිම විවෘත කරන්න | நடத்துநர் பணியிடத்தைத் திற |
| `landing.roles.hostTitle` | Dansal Point host · St. Anne's Hall | දන්සල් ස්ථාන සත්කාරක · St. Anne's Hall | தன்சல் மைய நடத்துநர் · St. Anne's Hall |
| `landing.roles.recipientDescription` | Finds today's food by SMS on a shared basic phone. No app, no account, no name recorded. | හවුලේ භාවිත කරන සාමාන්‍ය දුරකථනයකින් SMS හරහා අද ආහාර සොයා ගනී. යෙදුමක් නැත, ගිණුමක් නැත, නමක් සටහන් නොවේ. | பகிரப்பட்ட சாதாரண தொலைபேசியில் SMS மூலம் இன்றைய உணவைக் கண்டறிகிறார். செயலி இல்லை, கணக்கு இல்லை, பெயர் பதிவு இல்லை. |
| `landing.roles.recipientLink` | See the SMS inbox | SMS එන ලිපි බලන්න | SMS உள்பெட்டியைப் பார் |
| `landing.roles.recipientTitle` | Recipient · basic-phone SMS | ලබන්නා · සාමාන්‍ය දුරකථන SMS | பெறுநர் · சாதாரண தொலைபேசி SMS |
| `landing.roles.title` | One rescue, four roles | එක් බේරා ගැනීමක්, භූමිකා හතරක් | ஒரு மீட்பு, நான்கு பங்குகள் |
| `landing.roles.volunteerDescription` | Undergrad and Rotaractor. Picks up food on her Katubedda → Dehiwala scooter commute. | උපාධි අපේක්ෂිකාවක් සහ රොටරැක්ට් සාමාජිකාවක්. කටුබැද්ද → දෙහිවල ස්කූටර් ගමනේදී ආහාර රැගෙන යයි. | பல்கலைக்கழக மாணவி, ரோட்டராக்ட் உறுப்பினர். கட்டுபெத்த → தெஹிவளை ஸ்கூட்டர் பயணத்தில் உணவை எடுக்கிறார். |
| `landing.roles.volunteerLink` | Open the volunteer workspace | ස්වේච්ඡා වැඩබිම විවෘත කරන්න | தன்னார்வலர் பணியிடத்தைத் திற |
| `landing.roles.volunteerTitle` | Volunteer · Hashini | ස්වේච්ඡා සේවිකාව · Hashini | தன்னார்வலர் · Hashini |

## map

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `map.route` | Volunteer's usual route | ස්වේච්ඡා සේවකයාගේ සාමාන්‍ය මාර්ගය | தன்னார்வலரின் வழக்கமான வழி |
| `map.routeLength` | Your route, about {km} km | ඔබේ මාර්ගය, කි.මී. {km} පමණ | உங்கள் வழி, சுமார் {km} கி.மீ. |
| `map.routeSummary` | Usual route from {from} to {to}, about {km} km. | {from} සිට {to} දක්වා සාමාන්‍ය මාර්ගය, කි.මී. {km} පමණ. | {from} இலிருந்து {to} வரை வழக்கமான வழி, சுமார் {km} கி.மீ. |
| `map.summary` | From {from} to {to}, about {km} km. | {from} සිට {to} දක්වා, කි.මී. {km} පමණ. | {from} முதல் {to} வரை, சுமார் {km} கி.மீ. |
| `map.title` | Route | මාර්ගය | வழி |
| `map.trip` | Trip, about {km} km | ගමන, කි.මී. {km} පමණ | பயணம், சுமார் {km} கி.மீ. |

## network

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `network.queued.body` | Saved on this phone. It will be sent when you're back online. | මෙම දුරකථනයේ සුරැකිණි. ඔබ නැවත සබැඳි වූ විට යවනු ලැබේ. | இந்தத் தொலைபேசியில் சேமிக்கப்பட்டது. மீண்டும் இணைப்பு கிடைத்ததும் அனுப்பப்படும். |
| `network.queued.later` | It will be sent when you're back online. | ඔබ නැවත සබැඳි වූ විට යවනු ලැබේ. | மீண்டும் இணைப்பு கிடைத்ததும் அனுப்பப்படும். |
| `network.queued.title` | Saved on this phone | මෙම දුරකථනයේ සුරැකිණි | இந்தத் தொலைபேசியில் சேமிக்கப்பட்டது |
| `network.sending` | Sending… | යවමින්… | அனுப்புகிறது… |
| `network.settings.offline` | Simulate offline | නොබැඳි බව අනුකරණය කරන්න | இணைப்பின்மையை உருவகப்படுத்து |
| `network.settings.offlineHint` | Volunteer actions wait in an outbox until you switch this off. | මෙය අක්‍රිය කරන තුරු ස්වේච්ඡා ක්‍රියා පිටතට යන පෙට්ටියේ රැඳේ. | இதை அணைக்கும் வரை தன்னார்வலர் செயல்கள் அனுப்புப் பெட்டியில் காத்திருக்கும். |
| `network.settings.poor` | Simulate poor connection | දුර්වල සම්බන්ධතාවයක් අනුකරණය කරන්න | மோசமான இணைப்பை உருவகப்படுத்து |
| `network.settings.poorHint` | Actions take 3 seconds and pages load slowly. | ක්‍රියා තත්පර 3 ක් ගන්නා අතර පිටු සෙමින් පූරණය වේ. | செயல்களுக்கு 3 விநாடிகள் ஆகும், பக்கங்கள் மெதுவாக ஏறும். |
| `network.settings.title` | Connection | සම්බන්ධතාවය | இணைப்பு |
| `network.simulatedOffline` | You're offline (simulated). Actions are saved and sent later. | ඔබ නොබැඳිව සිටී (අනුකරණය). ක්‍රියා සුරැක පසුව යවනු ලැබේ. | நீங்கள் இணைப்பில் இல்லை (உருவகப்படுத்தப்பட்டது). செயல்கள் சேமிக்கப்பட்டு பின்னர் அனுப்பப்படும். |
| `network.smsHint` | No data? Reply YES to the SMS offer to accept. | දත්ත නැද්ද? පිළිගැනීමට SMS ඉල්ලීමට YES ලෙස පිළිතුරු දෙන්න. | டேட்டா இல்லையா? ஏற்க SMS வாய்ப்புக்கு YES என்று பதிலளியுங்கள். |
| `network.syncFailed.one` | 1 update couldn't be sent: it was too late (the offer or safe time had passed). | යාවත්කාලීන 1 ක් යැවිය නොහැකි විය: ප්‍රමාද වැඩියි (ඉල්ලීම හෝ ආරක්ෂිත කාලය ඉක්මවා ඇත). | 1 புதுப்பிப்பை அனுப்ப முடியவில்லை: தாமதமாகிவிட்டது (வாய்ப்பு அல்லது பாதுகாப்பு நேரம் கடந்துவிட்டது). |
| `network.syncFailed.other` | {count} updates couldn't be sent: they were too late (the offer or safe time had passed). | යාවත්කාලීන {count} ක් යැවිය නොහැකි විය: ප්‍රමාද වැඩියි (ඉල්ලීම හෝ ආරක්ෂිත කාලය ඉක්මවා ඇත). | {count} புதுப்பிப்புகளை அனுப்ப முடியவில்லை: தாமதமாகிவிட்டது (வாய்ப்பு அல்லது பாதுகாப்பு நேரம் கடந்துவிட்டது). |
| `network.synced.one` | Synced 1 update | යාවත්කාලීන 1 ක් සමමුහුර්ත කළා | 1 புதுப்பிப்பு ஒத்திசைக்கப்பட்டது |
| `network.synced.other` | Synced {count} updates | යාවත්කාලීන {count} ක් සමමුහුර්ත කළා | {count} புதுப்பிப்புகள் ஒத்திசைக்கப்பட்டன |
| `network.waiting.one` | 1 update waiting | යාවත්කාලීන 1 ක් රැඳී ඇත | 1 புதுப்பிப்பு காத்திருக்கிறது |
| `network.waiting.other` | {count} updates waiting | යාවත්කාලීන {count} ක් රැඳී ඇත | {count} புதுப்பிப்புகள் காத்திருக்கின்றன |

## notifications

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `notifications.emptyBody` | Matches, pickups and safety alerts will show here. | ගැළපීම්, එකතු කිරීම් සහ ආරක්ෂක ඇඟවීම් මෙහි පෙන්වයි. | பொருத்தங்கள், சேகரிப்புகள் மற்றும் பாதுகாப்பு எச்சரிக்கைகள் இங்கே தோன்றும். |
| `notifications.emptyTitle` | No notifications yet | තවම දැනුම්දීම් නැත | இன்னும் அறிவிப்புகள் இல்லை |
| `notifications.newBadge` | New | නව | புதியது |
| `notifications.openWithCount` | Notifications, {count} unread | දැනුම්දීම්, නොකියවූ {count} | அறிவிப்புகள், படிக்காதவை {count} |
| `notifications.title` | Notifications | දැනුම්දීම් | அறிவிப்புகள் |
| `notifications.unread` | {count} unread | නොකියවූ {count} | படிக்காதவை {count} |

## offline

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `offline.message` | You're offline. The prototype keeps working on this device. | ඔබ නොබැඳි ය. මූලාකෘතිය මෙම උපාංගයේ දිගටම ක්‍රියා කරයි. | நீங்கள் இணைப்பில் இல்லை. முன்மாதிரி இந்தச் சாதனத்தில் தொடர்ந்து செயல்படும். |

## publicPoints

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `publicPoints.description` | Free cooked food, open to everyone. No login, no account, no questions asked. | නොමිලේ පිසූ ආහාර, සැමට විවෘතයි. පිවිසීමක්, ගිණුමක් හෝ ප්‍රශ්න නැත. | இலவச சமைத்த உணவு, அனைவருக்கும் திறந்திருக்கும். உள்நுழைவு, கணக்கு, கேள்விகள் எதுவும் இல்லை. |
| `publicPoints.diet.halal` | Halal food | හලාල් ආහාර | ஹலால் உணவு |
| `publicPoints.diet.no_beef` | No beef | හරක් මස් නැත | மாட்டிறைச்சி இல்லை |
| `publicPoints.diet.no_pork` | No pork | ඌරු මස් නැත | பன்றி இறைச்சி இல்லை |
| `publicPoints.diet.vegetarian` | Vegetarian food | නිර්මාංශ ආහාර | சைவ உணவு |
| `publicPoints.food` | Food | ආහාර | உணவு |
| `publicPoints.foodBySms` | Food types are shared by SMS as food arrives. | ආහාර පැමිණෙන විට ආහාර වර්ග SMS මගින් දැනුම් දෙනු ලැබේ. | உணவு வந்ததும் உணவு வகைகள் SMS மூலம் தெரிவிக்கப்படும். |
| `publicPoints.hours` | Tonight {from} to {until} | අද රෑ {from} සිට {until} දක්වා | இன்றிரவு {from} முதல் {until} வரை |
| `publicPoints.kinds.church` | Church hall | පල්ලි ශාලාව | தேவாலய மண்டபம் |
| `publicPoints.kinds.kitchen` | Community kitchen | ප්‍රජා මුළුතැන්ගෙය | சமூக சமையலறை |
| `publicPoints.kinds.mosque` | Mosque community kitchen | පල්ලියේ ප්‍රජා මුළුතැන්ගෙය | பள்ளிவாசல் சமூக சமையலறை |
| `publicPoints.kinds.temple` | Temple | විහාරය | விகாரை |
| `publicPoints.loading` | Checking tonight's food… | අද රෑ ආහාර පරීක්ෂා කරමින්… | இன்றிரவு உணவைச் சரிபார்க்கிறது… |
| `publicPoints.openToAll` | Open to everyone · no questions asked | සැමට විවෘතයි · කිසිදු ප්‍රශ්නයක් නැත | அனைவருக்கும் திறந்திருக்கும் · கேள்விகள் இல்லை |
| `publicPoints.privacy` | This page doesn't track you or ask for your location. It works without images and on slow connections. | මෙම පිටුව ඔබව ලුහුබඳින්නේ හෝ ඔබේ ස්ථානය ඉල්ලන්නේ නැත. රූප නොමැතිව සහ මන්දගාමී සම්බන්ධතා මත ක්‍රියා කරයි. | இந்தப் பக்கம் உங்களைக் கண்காணிப்பதில்லை, உங்கள் இருப்பிடத்தைக் கேட்பதில்லை. படங்கள் இல்லாமலும் மெதுவான இணைப்பிலும் வேலை செய்யும். |
| `publicPoints.smsBody` | Ask any Point to add a basic phone to its SMS list. You get a free message when food is ready, in Sinhala, Tamil or English. | සාමාන්‍ය දුරකථනයක් SMS ලැයිස්තුවට එක් කරන ලෙස ඕනෑම ස්ථානයකින් ඉල්ලන්න. ආහාර සූදානම් වූ විට සිංහල, දෙමළ හෝ ඉංග්‍රීසියෙන් නොමිලේ පණිවිඩයක් ලැබේ. | ஒரு சாதாரண தொலைபேசியை SMS பட்டியலில் சேர்க்க எந்த மையத்திடமும் கேளுங்கள். உணவு தயாரானதும் சிங்களம், தமிழ் அல்லது ஆங்கிலத்தில் இலவசச் செய்தி வரும். |
| `publicPoints.smsTitle` | No smartphone? Use SMS | ස්මාර්ට් දුරකථනයක් නැද්ද? SMS භාවිත කරන්න | ஸ்மார்ட்போன் இல்லையா? SMS பயன்படுத்துங்கள் |
| `publicPoints.state.closed` | Closed for tonight | අද රෑට වසා ඇත | இன்றிரவு மூடப்பட்டது |
| `publicPoints.state.later` | Opens at {from} | {from} ට විවෘත වේ | {from} க்கு திறக்கும் |
| `publicPoints.state.open` | Open now | දැන් විවෘතයි | இப்போது திறந்துள்ளது |
| `publicPoints.title` | Dansal Points tonight | අද රෑ දන්සල් ස්ථාන | இன்றிரவு தன்சல் மையங்கள் |
| `publicPoints.welcome` | Open to everyone · no questions asked. You don't need to bring anything or show anything. | සැමට විවෘතයි · කිසිදු ප්‍රශ්නයක් නැත. කිසිවක් ගෙන ඒමට හෝ පෙන්වීමට අවශ්‍ය නැත. | அனைவருக்கும் திறந்திருக்கும் · கேள்விகள் இல்லை. எதையும் கொண்டு வரவோ காட்டவோ தேவையில்லை. |
| `publicPoints.when` | Open | විවෘත | திறந்திருக்கும் நேரம் |
| `publicPoints.where` | Address | ලිපිනය | முகவரி |

## rescue

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `rescue.listing.defaultTitle` | Surplus food | අතිරික්ත ආහාර | மிகை உணவு |
| `rescue.notify.checkedIn.body` | {volunteer} is at your door for {dish}. Open the handover. | {volunteer} {dish} සඳහා ඔබේ දොරකඩ සිටී. භාරදීම විවෘත කරන්න. | {dish}க்காக {volunteer} உங்கள் வாசலில் இருக்கிறார். ஒப்படைப்பைத் திறக்கவும். |
| `rescue.notify.checkedIn.title` | Volunteer arrived | ස්වේච්ඡා සේවකයා පැමිණියා | தன்னார்வலர் வந்துவிட்டார் |
| `rescue.notify.collectRequest.body` | {portions} portions of {dish} from {donor} have no volunteer. Safe until {safeUntil}. | {donor} වෙතින් {dish} කොටස් {portions}කට ස්වේච්ඡා සේවකයෙකු නැත. {safeUntil} දක්වා ආරක්ෂිතයි. | {donor} இடமிருந்து {dish} {portions} பங்குகளுக்கு தன்னார்வலர் இல்லை. {safeUntil} வரை பாதுகாப்பானது. |
| `rescue.notify.collectRequest.title` | Can you collect? | ඔබට රැගෙන යා හැකිද? | நீங்கள் எடுத்துச் செல்ல முடியுமா? |
| `rescue.notify.confirmed.body` | {point} confirmed {dish} was safe. You earned {points} points. | {dish} ආරක්ෂිත බව {point} තහවුරු කළා. ඔබට ලකුණු {points}ක් ලැබුණා. | {dish} பாதுகாப்பானது என {point} உறுதிசெய்தது. நீங்கள் {points} புள்ளிகள் பெற்றீர்கள். |
| `rescue.notify.confirmed.title` | {meals} meals served | ආහාර වේල් {meals}ක් බෙදුවා | {meals} உணவுகள் வழங்கப்பட்டன |
| `rescue.notify.delivered.body` | {volunteer} delivered {dish} at {time}. Check it and confirm in Tonight. | {volunteer} {time} ට {dish} භාර දුන්නා. අද රාත්‍රී කොටසේ පරීක්ෂා කර තහවුරු කරන්න. | {volunteer} {time} க்கு {dish} ஐ ஒப்படைத்தார். இன்றிரவு பகுதியில் சரிபார்த்து உறுதிசெய்யவும். |
| `rescue.notify.delivered.title` | Arrived: please check | පැමිණියා: කරුණාකර පරීක්ෂා කරන්න | வந்தது: சரிபார்க்கவும் |
| `rescue.notify.escalated.body` | {portions} portions of {dish} from {donor}, safe until {safeUntil}. Anyone on the way can take it. | {donor} වෙතින් {dish} කොටස් {portions}ක්, {safeUntil} දක්වා ආරක්ෂිතයි. මඟ යන ඕනෑම අයෙකුට ගත හැක. | {donor} இலிருந்து {dish} {portions} பங்குகள், {safeUntil} வரை பாதுகாப்பானது. வழியில் செல்லும் எவரும் எடுக்கலாம். |
| `rescue.notify.escalated.title` | Urgent: food needs a volunteer | හදිසි: ආහාරයට ස්වේච්ඡා සේවකයෙක් අවශ්‍යයි | அவசரம்: உணவுக்கு தன்னார்வலர் தேவை |
| `rescue.notify.expired.body` | {dish} passed its safe time ({time}) and was locked. | {dish} එහි ආරක්ෂිත වේලාව ({time}) ඉක්මවූ නිසා අගුළු දැමුණා. | {dish} அதன் பாதுகாப்பான நேரத்தை ({time}) கடந்ததால் பூட்டப்பட்டது. |
| `rescue.notify.expired.title` | Safety Clock ran out | ආරක්ෂක ඔරලෝසුව අවසන් විය | பாதுகாப்புக் கடிகாரம் முடிந்தது |
| `rescue.notify.expiredDonor.body` | Nobody could reach {dish} before its safe time ({time}), so it's locked and won't go to people. It can still go to compost or animal feed. | ආරක්ෂිත කාලය ({time}) ට පෙර කිසිවෙකුට {dish} වෙත ළඟා විය නොහැකි විය, එබැවින් එය අගුළු දමා ඇති අතර මිනිසුන්ට නොයයි. එය තවමත් කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යා හැක. | பாதுகாப்பான நேரத்திற்கு ({time}) முன் யாரும் {dish} ஐ அடைய முடியவில்லை, எனவே அது பூட்டப்பட்டது, மக்களுக்குச் செல்லாது. அது இன்னும் உரம் அல்லது கால்நடைத் தீவனத்திற்குச் செல்லலாம். |
| `rescue.notify.expiredDonor.title` | Thank you for trying tonight | අද රාත්‍රියේ උත්සාහ කළාට ස්තුතියි | இன்றிரவு முயற்சித்ததற்கு நன்றி |
| `rescue.notify.flagged.body` | {dish} can't be listed yet. Open it to see why. | {dish} තවම ලැයිස්තුගත කළ නොහැක. හේතුව බැලීමට එය විවෘත කරන්න. | {dish} ஐ இன்னும் பட்டியலிட முடியாது. காரணத்தைப் பார்க்க அதைத் திறக்கவும். |
| `rescue.notify.flagged.title` | Listing needs a fix | ලැයිස්තුව නිවැරදි කළ යුතුය | பட்டியலுக்குத் திருத்தம் தேவை |
| `rescue.notify.flaggedCheck.body` | {dish} is waiting for your check before anyone is asked to collect it. | කිසිවෙකුගෙන් රැගෙන යාමට ඉල්ලීමට පෙර {dish} ඔබේ පරීක්ෂාව බලාපොරොත්තුවෙන් සිටී. | யாரிடமும் எடுத்துச் செல்லக் கேட்கும் முன் {dish} உங்கள் சரிபார்ப்புக்காகக் காத்திருக்கிறது. |
| `rescue.notify.flaggedCheck.title` | Please confirm a few things | කරුණාකර කරුණු කිහිපයක් තහවුරු කරන්න | சில விஷயங்களை உறுதிசெய்யவும் |
| `rescue.notify.hostCollecting.body` | The team at {point} will pick up {dish} at about {eta}. | {point} කණ්ඩායම {eta} පමණ {dish} රැගෙන යනු ඇත. | {point} குழு சுமார் {eta} மணிக்கு {dish} ஐ எடுத்துச் செல்லும். |
| `rescue.notify.hostCollecting.title` | {point} is collecting it | {point} එය රැගෙන යයි | {point} எடுத்துச் செல்கிறது |
| `rescue.notify.incoming.body` | {portions} portions of {dish} with {volunteer}, arriving around {eta}. | {volunteer} සමඟ {dish} කොටස් {portions}ක්, {eta} පමණ පැමිණේ. | {volunteer} உடன் {dish} {portions} பங்குகள், சுமார் {eta} க்கு வரும். |
| `rescue.notify.incoming.title` | Food on the way | ආහාර පැමිණෙමින් | உணவு வருகிறது |
| `rescue.notify.matched.body` | {volunteer} will collect {dish} around {eta} and take it to {point}. | {volunteer} {eta} පමණ {dish} එකතු කර {point} වෙත ගෙන යයි. | {volunteer} சுமார் {eta} க்கு {dish} ஐ சேகரித்து {point} க்கு கொண்டு செல்வார். |
| `rescue.notify.matched.title` | Matched | ගැළපිණි | பொருத்தப்பட்டது |
| `rescue.notify.noVolunteer.body` | Nobody nearby can take {dish} right now. You can escalate it. | දැන් {dish} ගෙන යාමට අවට කිසිවෙක් නැත. ඔබට එය ඉහළට යොමු කළ හැක. | இப்போது {dish} ஐ எடுக்க அருகில் யாரும் இல்லை. நீங்கள் அதை மேலே அனுப்பலாம். |
| `rescue.notify.noVolunteer.title` | No volunteer free yet | තවම නිදහස් ස්වේච්ඡා සේවකයෙක් නැත | இன்னும் தன்னார்வலர் கிடைக்கவில்லை |
| `rescue.notify.offer.body` | {portions} portions of {dish} from {donor} for {point}. Pickup around {time}. | {donor} වෙතින් {dish} කොටස් {portions}ක් {point} සඳහා. එකතු කිරීම {time} පමණ. | {donor} இலிருந்து {dish} {portions} பங்குகள், {point} க்கு. சுமார் {time} க்கு சேகரிப்பு. |
| `rescue.notify.offer.title` | New rescue offer | නව බේරාගැනීමේ යෝජනාවක් | புதிய மீட்பு வாய்ப்பு |
| `rescue.notify.pickedUp.body` | {volunteer} collected {dish} at {time}. | {volunteer} {time} ට {dish} එකතු කළා. | {volunteer} {time} க்கு {dish} ஐ சேகரித்தார். |
| `rescue.notify.pickedUp.title` | Collected | එකතු කළා | சேகரிக்கப்பட்டது |
| `rescue.notify.pointsEarned.body` | {point} confirmed {dish} was safe: {meals} meals served. | {dish} ආරක්ෂිත බව {point} තහවුරු කළා: ආහාර වේල් {meals}ක් බෙදුවා. | {dish} பாதுகாப்பானது என {point} உறுதிசெய்தது: {meals} உணவுகள் வழங்கப்பட்டன. |
| `rescue.notify.pointsEarned.title` | +{points} points | +ලකුණු {points} | +{points} புள்ளிகள் |
| `rescue.notify.rejected.not_as_listed` | {dish} didn't match the listing. No points for this rescue. | {dish} ලැයිස්තුවට ගැළපුණේ නැහැ. මෙම බේරා ගැනීමට ලකුණු නැහැ. | {dish} பட்டியலுடன் பொருந்தவில்லை. இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejected.other` | The host had a safety concern about {dish}. No points for this rescue. | සත්කාරකට {dish} ගැන ආරක්ෂක ගැටලුවක් තිබුණා. මෙම බේරාගැනීමට ලකුණු නැත. | {dish} பற்றி விருந்தோம்புநருக்குப் பாதுகாப்புக் கவலை இருந்தது. இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejected.packaging` | {dish} arrived with damaged or open packaging. No points for this rescue. | {dish} හානි වූ හෝ විවෘත ඇසුරුමකින් පැමිණියා. මෙම බේරාගැනීමට ලකුණු නැත. | {dish} சேதமடைந்த அல்லது திறந்த பொதியுடன் வந்தது. இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejected.temperature` | {dish} wasn't at a safe temperature. No points for this rescue. | {dish} ආරක්ෂිත උෂ්ණත්වයක නොතිබුණා. මෙම බේරාගැනීමට ලකුණු නැත. | {dish} பாதுகாப்பான வெப்பநிலையில் இல்லை. இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejected.time` | {dish} arrived too late to serve safely. No points for this rescue. | {dish} ආරක්ෂිතව බෙදීමට ප්‍රමාද වී පැමිණියා. මෙම බේරාගැනීමට ලකුණු නැත. | {dish} பாதுகாப்பாக வழங்க மிகத் தாமதமாக வந்தது. இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejected.title` | Not accepted at {point} | {point} හි පිළිගත්තේ නැත | {point} இல் ஏற்கப்படவில்லை |
| `rescue.notify.rejectedDonor.not_as_listed` | {dish} didn't match the listing at {point}, so it wasn't served. Thank you for sharing. The food can go to compost or animal feed. Our team will check in kindly. No points are given for this rescue. | {dish} {point} හිදී ලැයිස්තුවට නොගැළපුණු නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. අපේ කණ්ඩායම කාරුණිකව ඔබව සම්බන්ධ කරගනීවි. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ. | {dish} {point} இல் பட்டியலுடன் பொருந்தாததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். எங்கள் குழு அன்புடன் உங்களைத் தொடர்புகொள்ளும். இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejectedDonor.other` | {point} had a safety concern about {dish}, so it wasn't served. Thank you for sharing. The food can go to compost or animal feed. Our team will check in kindly. No points are given for this rescue. | {point} හට {dish} ගැන ආරක්ෂක ගැටලුවක් තිබූ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. අපේ කණ්ඩායම කාරුණිකව ඔබව සම්බන්ධ කරගනීවි. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ. | {dish} குறித்து {point} க்கு பாதுகாப்புக் கவலை இருந்ததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். எங்கள் குழு அன்புடன் உங்களைத் தொடர்புகொள்ளும். இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejectedDonor.packaging` | {dish} arrived at {point} with damaged packaging, so it wasn't served. Thank you for sharing. The food can go to compost or animal feed. Sealed containers help next time. No points are given for this rescue. | {dish} {point} වෙත පැමිණියේ හානි වූ ඇසුරුමක් සමඟ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. ඊළඟ වතාවේ මුද්‍රා තැබූ බඳුන් උදව් වේ. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ. | {dish} சேதமடைந்த பொதியுடன் {point} வந்ததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். அடுத்த முறை மூடிய கொள்கலன்கள் உதவும். இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejectedDonor.temperature` | {dish} wasn't at a safe temperature at {point}, so it wasn't served. Thank you for sharing. The food can go to compost or animal feed. No points are given for this rescue. | {dish} {point} හිදී ආරක්ෂිත උෂ්ණත්වයක නොතිබූ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි. ආහාර කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ. | {dish} {point} இல் பாதுகாப்பான வெப்பநிலையில் இல்லாததால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி. உணவை உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.rejectedDonor.time` | {dish} was past its safe time when it reached {point}, so it wasn't served. Thank you for sharing: please don't give it to people now. It can go to compost or animal feed instead. No points are given for this rescue. | {dish} {point} වෙත ළඟා වන විට ආරක්ෂිත කාලය ඉක්මවා තිබූ නිසා එය බෙදා දුන්නේ නැහැ. බෙදාගත්තාට ස්තූතියි: දැන් එය මිනිසුන්ට දෙන්න එපා. ඒ වෙනුවට කොම්පෝස්ට් හෝ සත්ව ආහාර සඳහා යොදන්න පුළුවන්. මෙම බේරා ගැනීමට ලකුණු ලැබෙන්නේ නැහැ. | {dish} {point} வந்தடைந்தபோது பாதுகாப்பான நேரம் கடந்துவிட்டதால் பரிமாறப்படவில்லை. பகிர்ந்ததற்கு நன்றி: இப்போது இதை மக்களுக்குக் கொடுக்க வேண்டாம். அதற்குப் பதிலாக உரம் அல்லது கால்நடைத் தீவனமாகப் பயன்படுத்தலாம். இந்த மீட்புக்குப் புள்ளிகள் இல்லை. |
| `rescue.notify.volunteerWithdrew.body` | {volunteer} can't make it in time for {dish}. We're asking other volunteers now. | {volunteer} ට {dish} සඳහා වෙලාවට එන්න බැහැ. අපි දැන් වෙනත් ස්වේච්ඡා සේවකයින්ගෙන් අසමින් සිටිමු. | {volunteer} {dish} க்கு நேரத்தில் வர முடியாது. இப்போது மற்ற தன்னார்வலர்களிடம் கேட்கிறோம். |
| `rescue.notify.volunteerWithdrew.title` | Finding another volunteer | වෙනත් ස්වේච්ඡා සේවකයෙකු සොයමින් | வேறு தன்னார்வலரைத் தேடுகிறோம் |
| `rescue.notify.widened.body` | Less than 45 minutes left for {dish}, so we asked {point} and {count} volunteers at once. | {dish} සඳහා මිනිත්තු 45කට අඩු කාලයක් ඉතිරිව ඇති නිසා අපි {point} සහ ස්වේච්ඡා සේවකයන් {count} දෙනෙකුගෙන් එකවර ඇසුවෙමු. | {dish} க்கு 45 நிமிடங்களுக்கும் குறைவாக உள்ளதால் {point} மற்றும் {count} தன்னார்வலர்களிடம் ஒரே நேரத்தில் கேட்டோம். |
| `rescue.notify.widened.hostOnly` | Less than 45 minutes left for {dish}. No volunteer nearby fits, so we asked {point} if they can collect it. | {dish} සඳහා මිනිත්තු 45කට අඩු කාලයක් ඉතිරියි. ගැළපෙන ස්වේච්ඡා සේවකයෙකු නැති නිසා {point} හට එය රැගෙන යා හැකිදැයි ඇසුවෙමු. | {dish} க்கு 45 நிமிடங்களுக்கும் குறைவு. பொருத்தமான தன்னார்வலர் இல்லாததால் {point} எடுத்துச் செல்ல முடியுமா எனக் கேட்டோம். |
| `rescue.notify.widened.title` | Widening the search | සෙවීම පුළුල් කරමින් | தேடலை விரிவாக்குகிறோம் |
| `rescue.phone.reply.bath` | Thank you. {point} expects you ({plates} plates). Food is free for everyone, {from}-{until}. No questions asked. | ස්තුතියි. {point} ඔබව බලාපොරොත්තු වේ (පිඟාන {plates}). {from}-{until} සැමට නොමිලේ. කිසිදු ප්‍රශ්නයක් නැත. | நன்றி. {point} உங்களை எதிர்பார்க்கிறது ({plates} தட்டுகள்). {from}-{until} அனைவருக்கும் இலவசம். கேள்விகள் இல்லை. |
| `rescue.phone.reply.bathInvalid` | Please send BATH and a number from 1 to {max}, for example BATH 2. | කරුණාකර BATH සහ 1 සිට {max} දක්වා අංකයක් යවන්න, උදා: BATH 2. | BATH மற்றும் 1 முதல் {max} வரை ஒரு எண்ணை அனுப்பவும், எ.கா. BATH 2. |
| `rescue.phone.reply.help` | Daily Dansal: BATH <number> = plates tonight. SI = Sinhala. TA = Tamil. EN = English. STOP = no more SMS. START = join again. | Daily Dansal: BATH <අංකය> = අද රෑ පිඟාන. SI = සිංහල. TA = දෙමළ. EN = English. STOP = SMS නවත්වන්න. START = නැවත එක්වන්න. | Daily Dansal: BATH <எண்> = இன்றிரவு தட்டுகள். SI = சிங்களம். TA = தமிழ். EN = English. STOP = SMS நிறுத்து. START = மீண்டும் சேர். |
| `rescue.phone.reply.language` | You will now get messages in English. Reply SI for Sinhala or TA for Tamil. | ඔබට දැන් සිංහලෙන් පණිවිඩ ලැබේ. ඉංග්‍රීසි සඳහා EN, දෙමළ සඳහා TA. | இனி தமிழில் செய்திகள் வரும். ஆங்கிலத்துக்கு EN, சிங்களத்துக்கு SI. |
| `rescue.phone.reply.start` | Welcome back. You will get SMS from {point} when free food is ready. Reply HELP for keywords. | නැවත සාදරයෙන් පිළිගනිමු. නොමිලේ ආහාර ඇති විට {point} වෙතින් SMS ලැබේ. HELP = උදව්. | மீண்டும் வருக. இலவச உணவு இருக்கும்போது {point} இலிருந்து SMS வரும். HELP = உதவி. |
| `rescue.phone.reply.stop` | You will not get more SMS from {point}. Reply START to join again. Food stays free for everyone. | {point} වෙතින් තවදුරටත් SMS නොලැබේ. නැවත එක්වීමට START යවන්න. ආහාර සැමට නොමිලේ. | {point} இலிருந்து இனி SMS வராது. மீண்டும் சேர START அனுப்பவும். உணவு அனைவருக்கும் இலவசம். |
| `rescue.phone.reply.unknown` | Sorry, we did not understand. Reply HELP for the keywords. | සමාවන්න, තේරුණේ නැත. මූල පද සඳහා HELP යවන්න. | மன்னிக்கவும், புரியவில்லை. முக்கியச் சொற்களுக்கு HELP அனுப்பவும். |
| `rescue.phone.reply.unsubscribed` | You are not subscribed. Reply START to get SMS again. | ඔබ දායක වී නැත. නැවත SMS ලබා ගැනීමට START යවන්න. | நீங்கள் சந்தாதாரர் இல்லை. மீண்டும் SMS பெற START அனுப்பவும். |
| `rescue.phone.reply.welcome` | Daily Dansal: you will get SMS from {point} when free food is ready. All welcome. Reply HELP for keywords, STOP to end. | Daily Dansal: නොමිලේ ආහාර සූදානම් වූ විට {point} වෙතින් SMS ලැබේ. සැමට සාදරයෙන් පිළිගනිමු. HELP = උදව්, STOP = නවත්වන්න. | Daily Dansal: இலவச உணவு தயாரானதும் {point} இலிருந்து SMS வரும். அனைவரும் வரவேற்கப்படுகிறார்கள். HELP = உதவி, STOP = நிறுத்து. |
| `rescue.reject.not_as_listed` | Not as listed | ලැයිස්තුවට අනුව නොවේ | பட்டியலின்படி இல்லை |
| `rescue.reject.other` | Other safety concern | වෙනත් ආරක්ෂක ගැටලුවක් | வேறு பாதுகாப்புக் கவலை |
| `rescue.reject.packaging` | Packaging damaged or open | ඇසුරුම හානි වී හෝ විවෘතයි | பொதி சேதமடைந்தது அல்லது திறந்துள்ளது |
| `rescue.reject.temperature` | Not hot or cold enough | ප්‍රමාණවත් ලෙස උණු හෝ සීතල නැත | போதுமான சூடு அல்லது குளிர் இல்லை |
| `rescue.reject.time` | Arrived too late | ප්‍රමාද වී පැමිණියා | தாமதமாக வந்தது |
| `rescue.sms.broadcast` | Daily Dansal: free food {from}-{until} at {point}, {address}. {food}. All welcome. Reply BATH <number> (plates), SI or TA. | Daily Dansal: {from}-{until} {point}, {address} හි නොමිලේ ආහාර. {food}. සැමට සාදරයෙන් පිළිගනිමු. BATH <සංඛ්‍යාව>, SI හෝ TA ලෙස පිළිතුරු දෙන්න. | Daily Dansal: {from}-{until} {point}, {address} இல் இலவச உணவு. {food}. அனைவரும் வரவேற்கப்படுகிறார்கள். BATH <எண்>, SI அல்லது TA என பதிலளிக்கவும். |
| `rescue.sms.mealsReady` | Daily Dansal: {meals} meals ready now at {point}. Open to all until {until}. | Daily Dansal: {point} හි දැන් ආහාර වේල් {meals}ක් සූදානම්. {until} දක්වා සැමට විවෘතයි. | Daily Dansal: {point} இல் இப்போது {meals} உணவுகள் தயார். {until} வரை அனைவருக்கும் திறந்திருக்கும். |
| `rescue.sms.openTonight` | Daily Dansal: {point} is open tonight until {until}. Free food for anyone. | Daily Dansal: {point} අද රාත්‍රී {until} දක්වා විවෘතයි. ඕනෑම අයෙකුට නොමිලේ ආහාර. | Daily Dansal: {point} இன்றிரவு {until} வரை திறந்திருக்கும். எவருக்கும் இலவச உணவு. |

## ribbon

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `ribbon.label` | Prototype · synthetic data · AI simulated | මූලාකෘතිය · කෘත්‍රිම දත්ත · AI අනුකරණය | முன்மாதிரி · செயற்கை தரவு · AI உருவகப்படுத்தப்பட்டது |

## roles

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `roles.donor` | Donor | දායකයා | நன்கொடையாளர் |
| `roles.host` | Dansal Point host | දන්සල් ස්ථාන සත්කාරක | தன்சல் மைய நடத்துநர் |
| `roles.personas.hostOrg` | Dansal Point, Moratuwa | දන්සල් ස්ථානය, Moratuwa | தன்சல் மையம், Moratuwa |
| `roles.personas.recipient` | SMS only · no account | SMS පමණි · ගිණුමක් නැත | SMS மட்டும் · கணக்கு இல்லை |
| `roles.recipient` | Recipient | ලබන්නා | பெறுநர் |
| `roles.volunteer` | Volunteer | ස්වේච්ඡා සේවකයා | தன்னார்வலர் |

## safetyClock

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `safetyClock.announce.expired` | Safety Clock expired. This food can no longer be handed over. | ආරක්ෂිත ඔරලෝසුව ඉකුත් විය. මෙම ආහාර තවදුරටත් භාර දිය නොහැක. | பாதுகாப்புக் கடிகாரம் காலாவதியானது. இந்த உணவை இனி ஒப்படைக்க முடியாது. |
| `safetyClock.announce.left` | {minutes} minutes left. Safe until {time}. | විනාඩි {minutes}ක් ඉතිරියි. {time} දක්වා ආරක්ෂිතයි. | {minutes} நிமிடம் மீதம். {time} வரை பாதுகாப்பானது. |
| `safetyClock.expiredAgo` | Expired {minutes} min ago | මිනිත්තු {minutes} කට පෙර කල් ඉකුත් විය | {minutes} நிமிடங்களுக்கு முன் காலாவதியானது |
| `safetyClock.locked` | Locked: it can't be matched. | අගුළු දමා ඇත: ගැළපිය නොහැක. | பூட்டப்பட்டது: பொருத்த முடியாது. |
| `safetyClock.min` | min | මිනි. | நிமி. |
| `safetyClock.minutesLeft` | {minutes} min left | මිනිත්තු {minutes} ක් ඉතිරියි | {minutes} நிமிடங்கள் மீதம் |
| `safetyClock.safeUntil` | Safe until {time} | {time} දක්වා ආරක්ෂිතයි | {time} வரை பாதுகாப்பானது |
| `safetyClock.status.expired` | Expired | කල් ඉකුත් | காலாவதி |
| `safetyClock.status.hurry` | Hurry | ඉක්මන් කරන්න | விரைவு |
| `safetyClock.status.safe` | Safe | ආරක්ෂිතයි | பாதுகாப்பானது |
| `safetyClock.title` | Safety Clock | ආරක්ෂක ඔරලෝසුව | பாதுகாப்பு கடிகாரம் |

## settings

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `settings.darkMode` | Dark mode | අඳුරු ප්‍රකාරය | இருண்ட பயன்முறை |
| `settings.darkModeHint` | Light text on a dark background. | අඳුරු පසුබිමක ලා පැහැති අකුරු. | இருண்ட பின்னணியில் வெளிர் எழுத்து. |
| `settings.demo.cancel` | Cancel | අවලංගු කරන්න | ரத்துசெய் |
| `settings.demo.confirm` | Yes, reset | ඔව්, යළි සකසන්න | ஆம், மீட்டமை |
| `settings.demo.confirmBody` | This clears everything done on this device and reloads the sample evening. Your language and display settings stay. | මෙම උපාංගයේ කළ සියල්ල මකා නියැදි සන්ධ්‍යාව නැවත පූරණය කරයි. ඔබේ භාෂා සහ දර්ශන සැකසුම් එලෙසම පවතී. | இந்தச் சாதனத்தில் செய்த அனைத்தையும் அழித்து மாதிரி மாலையை மீண்டும் ஏற்றும். உங்கள் மொழி மற்றும் காட்சி அமைப்புகள் மாறாது. |
| `settings.demo.confirmTitle` | Reset the demo? | ආදර්ශනය යළි සකසන්නද? | டெமோவை மீட்டமைக்கவா? |
| `settings.demo.done` | Demo reset to Friday 8:00 pm | ආදර්ශනය සිකුරාදා රාත්‍රී 8:00 ට යළි සකසන ලදී | டெமோ வெள்ளி இரவு 8:00 க்கு மீட்டமைக்கப்பட்டது |
| `settings.demo.hint` | Puts every listing, rescue, notification and the demo clock back to Friday 8:00 pm. | සියලු ලැයිස්තු, බේරාගැනීම්, දැනුම්දීම් සහ ආදර්ශන ඔරලෝසුව සිකුරාදා රාත්‍රී 8:00 ට නැවත සකසයි. | அனைத்து பட்டியல்கள், மீட்புகள், அறிவிப்புகள் மற்றும் டெமோ கடிகாரத்தை வெள்ளி இரவு 8:00 க்கு மீட்டமைக்கிறது. |
| `settings.demo.reset` | Reset demo | ආදර්ශනය යළි සකසන්න | டெமோவை மீட்டமை |
| `settings.demo.title` | Demo data | ආදර්ශන දත්ත | டெமோ தரவு |
| `settings.description` | Language, text, contrast, data and motion. Saved on this device. | භාෂාව, අකුරු, වෙනස, දත්ත සහ චලනය. මෙම උපාංගයේ සුරැකේ. | மொழி, எழுத்து, மாறுபாடு, தரவு மற்றும் இயக்கம். இந்தச் சாதனத்தில் சேமிக்கப்படும். |
| `settings.highContrast` | High contrast | ඉහළ වෙනස | உயர் மாறுபாடு |
| `settings.highContrastHint` | Darker text and stronger borders. | තද අකුරු සහ ශක්තිමත් මායිම්. | அடர் எழுத்து மற்றும் வலுவான எல்லைகள். |
| `settings.language` | Language | භාෂාව | மொழி |
| `settings.largeText` | Large text | විශාල අකුරු | பெரிய எழுத்து |
| `settings.largeTextHint` | Makes all text bigger (18px base). | සියලු අකුරු විශාල කරයි (18px පදනම). | எல்லா எழுத்துகளையும் பெரிதாக்கும் (18px அடிப்படை). |
| `settings.lowData` | Low-data mode | අඩු දත්ත ප්‍රකාරය | குறைந்த தரவு முறை |
| `settings.lowDataHint` | Hides images, charts and animations. Good for slow or costly connections. | රූප, ප්‍රස්ථාර සහ සජීවිකරණ සඟවයි. මන්දගාමී හෝ මිල අධික සම්බන්ධතා සඳහා හොඳයි. | படங்கள், வரைபடங்கள் மற்றும் அசைவூட்டங்களை மறைக்கும். மெதுவான அல்லது செலவான இணைப்புகளுக்கு ஏற்றது. |
| `settings.reducedMotion` | Reduce motion | චලනය අඩු කරන්න | இயக்கத்தைக் குறை |
| `settings.reducedMotionHint` | Turns off animations. Starts from your device setting. | සජීවිකරණ නවත්වයි. ඔබේ උපාංග සැකසුමෙන් ආරම්භ වේ. | அசைவூட்டங்களை நிறுத்தும். உங்கள் சாதன அமைப்பிலிருந்து தொடங்கும். |
| `settings.reducedMotionLowData` | Always on while low-data mode is on. | අඩු දත්ත ප්‍රකාරය ක්‍රියාත්මක විට සැමවිටම ක්‍රියාත්මකයි. | குறைந்த தரவு முறை இயங்கும்போது எப்போதும் இயக்கத்தில். |
| `settings.scenario.hints.happy_path` | Friday 20:00. Follow one donation from listing to impact. | සිකුරාදා 20:00. එක් පරිත්‍යාගයක් ලැයිස්තුවේ සිට බලපෑම දක්වා අනුගමනය කරන්න. | வெள்ளி 20:00. ஒரு நன்கொடையை பட்டியலிலிருந்து தாக்கம் வரை பின்தொடருங்கள். |
| `settings.scenario.hints.no_volunteer` | 90 buns nobody can carry. Move the clock past 20:08 to see the escalation. | කිසිවෙකුට ගෙනයා නොහැකි බනිස් 90. ඉහළ නැංවීම බැලීමට ඔරලෝසුව 20:08 පසු කරන්න. | யாராலும் எடுத்துச் செல்ல முடியாத 90 பன்கள். விரிவாக்கத்தைக் காண கடிகாரத்தை 20:08 க்குப் பின் நகர்த்துங்கள். |
| `settings.scenario.hints.offline_volunteer` | Hashini's phone is offline. Accept the kottu offer, then switch "Simulate offline" off. | Hashini ගේ දුරකථනය නොබැඳිව ඇත. කොත්තු ඉල්ලීම පිළිගෙන "නොබැඳි බව අනුකරණය" අක්‍රිය කරන්න. | Hashini இன் தொலைபேசி இணைப்பில் இல்லை. கொத்து வாய்ப்பை ஏற்று, பின் "இணைப்பின்மையை உருவகப்படுத்து" அணைக்கவும். |
| `settings.scenario.hints.rejected_at_hub` | St. Anne's couldn't accept Sunrise's buns. See the notes for the donor and Hashini, and the Assurance Record. | St. Anne's හට Sunrise හි බනිස් පිළිගත නොහැකි විය. පරිත්‍යාගශීලියාට සහ Hashini ට ලැබුණු සටහන් සහ සහතික වාර්තාව බලන්න. | St. Anne's ஆல் Sunrise இன் பன்களை ஏற்க முடியவில்லை. நன்கொடையாளர் மற்றும் Hashini க்கான குறிப்புகளையும் உறுதிப் பதிவையும் பாருங்கள். |
| `settings.scenario.hints.unsafe_listing` | Sunrise has a blocked raw-fish listing and buns waiting for checks. Open Donor → Home. | Sunrise හි අවහිර කළ අමු මාළු ලැයිස්තුවක් සහ පරීක්ෂා බලාපොරොත්තු වන බනිස් ඇත. පරිත්‍යාගශීලී → මුල් පිටුව විවෘත කරන්න. | Sunrise இல் தடுக்கப்பட்ட பச்சை மீன் பட்டியலும் சரிபார்ப்புக்குக் காத்திருக்கும் பன்களும் உள்ளன. நன்கொடையாளர் → முகப்பு திறக்கவும். |
| `settings.scenario.label` | Test scenario | පරීක්ෂණ අවස්ථාව | சோதனைச் சூழல் |
| `settings.scenario.load` | Load scenario | අවස්ථාව පූරණය කරන්න | சூழலை ஏற்று |
| `settings.scenario.loaded` | Loaded: {name} | පූරණය විය: {name} | ஏற்றப்பட்டது: {name} |
| `settings.scenario.names.happy_path` | 1 · Happy path | 1 · සාමාන්‍ය ගමන | 1 · இயல்பான பாதை |
| `settings.scenario.names.no_volunteer` | 2b · No volunteer accepts | 2b · ස්වේච්ඡා සේවකයෙකු නැත | 2b · தன்னார்வலர் இல்லை |
| `settings.scenario.names.offline_volunteer` | 2c · Volunteer offline | 2c · ස්වේච්ඡා සේවකයා නොබැඳිව | 2c · தன்னார்வலர் இணைப்பில் இல்லை |
| `settings.scenario.names.rejected_at_hub` | 2d · Rejected at the Point | 2d · ස්ථානයේදී ප්‍රතික්ෂේප විය | 2d · மையத்தில் நிராகரிக்கப்பட்டது |
| `settings.scenario.names.unsafe_listing` | 2a · Unsafe listing | 2a · අනාරක්ෂිත ලැයිස්තුව | 2a · பாதுகாப்பற்ற பட்டியல் |
| `settings.title` | Settings | සැකසුම් | அமைப்புகள் |
| `settings.toastLanguage` | Language: {language} | භාෂාව: {language} | மொழி: {language} |
| `settings.toastOff` | {setting}: off | {setting}: අක්‍රියයි | {setting}: நிறுத்தத்தில் |
| `settings.toastOn` | {setting}: on | {setting}: ක්‍රියාත්මකයි | {setting}: இயக்கத்தில் |

## simulated

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `simulated.label` | AI · simulated | AI · අනුකරණය | AI · உருவகப்படுத்தப்பட்டது |
| `simulated.tooltip` | Not real AI. A fixed set of rules gives the same answer for the same input every time, so you can always see why. | සැබෑ AI නොවේ. එකම තොරතුරු සඳහා සෑම විටම එකම පිළිතුර දෙන ස්ථාවර නීති මාලාවකි. | இது உண்மையான AI அல்ல. ஒரே உள்ளீட்டிற்கு எப்போதும் ஒரே பதிலைத் தரும் நிலையான விதிகள். |

## sms

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `sms.backHome` | Back to home | මුල් පිටුවට | முகப்புக்குத் திரும்பு |
| `sms.banner` | This page shows the SMS messages a basic phone receives. No app, no data plan, no account needed. | මෙම පිටුව සාමාන්‍ය දුරකථනයකට ලැබෙන SMS පණිවිඩ පෙන්වයි. යෙදුමක්, දත්ත සැලසුමක් හෝ ගිණුමක් අවශ්‍ය නැත. | இந்தப் பக்கம் ஒரு சாதாரண தொலைபேசிக்கு வரும் SMS செய்திகளைக் காட்டுகிறது. செயலி, டேட்டா திட்டம், கணக்கு எதுவும் தேவையில்லை. |
| `sms.count` | {length}/{limit} characters | අකුරු {length}/{limit} | {length}/{limit} எழுத்துகள் |
| `sms.description` | The SMS thread of one shared basic phone subscribed to St. Anne's Hall. No names or numbers are shown. | St. Anne's Hall වෙත දායක වූ එක් පොදු සාමාන්‍ය දුරකථනයක SMS. නම් හෝ අංක පෙන්වන්නේ නැත. | St. Anne's Hall இல் சந்தா செய்த ஒரு பகிரப்பட்ட சாதாரண தொலைபேசியின் SMS. பெயர்களோ எண்களோ காட்டப்படாது. |
| `sms.help.bathKeyword` | BATH <number> | BATH <අංකය> | BATH <எண்> |
| `sms.help.intro` | Reply with one keyword. Capital or small letters both work. | එක් මූල පදයකින් පිළිතුරු දෙන්න. කැපිටල් හෝ සිම්පල් අකුරු දෙකම හරි. | ஒரு முக்கியச் சொல்லுடன் பதிலளிக்கவும். பெரிய அல்லது சிறிய எழுத்து இரண்டும் சரி. |
| `sms.help.keywords.BATH` | Tell the Point how many plates to keep tonight (1 to {max}). Your latest reply counts. | අද රෑට පිඟාන කීයක් තබාගත යුතුදැයි ස්ථානයට කියන්න (1 සිට {max}). අවසන් පිළිතුර ගණන් ගැනේ. | இன்றிரவு எத்தனை தட்டுகள் வைக்க வேண்டும் என மையத்திடம் சொல்லுங்கள் (1 முதல் {max}). கடைசி பதில் கணக்கில் கொள்ளப்படும். |
| `sms.help.keywords.EN` | Get later messages in English. | ඉදිරි පණිවිඩ ඉංග්‍රීසියෙන්. | இனி வரும் செய்திகள் ஆங்கிலத்தில். |
| `sms.help.keywords.HELP` | Get the list of keywords by SMS. | මූල පද ලැයිස්තුව SMS මගින් ලබාගන්න. | முக்கியச் சொற்களின் பட்டியலை SMS மூலம் பெறு. |
| `sms.help.keywords.SI` | Get later messages in Sinhala. | ඉදිරි පණිවිඩ සිංහලෙන්. | இனி வரும் செய்திகள் சிங்களத்தில். |
| `sms.help.keywords.START` | Subscribe again after STOP. | STOP කළ පසු නැවත දායක වන්න. | STOP செய்த பின் மீண்டும் சந்தா செய். |
| `sms.help.keywords.STOP` | Stop all messages from this Point. | මෙම ස්ථානයෙන් සියලු පණිවිඩ නවත්වන්න. | இந்த மையத்திலிருந்து எல்லாச் செய்திகளையும் நிறுத்து. |
| `sms.help.keywords.TA` | Get later messages in Tamil. | ඉදිරි පණිවිඩ දෙමළෙන්. | இனி வரும் செய்திகள் தமிழில். |
| `sms.help.notes.demand` | BATH replies only add to the Point's anonymous count of people expected. The Point never sees who replied. | BATH පිළිතුරු ස්ථානයේ නිර්නාමික ගණනට පමණක් එකතු වේ. පිළිතුරු දුන්නේ කවුදැයි ස්ථානය කිසිදා නොදකී. | BATH பதில்கள் மையத்தின் அடையாளமற்ற எதிர்பார்ப்பு எண்ணிக்கையில் மட்டுமே சேரும். யார் பதிலளித்தார் என்பதை மையம் ஒருபோதும் பார்க்காது. |
| `sms.help.notes.language` | SI, TA and EN change the phone's language, not this page's. Use the language menu at the top for the page. | SI, TA සහ EN දුරකථනයේ භාෂාව වෙනස් කරයි, මෙම පිටුවේ නොවේ. පිටුව සඳහා ඉහළ භාෂා මෙනුව භාවිත කරන්න. | SI, TA, EN ஆகியவை தொலைபேசியின் மொழியை மாற்றும், இந்தப் பக்கத்தின் மொழியை அல்ல. பக்கத்துக்கு மேலே உள்ள மொழி மெனுவைப் பயன்படுத்தவும். |
| `sms.help.notes.privacy` | No name, ID or photo is ever asked for. Food is free for everyone. | නමක්, හැඳුනුම්පතක් හෝ ඡායාරූපයක් කිසිදා ඉල්ලන්නේ නැත. ආහාර සැමට නොමිලේ. | பெயர், அடையாள அட்டை அல்லது புகைப்படம் ஒருபோதும் கேட்கப்படாது. உணவு அனைவருக்கும் இலவசம். |
| `sms.help.title` | How it works | එය ක්‍රියා කරන ආකාරය | இது எப்படி வேலை செய்கிறது |
| `sms.parts` | {count} SMS | SMS {count} | {count} SMS |
| `sms.reply.fewer` | One plate fewer | පිඟානක් අඩුවෙන් | ஒரு தட்டு குறைவு |
| `sms.reply.label` | Type a reply | පිළිතුරක් ටයිප් කරන්න | பதிலைத் தட்டச்சு செய்யவும் |
| `sms.reply.more` | One plate more | පිඟානක් වැඩියෙන් | ஒரு தட்டு அதிகம் |
| `sms.reply.placeholder` | e.g. BATH 2 | උදා: BATH 2 | எ.கா. BATH 2 |
| `sms.reply.plates` | Plates for tonight | අද රෑට පිඟාන | இன்றிரவுக்கான தட்டுகள் |
| `sms.reply.quick` | Quick replies | ඉක්මන් පිළිතුරු | விரைவு பதில்கள் |
| `sms.reply.send` | Send | යවන්න | அனுப்பு |
| `sms.subscribeAgain` | Subscribe again | නැවත දායක වන්න | மீண்டும் சந்தா செய் |
| `sms.thread.label` | Messages | පණිවිඩ | செய்திகள் |
| `sms.thread.loading` | Loading messages… | පණිවිඩ පූරණය වෙමින්… | செய்திகள் ஏற்றப்படுகின்றன… |
| `sms.thread.phoneLanguage` | Phone language: {language} | දුරකථන භාෂාව: {language} | தொலைபேசி மொழி: {language} |
| `sms.thread.received` | Received | ලැබුණි | பெறப்பட்டது |
| `sms.thread.sent` | This phone replied | මෙම දුරකථනය පිළිතුරු දුන්නා | இந்தத் தொலைபேசி பதிலளித்தது |
| `sms.thread.title` | Daily Dansal · {point} | Daily Dansal · {point} | Daily Dansal · {point} |
| `sms.title` | What Kamala's basic phone receives | කමලාගේ සාමාන්‍ය දුරකථනයට ලැබෙන දේ | கமலாவின் சாதாரண தொலைபேசிக்கு வருவது |
| `sms.toast.bath` | Sent. The Point's anonymous count now includes {plates} plates. | යැව්වා. ස්ථානයේ නිර්නාමික ගණනට දැන් පිඟාන {plates}ක් ඇතුළත්. | அனுப்பப்பட்டது. மையத்தின் அடையாளமற்ற எண்ணிக்கையில் இப்போது {plates} தட்டுகள் உள்ளன. |
| `sms.toast.failed` | The reply couldn't be sent. Type something first. | පිළිතුර යැවිය නොහැකි විය. පළමුව යමක් ටයිප් කරන්න. | பதிலை அனுப்ப முடியவில்லை. முதலில் ஏதாவது தட்டச்சு செய்யவும். |
| `sms.toast.language` | The phone now gets messages in {language}. | දුරකථනයට දැන් {language} භාෂාවෙන් පණිවිඩ ලැබේ. | தொலைபேசிக்கு இனி {language} மொழியில் செய்திகள் வரும். |
| `sms.toast.started` | Subscribed to {point} again. | {point} වෙත නැවත දායක වුණා. | {point} இல் மீண்டும் சந்தா செய்யப்பட்டது. |
| `sms.toast.stopped` | Unsubscribed from {point}. | {point} වෙතින් දායකත්වය ඉවත් කළා. | {point} இலிருந்து சந்தா நீக்கப்பட்டது. |
| `sms.today` | Today | අද | இன்று |
| `sms.unsubscribed` | This phone has stopped SMS from {point}. | මෙම දුරකථනය {point} වෙතින් SMS නවත්වා ඇත. | இந்தத் தொலைபேசி {point} இலிருந்து SMS ஐ நிறுத்தியுள்ளது. |

## stat

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `stat.estimate` | Estimate | ඇස්තමේන්තුව | மதிப்பீடு |

## status

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `status.cancelled` | Cancelled | අවලංගු කළා | ரத்துசெய்யப்பட்டது |
| `status.confirmed` | Confirmed safe | ආරක්ෂිත බව තහවුරුයි | பாதுகாப்பானது என உறுதி |
| `status.delivered` | Delivered | භාර දුන්නා | வழங்கப்பட்டது |
| `status.draft` | Draft | කෙටුම්පත | வரைவு |
| `status.escalated` | Escalated | ඉහළට යොමු කළා | மேலே அனுப்பப்பட்டது |
| `status.expired` | Expired | කල් ඉකුත් විය | காலாவதியானது |
| `status.flagged` | Flagged | සලකුණු කළා | குறிக்கப்பட்டது |
| `status.listed` | Listed | ලැයිස්තුගතයි | பட்டியலிடப்பட்டது |
| `status.matched` | Matched | ගැළපුණා | பொருத்தப்பட்டது |
| `status.no_volunteer` | No volunteer yet | තවම ස්වේච්ඡා සේවකයෙක් නැත | இன்னும் தன்னார்வலர் இல்லை |
| `status.picked_up` | Picked up | රැගෙන ගියා | எடுக்கப்பட்டது |
| `status.rejected` | Rejected | ප්‍රතික්ෂේප විය | நிராகரிக்கப்பட்டது |
| `status.rejected_at_hub` | Not accepted | පිළිගත්තේ නැත | ஏற்கப்படவில்லை |

## theme

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `theme.toDark` | Switch to dark theme | අඳුරු තේමාවට මාරු වන්න | இருண்ட தீமிற்கு மாறு |
| `theme.toLight` | Switch to light theme | ආලෝකමත් තේමාවට මාරු වන්න | வெளிர் தீமிற்கு மாறு |

## usability

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `usability.active` | Session {code} is in progress. The task card is at the bottom of the screen. | {code} සැසිය ක්‍රියාත්මකයි. කාර්ය කාඩ්පත තිරයේ පහළින් ඇත. | {code} அமர்வு நடைபெறுகிறது. பணி அட்டை திரையின் கீழே உள்ளது. |
| `usability.demo.hint` | Steps through one donation across all four sides, for the video. Resets the demo data. | වීඩියෝව සඳහා, පැති හතරම හරහා එක් පරිත්‍යාගයක් පියවරෙන් පියවර පෙන්වයි. ආදර්ශන දත්ත යළි සකසයි. | வீடியோவுக்காக, நான்கு பக்கங்களிலும் ஒரு நன்கொடையைப் படிப்படியாகக் காட்டும். டெமோ தரவை மீட்டமைக்கும். |
| `usability.demo.play` | Play guided demo | මඟපෙන්වන ආදර්ශනය වාදනය කරන්න | வழிகாட்டும் விளக்கத்தை இயக்கு |
| `usability.demo.title` | Guided demo | මඟපෙන්වන ආදර්ශනය | வழிகாட்டும் விளக்கம் |
| `usability.description` | Run a moderated session or play the guided demo. Results stay on this device. | මෙහෙයවන ලද සැසියක් ධාවනය කරන්න හෝ මඟපෙන්වන ආදර්ශනය වාදනය කරන්න. ප්‍රතිඵල මෙම උපාංගයේ පමණක් රැඳේ. | நெறிப்படுத்தப்பட்ட அமர்வை நடத்துங்கள் அல்லது வழிகாட்டும் விளக்கத்தை இயக்குங்கள். முடிவுகள் இந்தச் சாதனத்தில் மட்டும் இருக்கும். |
| `usability.devices.laptop` | Laptop | ලැප්ටොප් | மடிக்கணினி |
| `usability.devices.phone` | Phone | දුරකථනය | தொலைபேசி |
| `usability.devices.tablet` | Tablet | ටැබ්ලටය | டேப்லெட் |
| `usability.end` | End session | සැසිය අවසන් කරන්න | அமர்வை முடிக்கவும் |
| `usability.feedback.backToTest` | Back to the test page | පරීක්ෂණ පිටුවට ආපසු | சோதனைப் பக்கத்துக்குத் திரும்பு |
| `usability.feedback.confusing` | What was confusing? | ව්‍යාකූල වූයේ කුමක්ද? | எது குழப்பமாக இருந்தது? |
| `usability.feedback.ease` | Overall, how easy was it? | සමස්තයක් ලෙස, එය කොතරම් පහසු වුණාද? | மொத்தத்தில், இது எவ்வளவு எளிதாக இருந்தது? |
| `usability.feedback.easeHigh` | very easy | ඉතා පහසු | மிக எளிது |
| `usability.feedback.easeLow` | very hard | ඉතා අපහසු | மிகக் கடினம் |
| `usability.feedback.errors.ease` | Choose a number from 1 to 5. | 1 සිට 5 දක්වා අංකයක් තෝරන්න. | 1 முதல் 5 வரை ஒரு எண்ணைத் தேர்ந்தெடுக்கவும். |
| `usability.feedback.errors.long` | Please keep it under 1000 characters. | කරුණාකර අකුරු 1000 ට අඩුවෙන් තබන්න. | 1000 எழுத்துகளுக்குள் வைக்கவும். |
| `usability.feedback.errors.sus` | Please answer all 10 questions, or untick the questionnaire. | කරුණාකර ප්‍රශ්න 10 ටම පිළිතුරු දෙන්න, නැතහොත් ප්‍රශ්නාවලියේ සලකුණ ඉවත් කරන්න. | அனைத்து 10 கேள்விகளுக்கும் பதிலளியுங்கள், அல்லது வினாத்தாளின் டிக்கை நீக்குங்கள். |
| `usability.feedback.errors.susItem` | Please answer this one. | කරුණාකර මෙයට පිළිතුරු දෙන්න. | இதற்குப் பதிலளியுங்கள். |
| `usability.feedback.hint` | There are no wrong answers: we're testing the app, not you. | වැරදි පිළිතුරු නැහැ: අපි පරීක්ෂා කරන්නේ යෙදුම මිස ඔබ නොවේ. | தவறான பதில்கள் இல்லை: நாங்கள் சோதிப்பது பயன்பாட்டை, உங்களை அல்ல. |
| `usability.feedback.liked` | What did you like? | ඔබ කැමති වූයේ කුමකටද? | உங்களுக்கு எது பிடித்தது? |
| `usability.feedback.noNames` | Please don't write names or phone numbers. | කරුණාකර නම් හෝ දුරකථන අංක ලියන්න එපා. | பெயர்கள் அல்லது தொலைபேசி எண்களை எழுத வேண்டாம். |
| `usability.feedback.notYet` | No session waiting for feedback | ප්‍රතිචාර බලාපොරොත්තු වන සැසියක් නැහැ | கருத்துக்காகக் காத்திருக்கும் அமர்வு இல்லை |
| `usability.feedback.notYetBody` | Start a session on the test page and finish its tasks first. | පරීක්ෂණ පිටුවේ සැසියක් අරඹා පළමුව එහි කාර්ය අවසන් කරන්න. | சோதனைப் பக்கத்தில் அமர்வைத் தொடங்கி முதலில் அதன் பணிகளை முடிக்கவும். |
| `usability.feedback.submit` | Send feedback | ප්‍රතිචාර යවන්න | கருத்தை அனுப்பு |
| `usability.feedback.thanks` | Thank you for your time | ඔබේ කාලයට ස්තූතියි | உங்கள் நேரத்துக்கு நன்றி |
| `usability.feedback.thanksBody` | Your answers are saved on this device with your code only. | ඔබේ පිළිතුරු ඔබේ කේතය සමඟ පමණක් මෙම උපාංගයේ සුරැකිණි. | உங்கள் பதில்கள் உங்கள் குறியீட்டுடன் மட்டும் இந்தச் சாதனத்தில் சேமிக்கப்பட்டன. |
| `usability.feedback.title` | Your feedback | ඔබේ ප්‍රතිචාර | உங்கள் கருத்து |
| `usability.panel.allDone` | All tasks done | සියලු කාර්ය අවසන් | அனைத்துப் பணிகளும் முடிந்தன |
| `usability.panel.allDoneBody` | Thank you! Last step: a few quick questions. | ස්තූතියි! අවසාන පියවර: ඉක්මන් ප්‍රශ්න කිහිපයක්. | நன்றி! கடைசிப் படி: சில விரைவான கேள்விகள். |
| `usability.panel.autoDone` | {task} done | {task} අවසන් | {task} முடிந்தது |
| `usability.panel.collapse` | Hide task | කාර්යය සඟවන්න | பணியை மறை |
| `usability.panel.done` | Done | අවසන් | முடிந்தது |
| `usability.panel.expand` | Show task | කාර්යය පෙන්වන්න | பணியைக் காட்டு |
| `usability.panel.label` | Usability test {code} | භාවිත පරීක්ෂාව {code} | பயன்பாட்டுச் சோதனை {code} |
| `usability.panel.notStarted` | ready | සූදානම් | தயார் |
| `usability.panel.progress` | Scenario {n} · task {i} of {total} | අවස්ථාව {n} · කාර්යය {total} න් {i} | சூழல் {n} · பணி {i} / {total} |
| `usability.panel.scenario` | Scenario {n} | අවස්ථාව {n} | சூழல் {n} |
| `usability.panel.skip` | Skip task | කාර්යය මඟහරින්න | பணியைத் தவிர் |
| `usability.panel.start` | Start task | කාර්යය අරඹන්න | பணியைத் தொடங்கு |
| `usability.panel.startScenario` | Start scenario {n} | අවස්ථාව {n} අරඹන්න | சூழல் {n} ஐத் தொடங்கு |
| `usability.panel.stuck` | I'm stuck | මට හිරවුණා | சிக்கிக்கொண்டேன் |
| `usability.panel.toFeedback` | Give feedback | ප්‍රතිචාර දෙන්න | கருத்து தெரிவிக்கவும் |
| `usability.results.clear` | Clear results | ප්‍රතිඵල මකන්න | முடிவுகளை அழி |
| `usability.results.clearBody` | This deletes every session on this device (total: {count}) for good. Export the CSV first if you need it. | මෙය මෙම උපාංගයෙන් සැසි {count} ක් ස්ථිරවම මකයි. අවශ්‍ය නම් පළමුව CSV අපනයනය කරන්න. | இது இந்தச் சாதனத்திலிருந்து {count} அமர்வுகளை நிரந்தரமாக அழிக்கும். தேவையெனில் முதலில் CSV ஏற்றுமதி செய்யுங்கள். |
| `usability.results.clearConfirm` | Delete for good | ස්ථිරවම මකන්න | நிரந்தரமாக அழி |
| `usability.results.clearTitle` | Clear all results? | සියලු ප්‍රතිඵල මකන්නද? | அனைத்து முடிவுகளையும் அழிக்கவா? |
| `usability.results.cleared` | Results cleared | ප්‍රතිඵල මැකිණි | முடிவுகள் அழிக்கப்பட்டன |
| `usability.results.cols.date` | Date | දිනය | தேதி |
| `usability.results.cols.device` | Device | උපාංගය | சாதனம் |
| `usability.results.cols.ease` | Ease | පහසුව | எளிமை |
| `usability.results.cols.errors` | Errors | දෝෂ | பிழைகள் |
| `usability.results.cols.participant` | Code | කේතය | குறியீடு |
| `usability.results.cols.role` | Role | භූමිකාව | பங்கு |
| `usability.results.cols.scenario` | Scenario 2 | අවස්ථාව 2 | சூழல் 2 |
| `usability.results.cols.status` | Status | තත්ත්වය | நிலை |
| `usability.results.cols.stuck` | Stuck | හිරවීම් | சிக்கல் |
| `usability.results.cols.tasks` | Tasks | කාර්ය | பணிகள் |
| `usability.results.cols.time` | Time (min) | කාලය (මිනි.) | நேரம் (நிமி) |
| `usability.results.empty` | No sessions yet | තවම සැසි නැහැ | இன்னும் அமர்வுகள் இல்லை |
| `usability.results.emptyBody` | Sessions appear here as soon as one starts. | සැසියක් ආරම්භ වූ විගස මෙහි පෙනේ. | அமர்வு தொடங்கியவுடன் இங்கே தோன்றும். |
| `usability.results.export` | Export CSV | CSV අපනයනය | CSV ஏற்றுமதி |
| `usability.results.exported` | Exported {count} sessions | සැසි {count} ක් අපනයනය කළා | {count} அமர்வுகள் ஏற்றுமதி செய்யப்பட்டன |
| `usability.results.hint` | Every session run on this device. The CSV has one row per task. | මෙම උපාංගයේ ධාවනය කළ සෑම සැසියක්ම. CSV හි කාර්යයකට එක් පේළියක් ඇත. | இந்தச் சாதனத்தில் நடந்த ஒவ்வொரு அமர்வும். CSV இல் ஒரு பணிக்கு ஒரு வரிசை. |
| `usability.results.label` | Real test data — collected with consent, no names. | සැබෑ පරීක්ෂණ දත්ත — කැමැත්ත සහිතව එකතු කළ, නම් නැත. | உண்மையான சோதனைத் தரவு — ஒப்புதலுடன் சேகரிக்கப்பட்டது, பெயர்கள் இல்லை. |
| `usability.results.link` | View results | ප්‍රතිඵල බලන්න | முடிவுகளைக் காண்க |
| `usability.results.outcome.auto` | ✓ | ✓ | ✓ |
| `usability.results.outcome.not_reached` | – not reached | – ළඟා නොවුණා | – அடையவில்லை |
| `usability.results.outcome.self` | ✓ (said done) | ✓ (අවසන් යැයි කීවා) | ✓ (முடிந்ததாகச் சொன்னார்) |
| `usability.results.outcome.skipped` | ✗ skipped | ✗ මඟහැරියා | ✗ தவிர்க்கப்பட்டது |
| `usability.results.phase.done` | Complete | සම්පූර්ණයි | முடிந்தது |
| `usability.results.phase.feedback` | Waiting for feedback | ප්‍රතිචාර බලාපොරොත්තුවෙන් | கருத்துக்காகக் காத்திருக்கிறது |
| `usability.results.phase.intro1` | Not started | ආරම්භ කර නැත | தொடங்கவில்லை |
| `usability.results.phase.intro2` | In progress | ක්‍රියාත්මකයි | நடைபெறுகிறது |
| `usability.results.phase.running` | In progress | ක්‍රියාත්මකයි | நடைபெறுகிறது |
| `usability.results.summary` | {done}/{total} tasks · {time} min · {errors} errors · {stuck} stuck | කාර්ය {done}/{total} · මිනිත්තු {time} · දෝෂ {errors} · හිරවීම් {stuck} | {done}/{total} பணிகள் · {time} நிமி · {errors} பிழைகள் · {stuck} சிக்கல் |
| `usability.results.title` | Test results | පරීක්ෂණ ප්‍රතිඵල | சோதனை முடிவுகள் |
| `usability.roles.donor` | Donor | පරිත්‍යාගශීලී | நன்கொடையாளர் |
| `usability.roles.host` | Dansal Point host | දන්සල් ස්ථාන සත්කාරක | தன்சல் மைய விருந்தோம்புநர் |
| `usability.roles.public` | General public | සාමාන්‍ය ජනතාව | பொதுமக்கள் |
| `usability.roles.volunteer` | Volunteer | ස්වේච්ඡා සේවක | தன்னார்வலர் |
| `usability.scenarios.no_volunteer.description` | Nobody can take Sunrise's 90 buns. Get them to a Dansal Point before the clock runs out. | Sunrise හි බනිස් 90 කිසිවෙකුට ගත නොහැකියි. කාලය අවසන් වීමට පෙර දන්සල් ස්ථානයකට යවන්න. | Sunrise இன் 90 பன்களை யாராலும் எடுக்க முடியாது. நேரம் முடியும் முன் தன்சல் மையத்துக்குக் கொண்டு செல்லுங்கள். |
| `usability.scenarios.no_volunteer.title` | No volunteer accepts | ස්වේච්ඡා සේවකයෙකු එකඟ නොවේ | தன்னார்வலர் யாரும் ஏற்கவில்லை |
| `usability.scenarios.normal.description` | List tonight's surplus, get it collected and see the impact. | අද රෑ ඉතිරි ආහාර ලැයිස්තු කර, එකතු කරවා, බලපෑම බලන්න. | இன்றிரவு மீதியைப் பட்டியலிட்டு, சேகரிக்க வைத்து, தாக்கத்தைப் பாருங்கள். |
| `usability.scenarios.normal.title` | Scenario 1 · Normal | අවස්ථාව 1 · සාමාන්‍ය | சூழல் 1 · இயல்பு |
| `usability.scenarios.offline_volunteer.description` | Hashini has no data. Take the kottu offer anyway and make sure it goes through. | Hashini ට දත්ත නැහැ. කෙසේ හෝ කොත්තු ඉල්ලීම පිළිගෙන එය යැවෙන බව තහවුරු කරන්න. | Hashini க்கு டேட்டா இல்லை. எப்படியும் கொத்து வாய்ப்பை ஏற்று, அது சென்றடைவதை உறுதிசெய்யுங்கள். |
| `usability.scenarios.offline_volunteer.title` | Volunteer offline | ස්වේච්ඡා සේවකයා නොබැඳිව | தன்னார்வலர் இணைப்பில் இல்லை |
| `usability.scenarios.unsafe_listing.description` | Two of Sunrise's listings were stopped by the safety rules. Find out why and sort them out. | Sunrise හි ලැයිස්තු දෙකක් ආරක්ෂණ නීති මඟින් නතර කළා. ඇයිදැයි සොයා ඒවා විසඳන්න. | Sunrise இன் இரண்டு பட்டியல்களை பாதுகாப்பு விதிகள் நிறுத்தின. ஏன் என்று கண்டறிந்து சரிசெய்யுங்கள். |
| `usability.scenarios.unsafe_listing.title` | Unsafe listing | අනාරක්ෂිත ලැයිස්තුව | பாதுகாப்பற்ற பட்டியல் |
| `usability.setup.code` | Participant code | සහභාගිවන්නාගේ කේතය | பங்கேற்பாளர் குறியீடு |
| `usability.setup.codeHint` | For example P01. Never a name. | උදා: P01. කිසිවිටෙක නමක් නොවේ. | எ.கா. P01. பெயர் ஒருபோதும் வேண்டாம். |
| `usability.setup.consent` | The participant agreed to take part. Only the code, role, device, timings and their answers are saved. | සහභාගිවන්නා සහභාගී වීමට එකඟ විය. කේතය, භූමිකාව, උපාංගය, කාල සහ ඔවුන්ගේ පිළිතුරු පමණක් සුරැකේ. | பங்கேற்பாளர் பங்கேற்க ஒப்புக்கொண்டார். குறியீடு, பங்கு, சாதனம், நேரங்கள் மற்றும் பதில்கள் மட்டுமே சேமிக்கப்படும். |
| `usability.setup.device` | Device | උපාංගය | சாதனம் |
| `usability.setup.errors.code` | Use a code like P01 (P and up to 3 digits). | P01 වැනි කේතයක් භාවිත කරන්න (P සහ ඉලක්කම් 3ක් දක්වා). | P01 போன்ற குறியீட்டைப் பயன்படுத்துங்கள் (P மற்றும் 3 இலக்கங்கள் வரை). |
| `usability.setup.errors.consent` | Confirm the participant agreed. | සහභාගිවන්නා එකඟ වූ බව තහවුරු කරන්න. | பங்கேற்பாளர் ஒப்புக்கொண்டதை உறுதிப்படுத்தவும். |
| `usability.setup.errors.device` | Choose the device. | උපාංගය තෝරන්න. | சாதனத்தைத் தேர்ந்தெடுக்கவும். |
| `usability.setup.errors.role` | Choose the tester's role. | පරීක්ෂකයාගේ භූමිකාව තෝරන්න. | சோதனையாளரின் பங்கைத் தேர்ந்தெடுக்கவும். |
| `usability.setup.errors.scenario` | Choose scenario 2. | අවස්ථාව 2 තෝරන්න. | சூழல் 2 ஐத் தேர்ந்தெடுக்கவும். |
| `usability.setup.hint` | Fill this in with the participant, then hand over the device. | සහභාගිවන්නා සමඟ මෙය පුරවා, පසුව උපාංගය භාර දෙන්න. | பங்கேற்பாளருடன் இதை நிரப்பி, பின் சாதனத்தைக் கொடுங்கள். |
| `usability.setup.role` | Tester's role | පරීක්ෂකයාගේ භූමිකාව | சோதனையாளரின் பங்கு |
| `usability.setup.scenario` | Scenario 2 (exception) | අවස්ථාව 2 (ව්‍යතිරේකය) | சூழல் 2 (விதிவிலக்கு) |
| `usability.setup.started` | Session {code} started | {code} සැසිය ආරම්භ විය | {code} அமர்வு தொடங்கியது |
| `usability.setup.startedHint` | Press "Start scenario 1" on the task card. | කාර්ය කාඩ්පතේ "අවස්ථාව 1 අරඹන්න" ඔබන්න. | பணி அட்டையில் "சூழல் 1 ஐத் தொடங்கு" அழுத்துங்கள். |
| `usability.setup.submit` | Start session | සැසිය අරඹන්න | அமர்வைத் தொடங்கவும் |
| `usability.setup.title` | New session | නව සැසියක් | புதிய அமர்வு |
| `usability.sus.agree` | strongly agree | දැඩි ලෙස එකඟයි | முழுமையாக உடன்படுகிறேன் |
| `usability.sus.disagree` | strongly disagree | දැඩි ලෙස එකඟ නොවේ | கடுமையாக உடன்படவில்லை |
| `usability.sus.items.q1` | I think that I would like to use this app frequently. | මම මෙම යෙදුම නිතර භාවිත කිරීමට කැමති යැයි සිතමි. | இந்தப் பயன்பாட்டை அடிக்கடி பயன்படுத்த விரும்புவேன் என்று நினைக்கிறேன். |
| `usability.sus.items.q10` | I needed to learn a lot of things before I could get going with this app. | මෙම යෙදුම සමඟ ඉදිරියට යාමට පෙර මට බොහෝ දේ ඉගෙන ගැනීමට සිදු විය. | இந்தப் பயன்பாட்டைத் தொடங்கும் முன் பல விஷயங்களைக் கற்க வேண்டியிருந்தது. |
| `usability.sus.items.q2` | I found the app unnecessarily complex. | මට යෙදුම අනවශ්‍ය ලෙස සංකීර්ණ බව පෙනුණි. | பயன்பாடு தேவையில்லாமல் சிக்கலானதாக இருந்தது. |
| `usability.sus.items.q3` | I thought the app was easy to use. | යෙදුම භාවිතයට පහසු යැයි මම සිතුවෙමි. | பயன்பாடு பயன்படுத்த எளிதானது என்று நினைத்தேன். |
| `usability.sus.items.q4` | I think that I would need the support of a technical person to be able to use this app. | මෙම යෙදුම භාවිතයට මට තාක්ෂණික පුද්ගලයෙකුගේ සහාය අවශ්‍ය වනු ඇතැයි සිතමි. | இந்தப் பயன்பாட்டைப் பயன்படுத்த ஒரு தொழில்நுட்ப நபரின் உதவி தேவைப்படும் என்று நினைக்கிறேன். |
| `usability.sus.items.q5` | I found the various functions in this app were well integrated. | මෙම යෙදුමේ විවිධ කාර්යයන් හොඳින් ඒකාබද්ධ වී ඇති බව මට පෙනුණි. | இந்தப் பயன்பாட்டின் பல்வேறு செயல்பாடுகள் நன்கு ஒருங்கிணைக்கப்பட்டிருந்தன. |
| `usability.sus.items.q6` | I thought there was too much inconsistency in this app. | මෙම යෙදුමේ නොගැළපීම් වැඩිපුර ඇතැයි මම සිතුවෙමි. | இந்தப் பயன்பாட்டில் அதிக முரண்பாடுகள் இருந்தன என்று நினைத்தேன். |
| `usability.sus.items.q7` | I would imagine that most people would learn to use this app very quickly. | බොහෝ දෙනා මෙම යෙදුම ඉතා ඉක්මනින් භාවිතයට ඉගෙන ගනු ඇතැයි මම සිතමි. | பெரும்பாலானோர் இந்தப் பயன்பாட்டை மிக விரைவாகக் கற்றுக்கொள்வார்கள் என்று நினைக்கிறேன். |
| `usability.sus.items.q8` | I found the app very cumbersome to use. | මට යෙදුම භාවිතය ඉතා අපහසු බව පෙනුණි. | பயன்பாட்டைப் பயன்படுத்துவது மிகவும் சிரமமாக இருந்தது. |
| `usability.sus.items.q9` | I felt very confident using the app. | යෙදුම භාවිතයේදී මට ඉතා විශ්වාසයක් දැනුණි. | பயன்பாட்டைப் பயன்படுத்தும்போது மிகுந்த நம்பிக்கையாக உணர்ந்தேன். |
| `usability.sus.toggle` | Add the System Usability Scale (10 questions) | පද්ධති භාවිත පහසුව පරිමාණය එක් කරන්න (ප්‍රශ්න 10) | அமைப்பு பயன்பாட்டு அளவுகோலைச் சேர்க்கவும் (10 கேள்விகள்) |
| `usability.sus.toggleHint` | Optional, about 2 minutes. | විකල්ප, මිනිත්තු 2 ක් පමණ. | விருப்பம், சுமார் 2 நிமிடங்கள். |
| `usability.tasks.no_volunteer.E1.hint` | Open the 90-bun listing from the donor home page. | පරිත්‍යාගශීලී මුල් පිටුවෙන් බනිස් 90 ලැයිස්තුව විවෘත කරන්න. | நன்கொடையாளர் முகப்பிலிருந்து 90 பன் பட்டியலைத் திறக்கவும். |
| `usability.tasks.no_volunteer.E1.title` | Find out what's happening with Sunrise's 90 buns. | Sunrise හි බනිස් 90 ට සිදුවන්නේ කුමක්දැයි සොයන්න. | Sunrise இன் 90 பன்களுக்கு என்ன நடக்கிறது என்பதைக் கண்டறியுங்கள். |
| `usability.tasks.no_volunteer.E2.hint` | The "Still looking…" card has the options. | "තවමත් සොයමින්…" කාඩ්පතේ විකල්ප ඇත. | "இன்னும் தேடுகிறோம்…" அட்டையில் விருப்பங்கள் உள்ளன. |
| `usability.tasks.no_volunteer.E2.title` | Ask for more help now, without waiting. | බලා නොසිට දැන්ම තවත් උදව් ඉල්ලන්න. | காத்திருக்காமல் இப்போதே கூடுதல் உதவி கேளுங்கள். |
| `usability.tasks.no_volunteer.E3.hint` | Look for "Can you collect?" on the host's Tonight page. | සත්කාරකයාගේ අද රෑ පිටුවේ "ඔබට එකතු කළ හැකිද?" සොයන්න. | விருந்தோம்புநரின் இன்றிரவு பக்கத்தில் "நீங்கள் சேகரிக்க முடியுமா?" தேடுங்கள். |
| `usability.tasks.no_volunteer.E3.title` | As St. Anne's Hall, agree to collect the buns yourselves. | St. Anne's Hall ලෙස, බනිස් ඔබම එකතු කිරීමට එකඟ වන්න. | St. Anne's Hall ஆக, பன்களை நீங்களே சேகரிக்க ஒப்புக்கொள்ளுங்கள். |
| `usability.tasks.normal.T1.hint` | Start from "List surplus food" on the donor home page. | පරිත්‍යාගශීලී මුල් පිටුවේ "ඉතිරි ආහාර ලැයිස්තු කරන්න" වෙතින් අරඹන්න. | நன்கொடையாளர் முகப்பில் "மீதி உணவைப் பட்டியலிடு" இலிருந்து தொடங்குங்கள். |
| `usability.tasks.normal.T1.title` | As Sunrise Bakery, list tonight's leftover buns. | Sunrise Bakery ලෙස, අද රෑ ඉතිරි බනිස් ලැයිස්තු කරන්න. | Sunrise Bakery ஆக, இன்றிரவு மீதமுள்ள பன்களைப் பட்டியலிடுங்கள். |
| `usability.tasks.normal.T2.hint` | Offers are on the volunteer's Missions page. | ඉල්ලීම් ස්වේච්ඡා සේවකයාගේ මෙහෙයුම් පිටුවේ ඇත. | வாய்ப்புகள் தன்னார்வலரின் பணிகள் பக்கத்தில் உள்ளன. |
| `usability.tasks.normal.T2.title` | As Hashini, accept the offer to collect those buns. | Hashini ලෙස, එම බනිස් එකතු කිරීමේ ඉල්ලීම පිළිගන්න. | Hashini ஆக, அந்தப் பன்களைச் சேகரிக்கும் வாய்ப்பை ஏற்றுக்கொள்ளுங்கள். |
| `usability.tasks.normal.T3.hint` | Open the mission under "Active". The demo code for each check-in is shown on the screen. | "සක්‍රිය" යටතේ මෙහෙයුම විවෘත කරන්න. එක් එක් පිවිසුම සඳහා ආදර්ශන කේතය තිරයේ පෙන්වයි. | "செயலில்" கீழ் பணியைத் திறக்கவும். ஒவ்வொரு வருகைக்கான டெமோ குறியீடு திரையில் காட்டப்படும். |
| `usability.tasks.normal.T3.title` | Pick the buns up at Sunrise and deliver them to St. Anne's Hall. | Sunrise වෙතින් බනිස් රැගෙන St. Anne's Hall වෙත භාර දෙන්න. | Sunrise இல் பன்களை எடுத்து St. Anne's Hall க்குக் கொண்டு சேருங்கள். |
| `usability.tasks.normal.T4.hint` | Look for the arrival check on the host's Tonight page. | සත්කාරකයාගේ අද රෑ පිටුවේ පැමිණීමේ පරීක්ෂාව සොයන්න. | விருந்தோம்புநரின் இன்றிரவு பக்கத்தில் வருகைச் சரிபார்ப்பைத் தேடுங்கள். |
| `usability.tasks.normal.T4.title` | As St. Anne's Hall, check the food on arrival and confirm it. | St. Anne's Hall ලෙස, පැමිණි ආහාර පරීක්ෂා කර තහවුරු කරන්න. | St. Anne's Hall ஆக, வந்த உணவைச் சரிபார்த்து உறுதிப்படுத்துங்கள். |
| `usability.tasks.normal.T5.hint` | Try the notification, or Impact in the donor menu. | දැනුම්දීම, හෝ පරිත්‍යාගශීලී මෙනුවේ බලපෑම උත්සාහ කරන්න. | அறிவிப்பை, அல்லது நன்கொடையாளர் மெனுவில் தாக்கம் என்பதை முயற்சிக்கவும். |
| `usability.tasks.normal.T5.title` | As Sunrise Bakery, find the impact card for this donation. | Sunrise Bakery ලෙස, මෙම පරිත්‍යාගයේ බලපෑම් කාඩ්පත සොයන්න. | Sunrise Bakery ஆக, இந்த நன்கொடையின் தாக்க அட்டையைக் கண்டறியுங்கள். |
| `usability.tasks.offline_volunteer.E1.hint` | The offer is on the Missions page. The app saves it on the phone. | ඉල්ලීම මෙහෙයුම් පිටුවේ ඇත. යෙදුම එය දුරකථනයේ සුරකියි. | வாய்ப்பு பணிகள் பக்கத்தில் உள்ளது. பயன்பாடு அதைத் தொலைபேசியில் சேமிக்கும். |
| `usability.tasks.offline_volunteer.E1.title` | As Hashini, with no data, accept the kottu offer. | දත්ත නොමැතිව Hashini ලෙස, කොත්තු ඉල්ලීම පිළිගන්න. | டேட்டா இல்லாமல் Hashini ஆக, கொத்து வாய்ப்பை ஏற்றுக்கொள்ளுங்கள். |
| `usability.tasks.offline_volunteer.E2.hint` | Settings (gear icon) → switch off "Simulate offline". | සැකසුම් (ගියර් අයිකනය) → "නොබැඳි බව අනුකරණය" අක්‍රිය කරන්න. | அமைப்புகள் (கியர் ஐகான்) → "இணைப்பின்மையை உருவகப்படுத்து" அணைக்கவும். |
| `usability.tasks.offline_volunteer.E2.title` | Get back online and check the acceptance went through. | නැවත සබැඳි වී පිළිගැනීම සාර්ථක වූ බව පරීක්ෂා කරන්න. | மீண்டும் இணைப்பில் வந்து ஏற்பு சென்றடைந்ததைச் சரிபார்க்கவும். |
| `usability.tasks.unsafe_listing.E1.hint` | Open the flagged raw fish listing from the donor home page. | පරිත්‍යාගශීලී මුල් පිටුවෙන් සලකුණු කළ අමු මාළු ලැයිස්තුව විවෘත කරන්න. | நன்கொடையாளர் முகப்பிலிருந்து குறிக்கப்பட்ட பச்சை மீன் பட்டியலைத் திறக்கவும். |
| `usability.tasks.unsafe_listing.E1.title` | Find out why the raw fish can't be shared, and where it could go instead. | අමු මාළු බෙදාගත නොහැක්කේ ඇයිදැයි සහ ඒ වෙනුවට කොහෙට යා හැකිදැයි සොයන්න. | பச்சை மீனை ஏன் பகிர முடியாது, அதற்குப் பதிலாக எங்கு அனுப்பலாம் என்பதைக் கண்டறியுங்கள். |
| `usability.tasks.unsafe_listing.E2.hint` | Open the flagged buns and confirm each item the safety check asks about. | සලකුණු කළ බනිස් විවෘත කර ආරක්ෂණ පරීක්ෂාව අසන එක් එක් කරුණ තහවුරු කරන්න. | குறிக்கப்பட்ட பன்களைத் திறந்து பாதுகாப்புச் சரிபார்ப்பு கேட்கும் ஒவ்வொன்றையும் உறுதிப்படுத்துங்கள். |
| `usability.tasks.unsafe_listing.E2.title` | Get the custard buns published. | කස්ටඩ් බනිස් ප්‍රකාශ කරන්න. | கஸ்டர்ட் பன்களை வெளியிடுங்கள். |
| `usability.title` | Usability testing | භාවිතයේ පහසුව පරීක්ෂාව | பயன்பாட்டுத்திறன் சோதனை |

## volunteer

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `volunteer.active.back` | Back to missions | මෙහෙයුම් වෙත ආපසු | பணிகளுக்குத் திரும்பு |
| `volunteer.active.backList` | Back to active missions | සක්‍රිය මෙහෙයුම් වෙත ආපසු | செயலில் உள்ள பணிகளுக்குத் திரும்பு |
| `volunteer.active.current` | Current mission | වත්මන් මෙහෙයුම | தற்போதைய பணி |
| `volunteer.active.deliveredAt` | delivered at {time} | {time} ට භාර දුන්නා | {time} க்கு ஒப்படைக்கப்பட்டது |
| `volunteer.active.description` | Rescues you've accepted. | ඔබ පිළිගත් බේරා ගැනීම්. | நீங்கள் ஏற்ற மீட்புகள். |
| `volunteer.active.empty` | No active missions | සක්‍රිය මෙහෙයුම් නැත | செயலில் உள்ள பணிகள் இல்லை |
| `volunteer.active.emptyBody` | Accept a mission on your way and it shows up here. | ඔබේ මාර්ගයේ මෙහෙයුමක් පිළිගන්න, එය මෙහි පෙනේ. | உங்கள் வழியிலுள்ள ஒரு பணியை ஏற்றால் அது இங்கே தோன்றும். |
| `volunteer.active.findMissions` | Find missions | මෙහෙයුම් සොයන්න | பணிகளைத் தேடு |
| `volunteer.active.notFound` | This mission isn't yours or no longer exists. | මෙම මෙහෙයුම ඔබේ නොවේ හෝ තවදුරටත් නැත. | இந்தப் பணி உங்களுடையது அல்ல அல்லது இனி இல்லை. |
| `volunteer.active.title` | Active missions | සක්‍රිය මෙහෙයුම් | செயலில் உள்ள பணிகள் |
| `volunteer.active.waitingHost` | Delivered, waiting for the host | භාර දුන්නා, සත්කාරකයා බලා සිටිමින් | ஒப்படைக்கப்பட்டது, மையத்திற்காகக் காத்திருக்கிறது |
| `volunteer.adopt.accept` | Adopt this slot | මෙම වේලාව භාර ගන්න | இந்த நேரத்தை ஏற்கவும் |
| `volunteer.adopt.body` | A standing weekly pickup. The donor knows someone is coming, and you know the food is waiting. | සතිපතා ස්ථාවර එකතු කිරීමක්. කවුරුහරි එන බව පරිත්‍යාගශීලියා දනී, ආහාර බලා සිටින බව ඔබ දන්නවා. | வாராந்திர நிலையான எடுப்பு. யாரோ வருவார் என்று நன்கொடையாளருக்குத் தெரியும், உணவு காத்திருக்கிறது என்று உங்களுக்குத் தெரியும். |
| `volunteer.adopt.done` | Slot adopted. You'll find it under Adopted. | කාල සීමාව භාර ගත්තා. එය භාර ගත් යටතේ ඔබට හමුවේ. | நேரம் ஏற்கப்பட்டது. ஏற்றவை பகுதியில் காணலாம். |
| `volunteer.adopt.failed` | You've already adopted this slot. | ඔබ දැනටමත් මෙම කාල සීමාව භාර ගෙන ඇත. | இந்த நேரத்தை ஏற்கனவே ஏற்றுள்ளீர்கள். |
| `volunteer.adopt.notNow` | Not now | දැන් නොවේ | இப்போது இல்லை |
| `volunteer.adopt.question` | Adopt {days} {time} at {donor}? | {donor} හි {days} {time} භාර ගන්නවාද? | {donor} இல் {days} {time} ஐ ஏற்றுக்கொள்வீர்களா? |
| `volunteer.adopt.view` | View | බලන්න | பார் |
| `volunteer.adopt.why` | Why this suggestion? | මෙම යෝජනාව ඇයි? | இந்தப் பரிந்துரை ஏன்? |
| `volunteer.adopted.description` | Your standing weekly pickups. | ඔබේ සතිපතා ස්ථාවර එකතු කිරීම්. | உங்கள் வாராந்திர நிலையான எடுப்புகள். |
| `volunteer.adopted.empty` | No adopted slots yet | තවම භාර ගත් කාල සීමා නැත | இன்னும் ஏற்ற நேரங்கள் இல்லை |
| `volunteer.adopted.emptyBody` | When Missions suggests a weekly slot on your way, adopt it and it shows up here. | මෙහෙයුම් ඔබේ මාර්ගයේ සතිපතා කාල සීමාවක් යෝජනා කළ විට, එය භාර ගන්න, එය මෙහි පෙනේ. | பணிகள் உங்கள் வழியில் வாராந்திர நேரத்தைப் பரிந்துரைத்தால், அதை ஏற்றுக்கொள்ளுங்கள், அது இங்கே தோன்றும். |
| `volunteer.adopted.howItWorks` | Each week the rescue is offered to you first. | සෑම සතියකම බේරා ගැනීම මුලින්ම ඔබට ලබා දෙයි. | ஒவ்வொரு வாரமும் மீட்பு முதலில் உங்களுக்கு வழங்கப்படும். |
| `volunteer.adopted.release` | Stop adopting | භාර ගැනීම නවත්වන්න | ஏற்பதை நிறுத்து |
| `volunteer.adopted.released` | You've stopped adopting {when}. No points lost. | ඔබ {when} භාර ගැනීම නැවැත්තුවා. ලකුණු අහිමි නොවේ. | {when} ஏற்பதை நிறுத்திவிட்டீர்கள். புள்ளிகள் இழக்கப்படவில்லை. |
| `volunteer.adopted.title` | Adopted rescues | භාර ගත් බේරාගැනීම් | ஏற்றுக்கொண்ட மீட்புகள் |
| `volunteer.adopted.usualPoint` | Usually delivered to {point}. | සාමාන්‍යයෙන් {point} වෙත භාර දෙයි. | வழக்கமாக {point} க்கு ஒப்படைக்கப்படும். |
| `volunteer.adopted.when` | {days} at {time} | {days} {time} ට | {days} {time} க்கு |
| `volunteer.mission.address` | Address | ලිපිනය | முகவரி |
| `volunteer.mission.checkin.cameraAlt` | Simulated camera view | අනුකරණය කළ කැමරා දර්ශනය | உருவகப்படுத்திய கேமரா காட்சி |
| `volunteer.mission.checkin.cameraHint` | Simulated camera · no photo is taken | අනුකරණය කළ කැමරාව · ඡායාරූප ගන්නේ නැහැ | உருவகப்படுத்திய கேமரா · புகைப்படம் எடுக்கப்படாது |
| `volunteer.mission.checkin.codeFormat` | Enter the 4 digits. | ඉලක්කම් 4 ඇතුළත් කරන්න. | 4 இலக்கங்களை உள்ளிடவும். |
| `volunteer.mission.checkin.codeTitle` | Or enter the 4-digit code | නැතහොත් ඉලක්කම් 4 කේතය ඇතුළත් කරන්න | அல்லது 4 இலக்கக் குறியீட்டை உள்ளிடவும் |
| `volunteer.mission.checkin.demoCode` | Demo: the code on their screen is {code}. | ආදර්ශනය: ඔවුන්ගේ තිරයේ කේතය {code}. | டெமோ: அவர்கள் திரையிலுள்ள குறியீடு {code}. |
| `volunteer.mission.checkin.done.donor` | Checked in at {name}. | {name} හි පිවිසුම සලකුණු කළා. | {name} இல் வருகை பதிவுசெய்யப்பட்டது. |
| `volunteer.mission.checkin.done.point` | Checked in at {name}. | {name} හි පිවිසුම සලකුණු කළා. | {name} இல் வருகை பதிவுசெய்யப்பட்டது. |
| `volunteer.mission.checkin.failed` | Check-in didn't work. Try again. | පිවිසුම සාර්ථක වුණේ නැහැ. නැවත උත්සාහ කරන්න. | வருகைப் பதிவு வேலை செய்யவில்லை. மீண்டும் முயலவும். |
| `volunteer.mission.checkin.scan` | Scan QR | QR ස්කෑන් කරන්න | QR ஸ்கேன் செய் |
| `volunteer.mission.checkin.scanBody.donor` | {name} shows a QR code on their screen. | {name} ඔවුන්ගේ තිරයේ QR කේතයක් පෙන්වයි. | {name} தங்கள் திரையில் QR குறியீட்டைக் காட்டுவார். |
| `volunteer.mission.checkin.scanBody.point` | The host at {name} shows a QR code. | {name} හි සත්කාරකයා QR කේතයක් පෙන්වයි. | {name} மையம் QR குறியீட்டைக் காட்டும். |
| `volunteer.mission.checkin.scanTitle` | Scan the QR code | QR කේතය ස්කෑන් කරන්න | QR குறியீட்டை ஸ்கேன் செய்யவும் |
| `volunteer.mission.checkin.scannerBody` | Point the camera at {name}'s code. In this prototype, tap Simulate scan. | කැමරාව {name} ගේ කේතය දෙසට යොමු කරන්න. මෙම මූලාකෘතියේ, ස්කෑන් කිරීම අනුකරණය කරන්න ඔබන්න. | கேமராவை {name} இன் குறியீட்டை நோக்கிக் காட்டவும். இந்த முன்மாதிரியில், ஸ்கேன் உருவகப்படுத்து என்பதைத் தட்டவும். |
| `volunteer.mission.checkin.scannerTitle` | Scan QR code | QR කේතය ස්කෑන් කරන්න | QR குறியீட்டை ஸ்கேன் செய் |
| `volunteer.mission.checkin.simulate` | Simulate scan | ස්කෑන් කිරීම අනුකරණය කරන්න | ஸ்கேனை உருவகப்படுத்து |
| `volunteer.mission.checkin.submitCode` | Check in | පැමිණීම සටහන් කරන්න | வருகையைப் பதிவு செய் |
| `volunteer.mission.checkin.wrongCode` | That code doesn't match. Check it and try again. | එම කේතය නොගැළපේ. පරීක්ෂා කර නැවත උත්සාහ කරන්න. | அந்தக் குறியீடு பொருந்தவில்லை. சரிபார்த்து மீண்டும் முயலவும். |
| `volunteer.mission.done.confirmed` | {point} confirmed the food arrived safely. | ආහාර ආරක්ෂිතව පැමිණි බව {point} තහවුරු කළා. | உணவு பாதுகாப்பாக வந்ததை {point} உறுதிசெய்தது. |
| `volunteer.mission.done.earned` | +{points} pts | +ලකුණු {points} | +{points} புள்ளிகள் |
| `volunteer.mission.done.next` | Find another mission | තවත් මෙහෙයුමක් සොයන්න | இன்னொரு பணியைத் தேடு |
| `volunteer.mission.done.pending` | +{points} pts pending host check | සත්කාරක පරීක්ෂාව සඳහා ලකුණු +{points} ක් රැඳී ඇත | விருந்தோம்புநர் சரிபார்ப்புக்காக +{points} புள்ளிகள் நிலுவையில் |
| `volunteer.mission.done.points` | Points | ලකුණු | புள்ளிகள் |
| `volunteer.mission.done.rejected` | {point} couldn't accept this food. | {point} හට මෙම ආහාර පිළිගත නොහැකි වුණා. | {point} இந்த உணவை ஏற்க முடியவில்லை. |
| `volunteer.mission.done.release` | Points are released when the host confirms the food arrived safely. | සත්කාරකයා ආහාර ආරක්ෂිතව ලැබුණු බව තහවුරු කළ විට ලකුණු නිදහස් වේ. | உணவு பாதுகாப்பாக வந்ததை விருந்தோம்புநர் உறுதிசெய்ததும் புள்ளிகள் வழங்கப்படும். |
| `volunteer.mission.done.streak` | Current streak | වත්මන් අඛණ්ඩතාව | தற்போதைய தொடர்ச்சி |
| `volunteer.mission.done.streakValue` | {count} on-time rescues | වෙලාවට කළ බේරා ගැනීම් {count} | நேரத்தில் செய்த {count} மீட்புகள் |
| `volunteer.mission.done.waiting` | Delivered! Waiting for {point} to confirm. | භාර දුන්නා! {point} තහවුරු කරන තෙක් රැඳී සිටී. | வழங்கப்பட்டது! {point} உறுதிசெய்யக் காத்திருக்கிறது. |
| `volunteer.mission.failed` | That didn't work. Check the step and the Safety Clock. | එය සාර්ථක වුණේ නැහැ. පියවර සහ ආරක්ෂිත ඔරලෝසුව පරීක්ෂා කරන්න. | அது வேலை செய்யவில்லை. படியையும் பாதுகாப்புக் கடிகாரத்தையும் சரிபார்க்கவும். |
| `volunteer.mission.handedBack` | You handed this rescue back | ඔබ මෙම බේරා ගැනීම ආපසු දුන්නා | இந்த மீட்பைத் திருப்பித் தந்தீர்கள் |
| `volunteer.mission.handedBackBody` | Thanks for telling us in time. It's with other volunteers now. | වෙලාවට කීවාට ස්තූතියි. එය දැන් වෙනත් ස්වේච්ඡා සේවකයින් සමඟ. | நேரத்தில் சொன்னதற்கு நன்றி. இப்போது இது மற்ற தன்னார்வலர்களிடம் உள்ளது. |
| `volunteer.mission.handover.checkIntro` | {donor} confirmed. Check the food yourself before you take it. | {donor} තහවුරු කළා. ගැනීමට පෙර ආහාර ඔබම පරීක්ෂා කරන්න. | {donor} உறுதிசெய்தார். எடுப்பதற்கு முன் உணவை நீங்களே சரிபார்க்கவும். |
| `volunteer.mission.handover.checkinIntro` | Scan the code on {donor}'s screen, or type the 4-digit code. | {donor} ගේ තිරයේ කේතය ස්කෑන් කරන්න, නැතහොත් ඉලක්කම් 4 කේතය ටයිප් කරන්න. | {donor} திரையிலுள்ள குறியீட்டை ஸ்கேன் செய்யவும், அல்லது 4 இலக்கக் குறியீட்டை உள்ளிடவும். |
| `volunteer.mission.handover.confirm` | Confirm pickup | ලබා ගැනීම තහවුරු කරන්න | பெறுதலை உறுதிசெய் |
| `volunteer.mission.handover.openAsDonor` | Open the donor's screen | පරිත්‍යාගශීලියාගේ තිරය විවෘත කරන්න | நன்கொடையாளர் திரையைத் திற |
| `volunteer.mission.handover.pickedUp` | Picked up. Head to {point}. | එකතු කළා. {point} වෙත යන්න. | எடுக்கப்பட்டது. {point} க்குச் செல்லவும். |
| `volunteer.mission.handover.ready` | All set. Confirm to pick up. | සියල්ල සූදානම්. එකතු කිරීමට තහවුරු කරන්න. | எல்லாம் தயார். எடுக்க உறுதிசெய்யவும். |
| `volunteer.mission.handover.waitingDonor` | Waiting for {donor} to confirm the handover | {donor} භාරදීම තහවුරු කරන තුරු රැඳී සිටිමින් | {donor} ஒப்படைப்பை உறுதிசெய்யக் காத்திருக்கிறது |
| `volunteer.mission.handover.waitingDonorBody` | The donor ticks their checklist first. This updates by itself. | පරිත්‍යාගශීලියා මුලින්ම ඔවුන්ගේ පිරික්සුම් ලැයිස්තුව සලකුණු කරයි. මෙය ස්වයංක්‍රීයව යාවත්කාලීන වේ. | நன்கொடையாளர் முதலில் தனது சரிபார்ப்புப் பட்டியலைக் குறிப்பார். இது தானாகவே புதுப்பிக்கப்படும். |
| `volunteer.mission.hurry.body` | If you might not reach {host} in time, say so now. | ඔබට {host} වෙත වෙලාවට ළඟා විය නොහැකි නම්, දැන්ම කියන්න. | {host} ஐ நேரத்தில் அடைய முடியாமல் போகலாம் என்றால், இப்போதே சொல்லுங்கள். |
| `volunteer.mission.hurry.call` | Call host | සත්කාරකයා අමතන්න | விருந்தோம்புநரை அழை |
| `volunteer.mission.hurry.calling` | Simulated call to {host} ({phone}). | {host} වෙත අනුකරණය කළ ඇමතුමක් ({phone}). | {host} க்கு உருவகப்படுத்திய அழைப்பு ({phone}). |
| `volunteer.mission.hurry.cantMakeIt` | Can't make it | එන්න බැහැ | வர முடியாது |
| `volunteer.mission.hurry.title` | Hurry: {minutes} min left on the Safety Clock | ඉක්මන් කරන්න: ආරක්ෂිත ඔරලෝසුවේ මිනිත්තු {minutes} ක් ඉතිරියි | விரைவாக: பாதுகாப்புக் கடிகாரத்தில் {minutes} நிமிடங்கள் மீதம் |
| `volunteer.mission.steps.done` | Done | අවසන් | முடிந்தது |
| `volunteer.mission.steps.handover` | Check-in & handover | පැමිණීම සහ භාරදීම | வருகை & ஒப்படைப்பு |
| `volunteer.mission.steps.label` | Mission steps | මෙහෙයුම් පියවර | பணி படிகள் |
| `volunteer.mission.steps.toDonor` | Go to donor | දායකයා වෙත යන්න | நன்கொடையாளரிடம் செல்லவும் |
| `volunteer.mission.steps.toPoint` | Deliver to Dansal Point | දන්සල් ස්ථානයට ගෙන යන්න | தன்சல் இடத்திற்கு வழங்கவும் |
| `volunteer.mission.summary.dropoff` | Deliver to | භාර දෙන තැන | ஒப்படைக்கும் இடம் |
| `volunteer.mission.summary.food` | Food | ආහාර | உணவு |
| `volunteer.mission.summary.pickup` | Pick up from | එකතු කරන තැන | எடுக்கும் இடம் |
| `volunteer.mission.summary.title` | Mission summary | මෙහෙයුමේ සාරාංශය | பணிச் சுருக்கம் |
| `volunteer.mission.toDonor.arrive` | I've arrived | මම පැමිණියා | நான் வந்துவிட்டேன் |
| `volunteer.mission.toDonor.arrived` | You're at {donor}. Check in to start the handover. | ඔබ {donor} හි සිටී. භාරදීම ආරම්භ කිරීමට පිවිසුම සලකුණු කරන්න. | நீங்கள் {donor} இல் உள்ளீர்கள். ஒப்படைப்பைத் தொடங்க வருகையைப் பதிவுசெய்யவும். |
| `volunteer.mission.toDonor.eta` | Pickup | එකතු කිරීම | எடுப்பு |
| `volunteer.mission.toDonor.etaValue` | About {time} (in {minutes} min) | {time} පමණ (මිනිත්තු {minutes} කින්) | சுமார் {time} ({minutes} நிமிடங்களில்) |
| `volunteer.mission.toDonor.noNotes` | No notes from the donor. | පරිත්‍යාගශීලියාගෙන් සටහන් නැත. | நன்கொடையாளரிடமிருந்து குறிப்புகள் இல்லை. |
| `volunteer.mission.toDonor.notes` | Pickup notes | එකතු කිරීමේ සටහන් | எடுப்புக் குறிப்புகள் |
| `volunteer.mission.toPoint.arrive` | Arrived at Point | ස්ථානයට පැමිණියා | இடத்தை அடைந்தேன் |
| `volunteer.mission.toPoint.arrived` | You're at {point}. Check in with the host. | ඔබ {point} හි සිටී. සත්කාරකයා සමඟ පිවිසුම සලකුණු කරන්න. | நீங்கள் {point} இல் உள்ளீர்கள். மையத்தில் வருகையைப் பதிவுசெய்யவும். |
| `volunteer.mission.toPoint.checkinIntro` | Scan the code at {point}, or type the 4-digit code. | {point} හි කේතය ස්කෑන් කරන්න, නැතහොත් ඉලක්කම් 4 කේතය ටයිප් කරන්න. | {point} இலுள்ள குறியீட்டை ஸ்கேன் செய்யவும், அல்லது 4 இலக்கக் குறியீட்டை உள்ளிடவும். |
| `volunteer.mission.toPoint.delivered` | Delivered to {point}. Thank you! | {point} වෙත භාර දුන්නා. ස්තූතියි! | {point} க்கு ஒப்படைக்கப்பட்டது. நன்றி! |
| `volunteer.mission.toPoint.handover` | Hand over to host | සත්කාරකයාට භාර දෙන්න | விருந்தோம்புநரிடம் ஒப்படை |
| `volunteer.mission.toPoint.handoverIntro` | Hand the food to the host at {point}. They check it before it is served. | {point} හි සත්කාරකයාට ආහාර භාර දෙන්න. බෙදීමට පෙර ඔවුන් එය පරීක්ෂා කරයි. | {point} இல் உணவை மையத்திடம் ஒப்படைக்கவும். பரிமாறும் முன் அவர்கள் சரிபார்ப்பார்கள். |
| `volunteer.mission.withdraw.body` | We'll ask other volunteers straight away. | අපි වහාම වෙනත් ස්වේච්ඡා සේවකයින්ගෙන් අසමු. | உடனே மற்ற தன்னார்வலர்களிடம் கேட்போம். |
| `volunteer.mission.withdraw.confirm` | Hand it back | ආපසු දෙන්න | திருப்பித் தா |
| `volunteer.mission.withdraw.done` | Handed back. Other volunteers are being asked. | ආපසු දුන්නා. වෙනත් ස්වේච්ඡා සේවකයින්ගෙන් අසමින් සිටී. | திருப்பித் தரப்பட்டது. மற்ற தன்னார்வலர்களிடம் கேட்கப்படுகிறது. |
| `volunteer.mission.withdraw.keep` | Keep it | තබා ගන්න | வைத்துக்கொள் |
| `volunteer.mission.withdraw.noPenalty` | Telling us before the deadline never affects your streak or points. | නියමිත වේලාවට පෙර අපට කීම කිසිවිටෙක ඔබේ අඛණ්ඩතාවට හෝ ලකුණු වලට බලපාන්නේ නැහැ. | காலக்கெடுவுக்கு முன் சொல்வது உங்கள் தொடர்ச்சியையோ புள்ளிகளையோ ஒருபோதும் பாதிக்காது. |
| `volunteer.mission.withdraw.title` | Hand this rescue back? | මෙම බේරා ගැනීම ආපසු දෙන්නද? | இந்த மீட்பைத் திருப்பித் தரவா? |
| `volunteer.missions.accept` | Accept | පිළිගන්න | ஏற்கவும் |
| `volunteer.missions.acceptFailed` | This offer is no longer available. | මෙම යෝජනාව තවදුරටත් ලබා ගත නොහැක. | இந்த வாய்ப்பு இனி கிடைக்காது. |
| `volunteer.missions.accepted` | Mission accepted. The donor can see you're on the way. | මෙහෙයුම පිළිගත්තා. ඔබ එමින් සිටින බව පරිත්‍යාගශීලියාට පෙනේ. | பணி ஏற்கப்பட்டது. நீங்கள் வருவதை நன்கொடையாளர் பார்க்கலாம். |
| `volunteer.missions.change` | Change | වෙනස් කරන්න | மாற்று |
| `volunteer.missions.changeAvailability` | Change availability | වේලාවන් වෙනස් කරන්න | நேரங்களை மாற்றவும் |
| `volunteer.missions.decline` | Not tonight | අද රෑ නොවේ | இன்றிரவு இல்லை |
| `volunteer.missions.declineFailed` | This offer has already closed. | මෙම යෝජනාව දැනටමත් වසා ඇත. | இந்த வாய்ப்பு ஏற்கனவே மூடப்பட்டுவிட்டது. |
| `volunteer.missions.declined` | No problem — declining never affects your streak | කමක් නැහැ — ප්‍රතික්ෂේප කිරීම ඔබේ අඛණ්ඩතාවයට කිසිසේත් බල නොපායි | பரவாயில்லை — மறுப்பது உங்கள் தொடர்ச்சியை ஒருபோதும் பாதிக்காது |
| `volunteer.missions.deliverBy` | Deliver by {time} | {time} ට පෙර භාර දෙන්න | {time} க்குள் ஒப்படைக்கவும் |
| `volunteer.missions.deliverByLabel` | Deliver by | භාර දිය යුතු වේලාව | ஒப்படைக்க வேண்டிய நேரம் |
| `volunteer.missions.description` | Rescues that fit your route tonight. Take the ones that suit you. | අද රාත්‍රියේ ඔබේ මාර්ගයට ගැළපෙන බේරා ගැනීම්. ඔබට සුදුසු ඒවා ගන්න. | இன்றிரவு உங்கள் வழிக்குப் பொருந்தும் மீட்புகள். உங்களுக்கு ஏற்றவற்றை எடுங்கள். |
| `volunteer.missions.detour` | +{minutes} min detour | +මිනි. {minutes} අමතර ගමන | +{minutes} நிமி. மாற்றுப்பாதை |
| `volunteer.missions.detourLabel` | Detour | අමතර ගමන | மாற்றுப் பாதை |
| `volunteer.missions.empty.body` | New offers appear here when a donor nearby lists food that fits your route and free times. | ඔබේ මාර්ගයට සහ නිදහස් වේලාවට ගැළපෙන ආහාර අසල පරිත්‍යාගශීලියෙකු ලැයිස්තුගත කළ විට නව යෝජනා මෙහි පෙනේ. | உங்கள் வழிக்கும் ஓய்வு நேரத்திற்கும் பொருந்தும் உணவை அருகிலுள்ள நன்கொடையாளர் பட்டியலிட்டதும் புதிய வாய்ப்புகள் இங்கே தோன்றும். |
| `volunteer.missions.empty.title` | No missions on your way right now | දැනට ඔබේ මඟේ මෙහෙයුම් නැත | இப்போது உங்கள் வழியில் பணிகள் இல்லை |
| `volunteer.missions.listLabel` | Offers for you | ඔබට යෝජනා | உங்களுக்கான வாய்ப்புகள் |
| `volunteer.missions.loading` | Loading missions… | මෙහෙයුම් පූරණය වෙමින්… | பணிகள் ஏற்றப்படுகின்றன… |
| `volunteer.missions.offersUsed` | {used} of {cap} weekly offers used | සතියේ ඉල්ලීම් {cap} න් {used} ක් භාවිතා විය | வாராந்திர அழைப்புகள் {cap} இல் {used} பயன்படுத்தப்பட்டன |
| `volunteer.missions.panel.offers` | Offers this week | මෙම සතියේ ඉල්ලීම් | இந்த வார அழைப்புகள் |
| `volunteer.missions.panel.offersHint` | Only offers count. Saying no never affects your streak. | ගණන් කරන්නේ යෝජනා පමණි. එපා කීම කිසිවිටෙක ඔබේ අඛණ්ඩතාවට බලපාන්නේ නැහැ. | வாய்ப்புகள் மட்டுமே கணக்கிடப்படும். மறுப்பது உங்கள் தொடர்ச்சியை ஒருபோதும் பாதிக்காது. |
| `volunteer.missions.panel.offersValue` | {used} of {cap} | {cap} න් {used} | {cap} இல் {used} |
| `volunteer.missions.panel.title` | Your route | ඔබේ මාර්ගය | உங்கள் வழி |
| `volunteer.missions.pickup` | pick up about {time} | {time} පමණ එකතු කරන්න | சுமார் {time} க்கு எடுக்கவும் |
| `volunteer.missions.portions` | {count} portions | කොටස් {count} | {count} பங்குகள் |
| `volunteer.missions.portionsLabel` | Portions | කොටස් | பங்குகள் |
| `volunteer.missions.quiet` | quiet hours {start}–{end} | නිහඬ වේලාවන් {start}–{end} | அமைதி நேரம் {start}–{end} |
| `volunteer.missions.title` | Missions on your way | ඔබේ මඟේ ඇති මෙහෙයුම් | உங்கள் வழியில் உள்ள பணிகள் |
| `volunteer.missions.to` | to | වෙත | க்கு |
| `volunteer.profile.description` | What matching uses to choose your offers. | ඔබේ යෝජනා තෝරා ගැනීමට ගැළපීම භාවිත කරන දේ. | உங்கள் வாய்ப்புகளைத் தேர்ந்தெடுக்கப் பொருத்தம் பயன்படுத்துவது. |
| `volunteer.profile.edit` | Change setup | සැකසුම් වෙනස් කරන්න | அமைப்பை மாற்றவும் |
| `volunteer.profile.notSet` | These are your starting details. Change them any time. | මේවා ඔබේ ආරම්භක විස්තර. ඕනෑම වේලාවක වෙනස් කරන්න. | இவை உங்கள் தொடக்க விவரங்கள். எப்போது வேண்டுமானாலும் மாற்றலாம். |
| `volunteer.profile.setupTitle` | Your setup | ඔබේ සැකසුම | உங்கள் அமைப்பு |
| `volunteer.setup.between` | Free between | නිදහස් වේලාව | ஓய்வு நேரம் |
| `volunteer.setup.cancel` | Cancel | අවලංගු කරන්න | ரத்து செய் |
| `volunteer.setup.cap` | Weekly offer limit | සතියකට ලැබෙන ඉල්ලීම් සීමාව | வாராந்திர அழைப்பு வரம்பு |
| `volunteer.setup.capHint` | We never send more offers than this in a week. Saying no doesn't count against you. | සතියකට මීට වඩා යෝජනා අපි කිසිවිටෙක නොයවමු. එපා කීම ඔබට එරෙහිව ගණන් නොගැනේ. | வாரத்திற்கு இதை விட அதிக வாய்ப்புகளை ஒருபோதும் அனுப்ப மாட்டோம். மறுப்பது உங்களுக்கு எதிராகக் கணக்கிடப்படாது. |
| `volunteer.setup.capValue` | {count} a week | සතියකට {count} | வாரத்திற்கு {count} |
| `volunteer.setup.capacity` | How many portions can you carry? | ඔබට ගෙන යා හැකි කොටස් කීයද? | எத்தனை பங்குகளைக் கொண்டு செல்ல முடியும்? |
| `volunteer.setup.capacityHint` | A scooter with a crate usually carries about 30. | පෙට්ටියක් සහිත ස්කූටරයක සාමාන්‍යයෙන් 30 ක් පමණ රැගෙන යා හැක. | பெட்டியுடன் கூடிய ஸ்கூட்டர் பொதுவாக சுமார் 30 எடுத்துச் செல்லும். |
| `volunteer.setup.days` | Days | දින | நாட்கள் |
| `volunteer.setup.description` | Tell us how you travel and when you're free. We only offer rescues that are on your way, and never more than your weekly limit. | ඔබ ගමන් කරන ආකාරය සහ නිදහස් වේලාවන් අපට කියන්න. අපි ඔබේ මාර්ගයේ ඇති බේරා ගැනීම් පමණක් ලබා දෙන්නෙමු, ඔබේ සතිපතා සීමාවට වඩා කිසිවිටෙක නොවේ. | நீங்கள் எப்படிப் பயணிக்கிறீர்கள், எப்போது ஓய்வாக இருக்கிறீர்கள் என்று சொல்லுங்கள். உங்கள் வழியில் உள்ள மீட்புகளை மட்டுமே வழங்குவோம், உங்கள் வாராந்திர வரம்புக்கு மேல் ஒருபோதும் இல்லை. |
| `volunteer.setup.errors.area` | Choose a stop. | නැවතුමක් තෝරන්න. | ஒரு நிறுத்தத்தைத் தேர்ந்தெடுக்கவும். |
| `volunteer.setup.errors.cap` | Choose 1 to 10 offers a week. | සතියකට යෝජනා 1 සිට 10 දක්වා තෝරන්න. | வாரத்திற்கு 1 முதல் 10 வாய்ப்புகளைத் தேர்ந்தெடுக்கவும். |
| `volunteer.setup.errors.capacity` | Enter a number from 1 to 200. | 1 සිට 200 දක්වා අංකයක් ඇතුළත් කරන්න. | 1 முதல் 200 வரை ஒரு எண்ணை உள்ளிடவும். |
| `volunteer.setup.errors.days` | Choose at least one day. | අවම වශයෙන් එක් දිනයක් තෝරන්න. | குறைந்தது ஒரு நாளைத் தேர்ந்தெடுக்கவும். |
| `volunteer.setup.errors.sameArea` | Start and end must be different. | ආරම්භය හා අවසානය වෙනස් විය යුතුය. | தொடக்கமும் முடிவும் வேறுபட வேண்டும். |
| `volunteer.setup.errors.sameTime` | Start and end times must be different. | ආරම්භක සහ අවසන් වේලාවන් වෙනස් විය යුතුයි. | தொடக்க, முடிவு நேரங்கள் வேறாக இருக்க வேண்டும். |
| `volunteer.setup.errors.summary` | Check the highlighted fields ({count}). | ඉස්මතු කළ ක්ෂේත්‍ර පරීක්ෂා කරන්න ({count}). | முன்னிலைப்படுத்திய புலங்களைச் சரிபார்க்கவும் ({count}). |
| `volunteer.setup.errors.time` | Enter a time like 18:30. | 18:30 වැනි වේලාවක් ඇතුළත් කරන්න. | 18:30 போன்ற நேரத்தை உள்ளிடவும். |
| `volunteer.setup.errors.vehicle` | Choose how you travel. | ඔබ ගමන් කරන ආකාරය තෝරන්න. | நீங்கள் எப்படிப் பயணிக்கிறீர்கள் என்பதைத் தேர்ந்தெடுக்கவும். |
| `volunteer.setup.free` | Free times | නිදහස් වේලාවන් | ஓய்வு நேரங்கள் |
| `volunteer.setup.freeHint` | When you're usually on the road and happy to help. | ඔබ සාමාන්‍යයෙන් පාරේ සිටින සහ උදව් කිරීමට කැමති වේලාව. | நீங்கள் வழக்கமாகப் பயணத்தில் இருந்து உதவத் தயாராக இருக்கும் நேரம். |
| `volunteer.setup.from` | From | සිට | இருந்து |
| `volunteer.setup.quiet` | Quiet hours | නිහඬ වේලාවන් | அமைதி நேரம் |
| `volunteer.setup.quietHint` | No offers or notifications during these hours. | මෙම පැය තුළ යෝජනා හෝ දැනුම්දීම් නැත. | இந்த நேரங்களில் வாய்ப்புகளோ அறிவிப்புகளோ இல்லை. |
| `volunteer.setup.quietRange` | Quiet hours | නිශ්ශබ්ද පැය | அமைதி நேரம் |
| `volunteer.setup.route` | Usual route | සාමාන්‍ය මාර්ගය | வழக்கமான வழி |
| `volunteer.setup.routeEnd` | End | අවසානය | முடிவு |
| `volunteer.setup.routeHint` | Pick where you start and finish. We build your route through the stops in between. | ආරම්භ කරන සහ අවසන් කරන තැන තෝරන්න. අතර නැවතුම් හරහා අපි ඔබේ මාර්ගය සකසමු. | தொடங்கும், முடிக்கும் இடங்களைத் தேர்ந்தெடுக்கவும். இடையிலுள்ள நிறுத்தங்கள் வழியாக உங்கள் வழியை அமைப்போம். |
| `volunteer.setup.routeStart` | Start | ආරම්භය | தொடக்கம் |
| `volunteer.setup.save` | Save | සුරකින්න | சேமி |
| `volunteer.setup.saved` | Saved. Offers will now follow your route and times. | සුරැකිණි. දැන් ඉල්ලීම් ඔබේ මාර්ගය හා වේලාවන් අනුව එයි. | சேமிக்கப்பட்டது. இனி அழைப்புகள் உங்கள் வழி மற்றும் நேரத்தைப் பின்பற்றும். |
| `volunteer.setup.skip` | Skip for now | දැනට මඟ හරින්න | இப்போது தவிர் |
| `volunteer.setup.skipped` | Skipped. You can set this up any time from Profile. | මඟ හැරියා. ඔබට ඕනෑම වේලාවක පැතිකඩෙන් මෙය සැකසිය හැක. | தவிர்க்கப்பட்டது. சுயவிவரத்திலிருந்து எப்போது வேண்டுமானாலும் அமைக்கலாம். |
| `volunteer.setup.title` | Your availability | ඔබ සිටින වේලාවන් | உங்கள் நேரங்கள் |
| `volunteer.setup.to` | To | දක්වා | வரை |
| `volunteer.setup.vehicle` | How do you travel? | ඔබ ගමන් කරන්නේ කෙසේද? | நீங்கள் எப்படிப் பயணிக்கிறீர்கள்? |
| `volunteer.setup.welcomeTitle` | Welcome, Hashini — set up your route | ආයුබෝවන් හෂිනි — ඔබේ මාර්ගය සකසන්න | வணக்கம் ஹஷினி — உங்கள் வழியை அமைக்கவும் |

## workspace

| Key | English | Sinhala (si) | Tamil (ta) |
| --- | --- | --- | --- |
| `workspace.backToLanding` | About Daily Dansal | Daily Dansal ගැන | Daily Dansal பற்றி |
| `workspace.mainNav` | Main navigation | ප්‍රධාන සංචාලනය | முதன்மை வழிசெலுத்தல் |
| `workspace.nav.active` | Active | ක්‍රියාත්මක | செயலில் |
| `workspace.nav.adopted` | Adopted | භාරගත් | ஏற்றவை |
| `workspace.nav.broadcast` | Broadcast | නිවේදනය | அறிவிப்பு |
| `workspace.nav.history` | History | ඉතිහාසය | வரலாறு |
| `workspace.nav.home` | Home | මුල් පිටුව | முகப்பு |
| `workspace.nav.impact` | Impact | බලපෑම | தாக்கம் |
| `workspace.nav.missions` | Missions | මෙහෙයුම් | பணிகள் |
| `workspace.nav.newListing` | New listing | නව ලැයිස්තුව | புதிய பட்டியல் |
| `workspace.nav.profile` | Profile | පැතිකඩ | சுயவிவரம் |
| `workspace.nav.records` | Records | වාර්තා | பதிவுகள் |
| `workspace.nav.tonight` | Tonight | අද රාත්‍රිය | இன்றிரவு |
| `workspace.placeholderBody` | The layout, navigation and role switching work. The feature itself is built in a later step. | පිරිසැලසුම, සංචාලනය සහ භූමිකා මාරුව ක්‍රියා කරයි. විශේෂාංගය පසු පියවරකදී ගොඩනැගේ. | தளவமைப்பு, வழிசெலுத்தல் மற்றும் பங்கு மாற்றம் செயல்படுகின்றன. இந்த அம்சம் பிந்தைய கட்டத்தில் உருவாக்கப்படும். |
| `workspace.placeholderTitle` | This screen is coming soon | මෙම තිරය ළඟදීම | இந்தத் திரை விரைவில் வரும் |
| `workspace.signOut` | Sign out | නික්මෙන්න | வெளியேறு |
| `workspace.signedOut` | Signed out. | නික්මුණා. | வெளியேறினீர்கள். |
| `workspace.switchRole` | Switch role | භූමිකාව මාරු කරන්න | பங்கை மாற்று |
| `workspace.toggleSidebar` | Toggle sidebar | පැති තීරුව පෙන්වන්න/සඟවන්න | பக்கப்பட்டியைக் காட்டு/மறை |
| `workspace.viewingAs` | Viewing as | ලෙස බලමින් | இவராகப் பார்க்கிறீர்கள் |
