# 03 — Brand System (Real vs Fictional)

## Goal
When locale is Hebrew, use real brands from Terminal X instead of fictional designer houses.

## New File: `services/brandService.ts`

```typescript
interface Brand {
  name: string;
  nameHe: string;
  categories: string[];
  terminalXSlug: string;
  priceRange: 'budget' | 'mid' | 'premium' | 'luxury';
  gender: ('men' | 'women' | 'kids')[];
}

getBrands(locale: Locale): Brand[]
getBrandsByCategory(locale: Locale, category: string): Brand[]
getBrandPromptList(locale: Locale): string  // formatted for AI prompt
```

## Logic

```typescript
if (locale === 'en') {
  // Return fictional brand universe (Caviale, Dolce & Banana, etc.)
  // These already exist in server/geminiService.ts
}
if (locale === 'he') {
  // Return curated real brands from Terminal X
  // See mc_latest/brands/terminal-x.ts for full list
}
```

## Why Curated, Not Scraped

- Terminal X blocks scraping (returns 403)
- 300+ brands is too many — we curate ~50 relevant ones
- Focus on kids/teens (Mon Cheri's core audience: ages 4-17)
- Manual updates when Terminal X adds major brands

## Brand Categories for AI Prompts

The AI needs to know which brands to suggest per outfit style:

| Outfit Style | Brand Tier |
|-------------|-----------|
| Luxury Edition (מהדורת יוקרה) | Calvin Klein, Tommy Hilfiger, Lacoste |
| Contemporary (קלאסי עכשווי) | Mango, American Eagle, Guess |
| Trend Accent (מגמה) | Nike, Adidas, Champion, FOX |
