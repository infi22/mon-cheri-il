/**
 * Israeli Seasonal Events — Data for Mon Cheri Hebrew Locale
 *
 * These replace/supplement the international seasonal collections
 * when the user is in Hebrew mode.
 */

export interface IsraeliSeason {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  months: number[] | null;  // null = year-round
  description: string;
  colorPalette: string[];
  promptHint: string;       // injected into Gemini prompt
}

export const ISRAELI_SEASONS: IsraeliSeason[] = [
  {
    id: 'purim',
    name: 'פורים',
    subtitle: 'תחפושות עם טוויסט אופנתי',
    emoji: '🎭',
    months: [2, 3],
    description: 'לוקים שמטשטשים את הגבול בין תחפושת לאופנה — דרמטי, צבעוני, ובלתי נשכח',
    colorPalette: ['#FF1493', '#FFD700', '#8B00FF', '#FF4500', '#00CED1'],
    promptHint: 'צור 3 לוקים שמשלבים אלמנטים של תחפושת עם אופנה יומיומית. אל תיצור תחפושות — צור בגדי אופנה עם השראה תחפושתית. חשבו על מסכות כאקססורי, גלימות כמעילים, כתרים כסרטי ראש.',
  },
  {
    id: 'yomhaatzmaut',
    name: 'יום העצמאות',
    subtitle: 'כחול-לבן בסטייל',
    emoji: '🇮🇱',
    months: [4, 5],
    description: 'חגיגת עצמאות עם לוקים בגוונים כחול-לבן שמשדרגים את הדגל לאופנה',
    colorPalette: ['#0038b8', '#FFFFFF', '#C0C0C0', '#87CEEB', '#000080'],
    promptHint: 'צור 3 לוקים בהשראת כחול-לבן ליום העצמאות. לא חולצות דגל — אלא אופנה אלגנטית בגוונים הלאומיים. מתאים לחגיגות בפארק, מנגל, ומסיבה.',
  },
  {
    id: 'roshhashana',
    name: 'ראש השנה',
    subtitle: 'שנה חדשה, סטייל חדש',
    emoji: '🍎',
    months: [8, 9],
    description: 'לוקים אלגנטיים לארוחת החג — חגיגיים אך לא פורמליים מדי',
    colorPalette: ['#FFD700', '#FFFFFF', '#800020', '#000080', '#F5F5DC'],
    promptHint: 'צור 3 לוקים אלגנטיים לארוחת ראש השנה. חגיגי אך לא פורמלי מדי. צבעים מועדפים: לבן, זהב, כחול כהה, בורדו. מתאים לארוחה משפחתית.',
  },
  {
    id: 'sukkot',
    name: 'סוכות',
    subtitle: 'אלגנטיות סתווית',
    emoji: '🌿',
    months: [9, 10],
    description: 'חג הסוכות — לוקים שמשלבים אלגנטיות עם נוחות לימים בחוץ',
    colorPalette: ['#228B22', '#DAA520', '#8B4513', '#F4A460', '#FFFFF0'],
    promptHint: 'צור 3 לוקים לחג סוכות. שילוב של אלגנטיות עם נוחות — מתאים לישיבה בסוכה, ארוחה בחוץ. גוונים ארציים ושלכתיים.',
  },
  {
    id: 'shabbat',
    name: 'שבת',
    subtitle: 'לוק לארוחת שישי',
    emoji: '🕯️',
    months: null,
    description: 'ארוחת שבת — הלוק שבין יומיומי לחגיגי, נוח אך מטופח',
    colorPalette: ['#FFFFFF', '#F5F5DC', '#C0C0C0', '#FFD700', '#E8E8E8'],
    promptHint: 'צור 3 לוקים לארוחת שבת. נוח אך מטופח — לא חליפה ולא פיג׳מה. מתאים לארוחה משפחתית ביום שישי בערב. סגנון smart casual ישראלי.',
  },
  {
    id: 'batmitzvah',
    name: 'בת/בר מצווה',
    subtitle: 'הלוק המושלם לחגיגה',
    emoji: '✡️',
    months: null,
    description: 'סטיילינג מיוחד ליום הגדול — חגיגי, צעיר, טרנדי',
    colorPalette: ['#FFD700', '#FF69B4', '#4169E1', '#FFFFFF', '#C0C0C0'],
    promptHint: 'צור 3 לוקים חגיגיים לנערה/נער בגיל 12-13 לאירוע בת/בר מצווה. מתאים למסיבה — טרנדי, צעיר, חגיגי אך לא מבוגר מדי. לא חליפה קלאסית — אלא סטייל מודרני.',
  },
];

/**
 * Seasons to HIDE when locale is Hebrew
 */
export const HIDDEN_SEASONS_HE = ['july4th', 'cincodemayo'];

/**
 * Seasons to SHOW in both locales
 */
export const SHARED_SEASONS = [
  'halloween', 'winter', 'valentine', 'spring', 'summer',
  'nye', 'wedding', 'birthday', 'prom', 'graduation',
  'bachelor', 'babyshower', 'festival',
];
