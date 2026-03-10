# 06 — Locale Toggle UI

## Goal
Let users switch between English and Hebrew with a clean toggle.

## Design

```
┌──────────────────────────────────────────┐
│  Mon Chéri            [ EN | עב ]   ♡ 3 │
└──────────────────────────────────────────┘
```

- Small pill-shaped toggle in the header
- Active locale is highlighted
- Position: top-right in LTR, top-left in RTL (auto-flips)

## Implementation

### `components/Header.tsx`

```tsx
<button
  onClick={() => setLocale(locale === 'en' ? 'he' : 'en')}
  className="flex items-center gap-1 text-xs border rounded-full px-2 py-1"
>
  <span className={locale === 'en' ? 'font-bold' : 'opacity-50'}>EN</span>
  <span className="opacity-30">|</span>
  <span className={locale === 'he' ? 'font-bold' : 'opacity-50'}>עב</span>
</button>
```

### `App.tsx`

```tsx
// Locale context wraps the app
const [locale, setLocale] = useState<Locale>(detectLocale());

useEffect(() => {
  document.documentElement.dir = locale === 'he' ? 'rtl' : 'ltr';
  document.documentElement.lang = locale;
  localStorage.setItem('moncheri-locale', locale);
}, [locale]);
```

## First Visit Behavior

1. Check `localStorage('moncheri-locale')` — if exists, use it
2. Check `navigator.language` — if starts with `he`, default to Hebrew
3. Otherwise default to English

## What Switching Preserves

- Saved looks (localStorage, locale-independent)
- Style DNA profile
- Achievement progress
- Token balance
- Premium status

## What Switching Changes

- All UI text
- Page direction (LTR ↔ RTL)
- Brand universe (fictional ↔ real)
- Shopping links (Google ↔ Terminal X)
- Currency (€ ↔ ₪)
- Available seasonal events
