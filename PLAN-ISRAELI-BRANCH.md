# Mon Cheri — Israeli Branch Plan (Terminal X Integration)

## The Problem

Mon Cheri currently operates with **fictional designer brands** (Caviale, Dolce & Banana, etc.)
and links to Google Shopping. Everything is English-only, no i18n.

The Israeli branch needs to:
1. Work in **Hebrew** (RTL layout)
2. Replace fictional brands with **real brands from Terminal X** (300+ brands)
3. Link shopping directly to **terminalx.com** product pages
4. Coexist with the international (English/fictional) version

---

## Architecture: How to Divide International vs Israeli

### Option: **Locale-Driven Single App** (Recommended)

One codebase, two modes selected by locale toggle:

```
/                     → Landing (auto-detect or choose: EN / עב)
/?locale=en           → International mode (fictional brands, Google Shopping)
/?locale=he           → Israeli mode (Terminal X brands, Hebrew UI, RTL)
```

**Why not two separate apps?**
- 90% of the code is shared (camera, AI analysis, achievements, Style DNA)
- Easier to maintain one codebase
- The difference is really just: language, brand source, shopping links, and RTL

---

## Implementation Plan — 7 Steps

### Step 1: Add i18n Infrastructure

**Files to create/modify:**
- `services/i18nService.ts` — NEW: locale state, translation loader, RTL detection
- `locales/en.ts` — NEW: all English strings extracted from components
- `locales/he.ts` — NEW: Hebrew translations

**What it does:**
- `getLocale()` / `setLocale()` — stored in localStorage (`moncheri-locale`)
- `t(key)` — translation function (e.g., `t('landing.title')` → "Mon Chéri" or "מון שרי")
- `isRTL()` — returns true for Hebrew
- Auto-detect from browser `navigator.language` on first visit

**Hebrew strings include:**
- All UI labels, buttons, headings, tooltips
- Outfit style names ("מהדורת יוקרה", "קלאסי עכשווי", "מגמה")
- Achievement names, loading messages, error messages
- Season/event names

### Step 2: RTL Layout Support

**Files to modify:**
- `index.css` — add RTL-aware styles
- `index.html` — dynamic `dir="rtl"` on `<html>`
- All components — replace hardcoded `left/right` with logical properties

**Key changes:**
```css
/* Use logical properties instead of physical */
margin-inline-start: 1rem;  /* replaces margin-left */
padding-inline-end: 0.5rem; /* replaces padding-right */
text-align: start;          /* replaces text-align: left */
```

- Add `[dir="rtl"]` overrides where Tailwind classes use `left/right`
- Hebrew font stack: add `"Heebo"` or `"Assistant"` (Google Fonts, Hebrew-optimized)
- Tailwind: use `rtl:` variant prefix for RTL-specific classes

### Step 3: Brand System — Real vs Fictional

**Files to create/modify:**
- `services/brandService.ts` — NEW: brand registry per locale
- `server/geminiService.ts` — modify prompts based on locale

**Brand Registry Structure:**
```typescript
interface Brand {
  name: string;           // "Nike", "Mango", "American Eagle"
  nameHe: string;         // Hebrew name (most stay English)
  categories: string[];   // ["shoes", "sportswear"]
  terminalXSlug: string;  // "nike", "mango" — for URL building
  priceRange: "budget" | "mid" | "premium" | "luxury";
  gender: ("men" | "women" | "kids")[];
}
```

