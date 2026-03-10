# 04 — AI Prompt Localization (BRAND-LOCKED)

## Goal
The Israeli clone keeps the **same prompt philosophy/ideology in English**
(so Gemini 2.5 Flash doesn't get confused). Only the AI's **output text**
comes back in Hebrew. The app/web renders everything RTL in Hebrew.

## Key Principle

```
PROMPT  → English (same style, same Camus/Sartre ideology, same structure)
OUTPUT  → Hebrew text fields (name, description, reason, comic_relief)
         English brand names in "designer" field (must match TX list exactly)
```

## ⚠️ CRITICAL: Brand Enforcement

The #1 rule: **no outside gear.** Every item must be from Terminal X.

The enforcement block is injected into EVERY prompt, written in clear English:

```
UNBREAKABLE RULE — BRAND RESTRICTION:
You may ONLY use brands from the approved list below. Do NOT suggest, invent,
or reference ANY brand not on this list. Every single item you suggest MUST be
purchasable on Terminal X Israel (terminalx.com). If you are unsure whether a
brand is on the list — do NOT use it.

APPROVED BRANDS (Terminal X Israel inventory):
47 Brand · Adidas · Aerie · Aldo · AllSaints · Alo Yoga · Alpha ·
Altra · American Eagle · Asics · Autry · Aviator Nation · ...
[full list from terminal-x.ts]

VIOLATIONS: Do NOT invent brand names. Do NOT suggest brands from outside this
list. Do NOT use fictional designer names. ONLY the brands listed above.

OUTPUT LANGUAGE: Return all user-facing text fields (name, description, reason,
comic_relief) in Hebrew. But the "designer" field must use the brand's English
name exactly as it appears in the approved list above.

CURRENCY: All price_estimate values must be in ₪ (ILS/NIS).
```

## Double Enforcement: Server-Side Validation

After the AI returns JSON, the server validates every brand:

```typescript
import { isBrandAllowed, getTerminalXSearchUrl } from '../mc_latest/brands/terminal-x';

for (const outfit of response.outfits) {
  for (const item of outfit.items) {
    if (item.designer && !isBrandAllowed(item.designer)) {
      item.designer = 'Terminal X';  // fallback to house brand
    }
    item.link = getTerminalXSearchUrl(`${item.designer} ${item.name}`);
  }
}
```

## What Stays the Same in the Prompt (English)

These sections from the international version carry over unchanged:

- **Gender detection** — "CRITICAL FIRST TASK: detect gender presentation"
- **Styling philosophy** — Camus/Sartre existential styling ideology
- **Outfit structure** — 3 looks (Premium, Contemporary, Trend)
- **Facial analysis** — emotion score, comic relief
- **Style DNA** — trait scores, brand affinities
- **JSON format** — same schema, same field names
- **Safety notes** — same age-appropriate guidelines

## What Changes in the Prompt (English instructions, different content)

### 1. Brand Section
```
// REPLACE fictional houses with:
"Channel real brands available on Terminal X Israel. For each item,
set the 'designer' field to one of the approved brands listed above.
Match brand DNA to outfit style:
- Premium Edition: Ralph Lauren, Calvin Klein, Tommy Hilfiger, Burberry, AllSaints
- Contemporary Classic: Mango, Banana Republic, Gant, Lacoste, Fred Perry
- Trend Accent: Nike, Adidas, Vans, Converse, FOX, Champion, Fila"
```

### 2. Price Format
```
"Price estimates in ₪ (ILS). Realistic Terminal X pricing:
- Premium items: ₪500–₪2,000
- Mid-range items: ₪150–₪500
- Budget items: ₪50–₪200"
```

### 3. Cultural Context
```
"Style for the Israeli market — Tel Aviv street style, Mediterranean
climate (hot summers, mild winters), local fashion sensibility.
Israel is beach-culture heavy — sandals, light fabrics, and swim-ready
accessories are relevant year-round."
```

### 4. Output Language
```
"Return all user-facing text fields (name, description, reason,
comic_relief) in Hebrew (עברית). The 'designer' field stays in English."
```

### 5. Sizing
```
"Use Israeli/EU sizing conventions."
```

## Price Tiers (Terminal X realistic)

| Style | International (€) | Israeli (₪) |
|-------|-------------------|-------------|
| Premium Edition | €5,000+ | ₪800–₪2,000 |
| Contemporary | €500–€2,000 | ₪200–₪600 |
| Trend Accent | €100–€500 | ₪80–₪350 |

Note: "Luxury Edition" → "Premium Edition" (מהדורת פרימיום) since
Terminal X's ceiling is Burberry/Versace accessories, not €5k couture.

## Summary

| Aspect | What language? |
|--------|---------------|
| Gemini prompt instructions | English |
| Styling philosophy/ideology | English (same as international) |
| Brand enforcement block | English |
| AI output: name, description, reason | Hebrew |
| AI output: designer field | English (brand name) |
| AI output: price_estimate | ₪ (ILS) |
| App UI rendering | Hebrew RTL |
