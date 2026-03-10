# 07 — Israeli Seasonal Events

## Goal
Add Israeli-specific seasonal collections and hide irrelevant American ones.

## New SeasonIds

```typescript
type SeasonId =
  // ... existing ...
  | 'purim'          // פורים — costume-fashion crossover (March)
  | 'yomhaatzmaut'   // יום העצמאות — blue & white independence (April/May)
  | 'sukkot'         // סוכות — autumn elegance (Sept/Oct)
  | 'roshhashana'    // ראש השנה — new year chic (Sept/Oct)
  | 'shabbat'        // שבת — Friday night dinner looks
  | 'batmitzvah'     // בת/בר מצווה — celebration style
```

## Visibility by Locale

| Season | International | Israeli |
|--------|:---:|:---:|
| Halloween | ✓ | ✓ |
| Winter | ✓ | ✓ |
| Valentine's | ✓ | ✓ |
| Spring | ✓ | ✓ |
| Summer | ✓ | ✓ |
| Wedding | ✓ | ✓ |
| Birthday | ✓ | ✓ |
| Prom | ✓ | ✓ |
| Graduation | ✓ | ✓ |
| July 4th | ✓ | ✗ |
| Cinco de Mayo | ✓ | ✗ |
| NYE | ✓ | ✓ |
| Purim | ✗ | ✓ |
| Yom Ha'atzmaut | ✗ | ✓ |
| Rosh Hashana | ✗ | ✓ |
| Sukkot | ✗ | ✓ |
| Shabbat | ✗ | ✓ |
| Bat/Bar Mitzvah | ✗ | ✓ |

## Season Data (Hebrew)

```typescript
{
  id: 'purim',
  name: 'פורים',
  subtitle: 'תחפושות עם טוויסט אופנתי',
  emoji: '🎭',
  months: [2, 3],  // Feb-March (Adar)
  description: 'לוקים שמטשטשים את הגבול בין תחפושת לאופנה'
},
{
  id: 'roshhashana',
  name: 'ראש השנה',
  subtitle: 'שנה חדשה, סטייל חדש',
  emoji: '🍎',
  months: [8, 9],  // Sept-Oct (Tishrei)
  description: 'לוקים אלגנטיים לארוחת החג'
},
{
  id: 'batmitzvah',
  name: 'בת/בר מצווה',
  subtitle: 'הלוק המושלם לחגיגה',
  emoji: '✡️',
  months: null,  // year-round
  description: 'סטיילינג מיוחד ליום הגדול'
}
```

## AI Prompts for Israeli Seasons

Each season gets a Hebrew prompt section in `server/geminiService.ts`:

```
פורים: "צור 3 לוקים שמשלבים אלמנטים של תחפושת עם אופנה יומיומית.
אל תיצור תחפושות — צור בגדי אופנה עם השראה תחפושתית."

ראש השנה: "צור 3 לוקים אלגנטיים לארוחת חג.
חגיגי אך לא פורמלי מדי. צבעים: לבן, זהב, כחול כהה, בורדו."

בת מצווה: "צור 3 לוקים חגיגיים לנערה/נער בגיל 12-13.
מתאים למסיבה — טרנדי, צעיר, חגיגי אך לא מבוגר מדי."
```
