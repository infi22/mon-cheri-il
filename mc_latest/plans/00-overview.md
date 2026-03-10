# 00 — Architecture Overview

## Approach: EXACT CLONE in Hebrew

**This is NOT a locale toggle.** This is a separate Hebrew app — an exact clone
of the international Mon Cheri, but fully in Hebrew RTL with Terminal X URLs.

Same features, same flow, same design — just:
- **Hebrew UI** (right-to-left, all text in עברית)
- **Terminal X links** (instead of Google Shopping)
- **₪ pricing** (instead of €)
- **Israeli seasons** (Purim, Rosh Hashana, Bat Mitzvah — instead of July 4th, Cinco de Mayo)
- **Real brands** from Terminal X (instead of fictional designer houses)

## What This Means Technically

Every component, every service, every prompt gets a Hebrew version.
The app is `dir="rtl"` from the start — no toggle needed.

```
International Mon Cheri  →  English, LTR, fictional brands, Google Shopping
Israeli Mon Cheri (clone)→  Hebrew, RTL, real TX brands, Terminal X links
```

Two separate deployments. Shared codebase structure (clone & translate).

## Execution Order

1. **RTL foundation** — set `dir="rtl"`, add Heebo font, flip all CSS
2. **Translate all UI** — every string in every component → Hebrew
3. **Replace brands** — fictional houses → real Terminal X brands
4. **AI prompts in Hebrew** — Gemini outputs Hebrew text, uses real brands, ₪
5. **Terminal X links** — all shopping buttons → terminalx.com/search
6. **Israeli seasons** — replace American holidays with Israeli ones
7. **QA** — verify RTL renders correctly across all views

## Files to Modify (Every Single One)

Since this is a full clone, every file with user-facing text or shopping logic changes:

| File | What Changes |
|------|-------------|
| `index.html` | `dir="rtl"` `lang="he"`, Heebo font |
| `index.css` | RTL-aware CSS (logical properties) |
| `App.tsx` | All hardcoded strings → Hebrew |
| `components/*.tsx` | ALL components: Hebrew text, RTL layout |
| `server/geminiService.ts` | Hebrew prompts, real brands, ₪ |
| `server/trendService.ts` | Israeli trends + seasons |
| `services/geminiService.ts` | Terminal X URLs instead of Google Shopping |
| `services/trendService.ts` | Israeli trends + seasons |
| `services/achievementService.ts` | Hebrew achievement names |
| `services/storageService.ts` | Same keys, no change needed |
| `services/tokenService.ts` | Hebrew milestone messages |
| `types.ts` | New Israeli SeasonIds |

## Data Sources

- **Brands**: Curated from Terminal X (~42 brands) — see `mc_latest/brands/terminal-x.ts`
- **Hebrew strings**: Full translation draft — see `mc_latest/locales/he-strings.ts`
- **Israeli seasons**: 6 new events — see `mc_latest/locales/he-seasons.ts`
