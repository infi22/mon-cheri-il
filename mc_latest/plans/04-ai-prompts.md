# 04 — AI Prompt Localization

## Goal
When locale is Hebrew, modify Gemini prompts so the AI:
- Outputs Hebrew text
- References real Terminal X brands
- Uses ₪ pricing
- Understands Israeli fashion context

## File: `server/geminiService.ts`

All prompt-building functions receive `locale` parameter from API routes.

### Key Changes When `locale === 'he'`

**1. Brand Instructions**
```
// REPLACE:
"Channel these fictional Italian/Parisian houses: Caviale, Sessanta Nove..."

// WITH:
"השתמש במותגים אמיתיים הזמינים בטרמינל X ישראל:
Nike, Adidas, Mango, FOX, Castro, American Eagle, Calvin Klein,
Tommy Hilfiger, Lacoste, Guess, Champion, Fila, New Balance,
Renuar, Honigman, Golf, Comme Il Faut..."
```

**2. Price Format**
```
// REPLACE: "Price estimates in EUR (€). Example: €150, €500, €2000"
// WITH:    "הערכות מחיר בשקלים (₪). דוגמה: ₪149, ₪299, ₪549"
```

**3. Cultural Context**
```
"עיצוב לשוק הישראלי — סגנון רחוב תל אביבי,
התחשבות באקלים ים תיכוני, רגישות אופנתית מקומית"
```

**4. Output Language**
```
"החזר את כל שדות הטקסט (name, description, reason) בעברית"
```

**5. Sizing**
```
"Use Israeli/EU sizing conventions"
```

## Price Tiers (Israeli)

| Style | Price Range |
|-------|------------|
| Luxury Edition | ₪1,500–₪3,000+ |
| Contemporary | ₪200–₪800 |
| Trend Accent | ₪80–₪400 |

## Prompt Structure

The locale check wraps around the existing prompt builder:
```typescript
const brandSection = locale === 'he'
  ? getIsraeliBrandPrompt()
  : getFictionalBrandPrompt();  // existing code

const priceFormat = locale === 'he' ? '₪' : '€';
const outputLang = locale === 'he'
  ? 'Return ALL text in Hebrew (עברית)'
  : '';  // existing English default
```
