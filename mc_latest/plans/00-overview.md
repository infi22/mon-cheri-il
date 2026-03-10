# 00 — Architecture Overview

## How International vs Israeli Branch Works

```
/?locale=en   →  International Mode
/?locale=he   →  Israeli Mode (Terminal X)
```

| Aspect | International | Israeli |
|--------|--------------|---------|
| Language | English | Hebrew (RTL) |
| Brands | Fictional (Caviale, Dolce & Banana…) | Real (Nike, FOX, Castro, Mango…) |
| Shopping | Google Shopping | terminalx.com |
| Currency | € EUR | ₪ ILS |
| Seasons | July 4th, Cinco de Mayo, Prom… | Purim, Yom Ha'atzmaut, Bat Mitzvah… |
| AI output | English text | Hebrew text |
| Font | Playfair Display + Inter | Playfair Display + Heebo |

## What's Shared (90% of the app)

- Camera / photo upload
- Gemini AI engine (same model, different prompts)
- Style DNA system
- Achievements & tokens
- Saved looks (localStorage)
- Premium / free tier
- Image visualization
- Core component structure

## Execution Order

1. i18n infrastructure → foundation
2. RTL layout → Hebrew requirement
3. Brand system → data layer
4. AI prompt localization → Hebrew + real brands
5. Terminal X links → shopping
6. Locale toggle UI → user switch
7. Israeli seasons → cultural content

## File Changes Summary

| File | Action |
|------|--------|
| `services/i18nService.ts` | CREATE |
| `locales/en.ts` | CREATE |
| `locales/he.ts` | CREATE |
| `services/brandService.ts` | CREATE |
| `index.css` | MODIFY — RTL, Hebrew fonts |
| `index.html` | MODIFY — dir attribute, Heebo font |
| `App.tsx` | MODIFY — locale context |
| `components/Header.tsx` | MODIFY — locale toggle |
| `components/OutfitCard.tsx` | MODIFY — TX links, ₪ |
| `components/LandingScreen.tsx` | MODIFY — Hebrew text |
| `components/SeasonalCollectionsPage.tsx` | MODIFY — IL seasons |
| `server/geminiService.ts` | MODIFY — locale-aware prompts |
| `server/index.ts` | MODIFY — accept locale param |
| `services/geminiService.ts` | MODIFY — pass locale, TX links |
| `services/trendService.ts` | MODIFY — IL trends |
| `types.ts` | MODIFY — new SeasonIds, Locale type |
