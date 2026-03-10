# 04 — AI Prompts (BRAND-LOCKED to Terminal X)

## Architecture: Mother vs Kid

```
Mon Chéri (mother app)     →  The engine. English prompts. Worldwide data.
Israeli Clone (this kid)   →  SAME engine. SAME English prompts.
                              BUT: brand list swapped to Terminal X ONLY.
                              User-facing output rendered in Hebrew RTL.
```

**The engine is identical.** Same Gemini 2.5 Flash. Same prompt ideology.
Same Camus/Sartre philosophy. Same JSON schema. Same everything.

Two differences only:
1. **Brand list**: fictional houses → Terminal X verified brands
2. **User-facing text**: AI returns Hebrew in output fields so the UI can display it

The engine itself NEVER runs in Hebrew. It runs in English, same as the mother app.

## What Is "The Engine" (unchanged, English)

Everything inside `server/geminiService.ts` stays English:

- Gender detection logic
- Styling philosophy / existential ideology
- Outfit structure (3 looks)
- Facial analysis (emotion score 0-10)
- Comic relief generation
- Style DNA trait scoring
- JSON output schema & field names
- Safety notes (age-appropriate)
- Cinema Couture era prompts
- Seasonal collection prompts
- Critique / rating logic
- Image visualization prompts

**None of this changes language.** It's all English prompt engineering.

## What Changes (2 things only)

### Change 1: Brand List Swap

The mother app has this in the prompt:
```
"Channel these fictional Italian/Parisian houses:
Caviale, Sessanta Nove, Vanità, Oro Serpente, Dolce & Banana,
Casa Medusa, Deux Cé, Rive Gauche, La Ligne..."
```

The Israeli kid replaces ONLY this section with:
```
"Channel real brands available on Terminal X Israel.
For each item, set the 'designer' field to one of these approved brands.

APPROVED BRANDS (Terminal X Israel — the ONLY source):
47 Brand · Adidas · Aerie · Aldo · AllSaints · Alo Yoga · ...
[full list injected from terminal-x.ts BRAND_ENFORCEMENT_PROMPT]

Match brand DNA to outfit style:
- Premium Edition: Ralph Lauren, Calvin Klein, Tommy Hilfiger, Burberry, AllSaints
- Contemporary Classic: Mango, Banana Republic, Gant, Lacoste, Fred Perry
- Trend Accent: Nike, Adidas, Vans, Converse, FOX, Champion, Fila

You may NOT use any brand outside this list. No exceptions.
No fictional brands. No worldwide brands not on Terminal X.
If unsure — use Terminal X (house brand) as fallback."
```

### Change 2: Output Language Instruction

One extra line appended to the prompt:
```
"Return all user-facing text fields (name, description, reason,
comic_relief) in Hebrew (עברית). The 'designer' field stays in
English exactly as listed in the approved brands above.
Price estimates in ₪ (ILS). Examples: ₪149, ₪299, ₪549."
```

That's it. The engine doesn't know or care it's "Israeli" — it just
gets a different brand list and one output-language instruction.

## Data Flow

```
┌─────────────────────────────────────────────────────┐
│  SERVER (English engine — identical to mother app)  │
│                                                     │
│  1. Receive photo + metadata from client            │
│  2. Build prompt (English, same ideology)            │
│  3. Swap brand section → Terminal X list only        │
│  4. Append "output in Hebrew, prices in ₪"          │
│  5. Send to Gemini 2.5 Flash                        │
│  6. Receive JSON response                           │
│  7. VALIDATE: check every designer against          │
│     ALLOWED_BRAND_NAMES — reject outsiders          │
│  8. Force all links → terminalx.com/search?q=...   │
│  9. Return to client                                │
└─────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────┐
│  CLIENT (Hebrew RTL wrapper — what user sees)       │
│                                                     │
│  - dir="rtl", lang="he"                             │
│  - All UI labels in Hebrew                          │
│  - Displays Hebrew text from AI output fields       │
│  - Shopping buttons → Terminal X links              │
│  - Prices shown in ₪                                │
│  - Israeli seasonal events                          │
└─────────────────────────────────────────────────────┘
```

## Server-Side Brand Validation (safety net)

Even if Gemini slips and suggests an outside brand, the server catches it:

```typescript
import { isBrandAllowed, getTerminalXSearchUrl } from '../mc_latest/brands/terminal-x';

// Post-process every AI response
for (const outfit of response.outfits) {
  for (const item of outfit.items) {
    if (item.designer && !isBrandAllowed(item.designer)) {
      item.designer = 'Terminal X';  // fallback to house brand
    }
    item.link = getTerminalXSearchUrl(`${item.designer} ${item.name}`);
  }
}
```

## Price Tiers (Terminal X realistic)

| Style | Mother App (€) | Israeli Kid (₪) |
|-------|---------------|-----------------|
| Premium Edition | €5,000+ | ₪800–₪2,000 |
| Contemporary | €500–€2,000 | ₪200–₪600 |
| Trend Accent | €100–€500 | ₪80–₪350 |

## Summary: What's English, What's Hebrew

| Layer | Language | Notes |
|-------|----------|-------|
| Gemini prompt (the engine) | **English** | Identical to mother app |
| Styling philosophy | **English** | Same Camus/Sartre ideology |
| Brand enforcement block | **English** | Terminal X list only |
| JSON schema / field names | **English** | Same as mother app |
| AI output: `designer` | **English** | Brand name from TX list |
| AI output: `name`, `description`, `reason` | **Hebrew** | For user display |
| AI output: `price_estimate` | **₪** | ILS currency |
| Client UI: labels, buttons, headings | **Hebrew** | RTL wrapper |
| Shopping links | **terminalx.com** | Not Google Shopping |
