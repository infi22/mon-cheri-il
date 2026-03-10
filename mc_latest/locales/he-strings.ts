/**
 * Hebrew UI Strings — Mon Cheri Israeli Branch
 *
 * Draft translations for all user-facing text.
 * Keys match the English version in locales/en.ts (to be created).
 */

const he: Record<string, string> = {
  // ── Landing ──
  'landing.title': 'מון שרי',
  'landing.subtitle': 'סטיילינג אופנה מונע בינה מלאכותית',
  'landing.tagline': 'העלו תמונה. קבלו 3 לוקים מעוצבים. תמיד בסטייל.',
  'landing.cta': 'בואו נתחיל',
  'landing.beforeAfter': 'לפני ← אחרי',

  // ── Upload ──
  'upload.title': 'העלאת תמונה',
  'upload.subtitle': 'צלמו או העלו תמונה ונעצב לכם לוק מושלם',
  'upload.button': 'העלאת תמונה',
  'upload.camera': 'צלמו תמונה',
  'upload.drag': 'גררו תמונה לכאן',

  // ── Outfit Styles ──
  'outfit.luxury': 'מהדורת יוקרה',
  'outfit.contemporary': 'קלאסי עכשווי',
  'outfit.trend': 'מגמה',
  'outfit.futureForward': 'פיוצ׳ר פורוורד',
  'outfit.expressionCouture': 'קוטור הבעה',
  'outfit.cinemaCouture': 'קוטור קולנועי',

  // ── Outfit Items ──
  'item.top': 'חולצה',
  'item.bottom': 'מכנסיים',
  'item.shoes': 'נעליים',
  'item.accessory': 'אקססורי',
  'item.dress': 'שמלה',

  // ── Buttons ──
  'button.shop': 'קנו בטרמינל X',
  'button.shopItem': 'קנו פריט',
  'button.visualize': 'צפו בלוק',
  'button.variations': 'וריאציות',
  'button.critique': 'ביקורת אופנה',
  'button.save': 'שמרו',
  'button.saved': 'נשמר',
  'button.unsave': 'הסרה',
  'button.tryAgain': 'נסו שוב',
  'button.back': 'חזרה',
  'button.close': 'סגירה',
  'button.upgrade': 'שדרגו לפרימיום',

  // ── Header ──
  'header.myStyle': 'הסגנון שלי',
  'header.saved': 'שמורים',
  'header.premium': 'פרימיום',

  // ── Style DNA ──
  'dna.title': 'ה-DNA הסגנוני שלך',
  'dna.avantGarde': 'אוונגרד',
  'dna.minimalism': 'מינימליזם',
  'dna.romance': 'רומנטיקה',
  'dna.darkFashion': 'אופנה כהה',
  'dna.brandAffinities': 'מותגים שמתאימים לך',
  'dna.needMore': 'שמרו עוד {count} לוקים ליצירת ה-DNA שלכם',

  // ── Achievements ──
  'achievement.title': 'הישגים',
  'achievement.unlocked': 'הישג חדש!',
  'achievement.styleAwakening': 'התעוררות סגנונית',
  'achievement.curatorsEye': 'עין האוצרת',
  'achievement.visionBoard': 'לוח השראה',

  // ── Loading ──
  'loading.analyzing': 'מנתחים את הסטייל שלכם...',
  'loading.generating': 'יוצרים לוקים מדהימים...',
  'loading.visualizing': 'מדמיינים את הלוק...',
  'loading.styling': 'מעצבים בשבילכם...',
  'loading.curating': 'אוצרים את הקולקציה...',

  // ── Errors ──
  'error.upload': 'שגיאה בהעלאת התמונה. נסו שוב.',
  'error.generate': 'שגיאה ביצירת הלוקים. נסו שוב.',
  'error.network': 'בעיית חיבור. בדקו את האינטרנט.',

  // ── Premium ──
  'premium.title': 'מון שרי פרימיום',
  'premium.subtitle': 'לוקים ללא הגבלה. סגנון ללא גבולות.',
  'premium.feature1': 'יצירת לוקים ללא הגבלה',
  'premium.feature2': 'ויזואליזציה ללא הגבלה',
  'premium.feature3': 'ביקורות אופנה מלאות',
  'premium.freeUsed': 'השתמשתם ב-{used} מתוך {total} הפעלות חינמיות',

  // ── Seasons (Israeli) ──
  'season.purim': 'פורים',
  'season.purim.subtitle': 'תחפושות עם טוויסט אופנתי',
  'season.yomhaatzmaut': 'יום העצמאות',
  'season.yomhaatzmaut.subtitle': 'כחול-לבן בסטייל',
  'season.roshhashana': 'ראש השנה',
  'season.roshhashana.subtitle': 'שנה חדשה, סטייל חדש',
  'season.sukkot': 'סוכות',
  'season.sukkot.subtitle': 'אלגנטיות סתווית',
  'season.shabbat': 'שבת',
  'season.shabbat.subtitle': 'לוק לארוחת שישי',
  'season.batmitzvah': 'בת/בר מצווה',
  'season.batmitzvah.subtitle': 'הלוק המושלם לחגיגה',

  // ── Seasons (Shared) ──
  'season.halloween': 'האלווין',
  'season.winter': 'חורף',
  'season.valentine': 'ולנטיינז',
  'season.spring': 'אביב',
  'season.summer': 'קיץ',
  'season.nye': 'סילבסטר',
  'season.wedding': 'חתונה',
  'season.birthday': 'יום הולדת',
  'season.prom': 'נשף סיום',
  'season.graduation': 'טקס סיום',

  // ── Misc ──
  'rating.title': 'דרגו את הלוק',
  'tokens.earned': 'הרווחתם {amount} טוקנים!',
  'savedLooks.title': 'הלוקים השמורים',
  'savedLooks.empty': 'עדיין לא שמרתם לוקים',
  'collections.title': 'קולקציות',
  'cinema.title': 'קוטור קולנועי',
};

export default he;
