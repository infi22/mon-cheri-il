# 05 — Terminal X Shopping Links

## Goal
Replace Google Shopping links with Terminal X links when locale is Hebrew.

## Link Strategy

```typescript
function getShoppingLink(item: OutfitItem, locale: Locale): string {
  if (locale === 'he') {
    // Terminal X search
    const query = `${item.designer} ${item.name}`;
    return `https://www.terminalx.com/search?q=${encodeURIComponent(query)}`;
  }
  // International: Google Shopping (existing)
  return `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
    `${item.name} ${item.color}`
  )}`;
}
```

## Why Search Links, Not Direct Product Links

- Terminal X blocks scraping (403 response)
- Product URLs change frequently
- Search links always work and show current inventory
- Users land on relevant results page with real prices

## UI Changes

### `components/OutfitCard.tsx`

```tsx
// Button text
locale === 'he' ? 'קנו בטרמינל X' : 'Shop This Look'

// Button opens Terminal X in new tab
<a href={getShoppingLink(item, locale)} target="_blank" rel="noopener">
```

### Shopping Icon
- International: generic shopping bag icon
- Israeli: can add Terminal X logo/branding (optional)

## Terminal X URL Patterns

```
Search:     https://www.terminalx.com/search?q=nike+shoes
Brand page: https://www.terminalx.com/brands/nike
Category:   https://www.terminalx.com/women/shoes
Sale:       https://www.terminalx.com/sale
```

The search URL is the most reliable — always returns results.
