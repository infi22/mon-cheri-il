# 02 — RTL Layout Support

## Goal
Make the entire UI render correctly in right-to-left for Hebrew.

## HTML Direction

```html
<!-- Set dynamically on locale change -->
<html lang="he" dir="rtl">
```

## Hebrew Font

Add **Heebo** from Google Fonts (clean, modern, Hebrew-optimized):

```html
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700&display=swap" rel="stylesheet">
```

Font stack for Hebrew:
```css
[dir="rtl"] body {
  font-family: 'Heebo', 'Inter', sans-serif;
}
[dir="rtl"] .font-serif {
  font-family: 'Heebo', serif;
}
```

## CSS Strategy: Logical Properties

Replace all physical `left/right` with logical equivalents:

| Physical | Logical |
|----------|---------|
| `margin-left` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` |
| `padding-left` | `padding-inline-start` |
| `padding-right` | `padding-inline-end` |
| `text-align: left` | `text-align: start` |
| `text-align: right` | `text-align: end` |
| `left: 0` | `inset-inline-start: 0` |
| `right: 0` | `inset-inline-end: 0` |
| `border-left` | `border-inline-start` |

## Tailwind RTL Classes

Use `rtl:` prefix where needed:
```html
<div class="ml-4 rtl:ml-0 rtl:mr-4">
```

Or better — switch to logical Tailwind classes:
```html
<div class="ms-4">  <!-- margin-inline-start -->
```

## Components That Need RTL Attention

- `Header.tsx` — logo left→right, toggle right→left
- `OutfitCard.tsx` — text alignment, icon positions
- `LandingScreen.tsx` — hero layout direction
- `SeasonalCollectionsPage.tsx` — grid flow
- `SavedLooksModal.tsx` — close button position
- `PremiumDashboard.tsx` — progress bars direction
