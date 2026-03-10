# 04 — AI Prompt Localization (BRAND-LOCKED)

## Goal
The Israeli clone's AI prompts MUST:
- Output Hebrew text
- Use ONLY brands verified on Terminal X (see `mc_latest/brands/terminal-x.ts`)
- Use ₪ pricing
- **NEVER suggest a brand that isn't sold on terminalx.com**

## ⚠️ CRITICAL: Brand Enforcement

The #1 rule of the Israeli clone: **no outside gear.**

Every outfit item the AI generates must come from a brand in the
`TERMINAL_X_BRANDS` array. The prompt includes a hard enforcement block:

```
⚠️ חוק בלתי ניתן לשבירה: השתמש אך ורק במותגים הבאים.
אסור להציע מותג שלא ברשימה.
כל פריט חייב להיות ניתן לרכישה באתר Terminal X ישראל.

מותגים מאושרים:
47 Brand · Adidas · Aerie · Aldo · AllSaints · Alo Yoga · Alpha ·
Altra · American Eagle · Asics · Autry · Aviator Nation · Banana
Republic · Benetton · Billabong · Bimba Y Lola · Birkenstock ·
Blundstone · Brooks · Burberry · Calvin Klein · Carhartt WIP ·
Champion · Clarks · Columbia · Converse · Crocs · Cruyff · Desigual ·
Diadora · Dickies · Dior · DKNY · Dolce & Gabbana · Dr. Martens ·
Eastpak · Fendi · Fila · Fossil · FOX · FOX Home · Fred Perry ·
Gant · Gap · Goorin Bros · Gottex · Guess · Hackett London ·
Havaianas · Helly Hansen · Herschel · Hey Dude · Hoka · Hugo ·
Hunter · Jack & Jones · JanSport · Jordan · Kipling · Lacoste ·
Laline · Lee · Levi's · Mango · Michael Kors · Minene · Nautica ·
New Balance · New Era · Nike · Noisy May · Oakley · Old Navy ·
On Running · O'Neill · ONLY · Palladium · Pepe Jeans · Prada ·
Puma · Quiksilver · Ralph Lauren · Saucony · Shilav · Terminal X ·
Terminal X Kids · The Children's Place · The North Face · Timberland ·
Tommy Hilfiger · Tory Burch · UGG · Under Armour · Uniqlo ·
Valentino · Vans · Veja · Vero Moda · Versace · Volcom · Wrangler ·
Yanga · Yves Saint Laurent · Zadig & Voltaire

🚫 אל תמציא מותגים. אל תציע מותגים מבחוץ. רק מהרשימה למעלה.
```

## Double Enforcement: Server-Side Validation

After the AI returns its JSON response, the server validates:

```typescript
import { isBrandAllowed } from '../mc_latest/brands/terminal-x';

// Post-process AI response
for (const outfit of response.outfits) {
  for (const item of outfit.items) {
    if (item.designer && !isBrandAllowed(item.designer)) {
      // Replace with closest Terminal X alternative or remove designer
      item.designer = findClosestAllowedBrand(item.designer) ?? 'Terminal X';
    }
    // Force all shopping links to Terminal X
    item.link = getTerminalXSearchUrl(`${item.designer} ${item.name}`);
  }
}
```

## Prompt Modifications

**1. Brand instructions (replaces fictional houses)**
```
השתמש אך ורק במותגים הזמינים בטרמינל X ישראל.
לכל פריט — ציין את שם המותג בשדה "designer".
```

**2. Price format**
```
הערכות מחיר בשקלים (₪). דוגמה: ₪149, ₪299, ₪549
```

**3. Cultural context**
```
עיצוב לשוק הישראלי — סגנון רחוב תל אביבי,
התחשבות באקלים ים תיכוני, רגישות אופנתית מקומית
```

**4. Output language**
```
החזר את כל שדות הטקסט (name, description, reason) בעברית
```

**5. Sizing**
```
מידות לפי תקן ישראלי/אירופי
```

## Price Tiers (Terminal X realistic)

| Style | Price Range |
|-------|------------|
| Premium Edition (מהדורת פרימיום) | ₪800–₪2,000+ |
| Contemporary (קלאסי עכשווי) | ₪200–₪600 |
| Trend Accent (מגמה) | ₪80–₪350 |

Note: "Luxury Edition" becomes "Premium Edition" (מהדורת פרימיום)
since Terminal X doesn't carry ₪5,000+ haute couture — the most
expensive items are Ralph Lauren, Burberry, Versace at ₪800–₪2,000.