**Israeli brands curated list (subset of Terminal X's 300+):**
- **Sportswear**: Nike, Adidas, New Balance, Puma, Under Armour
- **Fast Fashion**: Mango, American Eagle, ZARA (if on TX), H&M
- **Premium**: Calvin Klein, Tommy Hilfiger, Lacoste, Guess
- **Israeli Local**: FOX, Castro, Renuar, Honigman, Golf, Comme Il Faut
- **Streetwear**: Champion, Fila, Converse
- **Kids/Teens (core audience!)**: Billabong, Roxy, FOX Kids, Shilav

### Step 4: Terminal X Shopping Links

**Files to modify:**
- `services/geminiService.ts` (client) — build TX links instead of Google Shopping
- `server/geminiService.ts` — AI prompt instructs to use real brand names for IL locale
- `components/OutfitCard.tsx` — shopping button text & behavior

**Link Strategy:**
```typescript
// International: Google Shopping (existing)
`https://www.google.com/search?tbm=shop&q=${encodeURIComponent(itemName)}`

// Israeli: Terminal X search
`https://www.terminalx.com/search?q=${encodeURIComponent(itemName)}`

// Or category-specific if Terminal X URL structure allows:
`https://www.terminalx.com/${brand}/${category}`
```

**AI Prompt Changes (Israeli mode):**
- Replace fictional brand list with real Terminal X brands
- Price estimates in ₪ (ILS) instead of € (EUR)
- Size system: Israeli/EU sizing
- Style references localized (Israeli street style, Tel Aviv fashion scene)

### Step 5: Modify AI Prompts for Israeli Context

**File: `server/geminiService.ts`**

**Key prompt modifications when `locale === 'he'`:**

1. **Brand instructions**: "Channel real brands available on Terminal X Israel:
   Nike, Mango, FOX, Castro, American Eagle, Calvin Klein..."
   (instead of "Channel these fictional Italian/Parisian houses...")

2. **Price format**: "Price estimates in ₪ (NIS). Example: ₪149, ₪299, ₪549"

3. **Cultural context**: "Style for the Israeli market — Tel Aviv street style,
   Mediterranean climate considerations, local fashion sensibility"

4. **Output language**: "Return all text fields (name, description, reason) in Hebrew"

5. **Seasons adjusted**: Israel has different seasonal needs:
   - No heavy winter (lighter FW collections)
   - Strong summer focus
   - Add: Purim, Yom Ha'atzmaut, Sukkot, Rosh Hashana as seasonal events

6. **Sizing**: EU/Israeli sizing conventions

### Step 6: Locale Toggle UI

**Files to modify:**
- `components/Header.tsx` — add language toggle button
- `App.tsx` — wrap with locale context, re-render on locale change

**Toggle design:**
```
[ EN | עב ]  ← Small toggle in header, top-right (or top-left in RTL)
```

- Switching locale reloads the UI text but preserves saved looks & style DNA
- First visit: auto-detect → if `he` or `he-IL`, default to Hebrew

### Step 7: Israeli Seasonal Events

**Files to modify:**
- `services/trendService.ts` — add Israeli seasons
- `server/trendService.ts` — matching server-side data
- `components/SeasonalCollectionsPage.tsx` — show locale-appropriate seasons
- `types.ts` — extend `SeasonId` type

**New Israeli SeasonIds:**
```typescript
| 'purim'          // Costume-fashion (March)
| 'yomhaatzmaut'   // Blue & white independence (April/May)
| 'sukkot'         // Autumn elegance (Sept/Oct)
| 'roshhashana'    // New year chic (Sept/Oct)
| 'shabbat'        // Friday night dinner looks
| 'batmitzvah'     // Bat/Bar Mitzvah celebration
```

**Replace/hide for Israeli locale:**
- Hide: July 4th, Cinco de Mayo
- Keep: Halloween (popular in Israel too), Valentine's, Prom, Wedding, Birthday

---

## File Change Summary

| File | Action | What Changes |
|------|--------|-------------|
| `services/i18nService.ts` | CREATE | Locale management, t() function |
| `locales/en.ts` | CREATE | English string extraction |
| `locales/he.ts` | CREATE | Hebrew translations |
| `services/brandService.ts` | CREATE | Brand registry (real vs fictional) |
| `index.css` | MODIFY | RTL support, Hebrew fonts |
| `index.html` | MODIFY | Dynamic dir attribute, Hebrew font |
| `App.tsx` | MODIFY | Locale context, conditional rendering |
| `components/Header.tsx` | MODIFY | Locale toggle |
| `components/OutfitCard.tsx` | MODIFY | TX links, Hebrew text, ₪ prices |
| `components/LandingScreen.tsx` | MODIFY | Hebrew landing text |
| `components/SeasonalCollectionsPage.tsx` | MODIFY | Israeli seasons |
| `components/LoadingSpinner.tsx` | MODIFY | Hebrew loading messages |
| `server/geminiService.ts` | MODIFY | Locale-aware prompts, real brands |
| `server/index.ts` | MODIFY | Accept locale param on all routes |
| `services/geminiService.ts` | MODIFY | Pass locale to API, TX links |
| `services/trendService.ts` | MODIFY | Israeli trends, seasons |
| `types.ts` | MODIFY | New SeasonIds, Locale type |

---

## What Stays the Same (Shared)

- Camera/photo upload flow
- Gemini AI integration (same model, different prompts)
- Style DNA system
- Achievement & token system
- Saved looks (localStorage)
- Premium/free tier logic
- Image visualization
- Core UI components (just translated)

---

## Execution Order

1. **i18n infrastructure** (Step 1) — foundation for everything
2. **RTL layout** (Step 2) — Hebrew needs this immediately
3. **Brand system** (Step 3) — data layer for Israeli brands
4. **AI prompt localization** (Step 5) — makes the AI speak Hebrew + use real brands
5. **Terminal X links** (Step 4) — shopping integration
6. **Locale toggle UI** (Step 6) — user-facing switch
7. **Israeli seasons** (Step 7) — cultural content

---

## Currency & Pricing Reference

| Style Tier | EUR (International) | ILS (Israeli) |
|-----------|---------------------|---------------|
| Luxury Edition | €5,000+ | ₪2,000+ |
| Contemporary | €500-2,000 | ₪200-800 |
| Trend Accent | €100-500 | ₪80-400 |

*Israeli pricing is realistic for Terminal X price ranges, not luxury fashion houses*

---

## Notes

- Terminal X blocks direct scraping (403) — use search URL linking, not product scraping
- Brand list should be maintained manually (curated, not auto-scraped)
- Hebrew font recommendation: **Heebo** (clean, modern, free Google Font)
- The fictional brand universe remains for international — it's a feature, not a bug
