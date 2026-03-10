# MC Latest — Israeli Branch (Terminal X)

This folder contains all planning, brand data, and locale files
for the Mon Cheri Israeli branch powered by Terminal X.

## Folder Structure

```
mc_latest/
├── README.md              ← You are here
├── plans/
│   ├── 00-overview.md     ← Architecture: how IL vs International split works
│   ├── 01-i18n.md         ← i18n infrastructure plan
│   ├── 02-rtl.md          ← RTL layout plan
│   ├── 03-brands.md       ← Brand system (real vs fictional)
│   ├── 04-ai-prompts.md   ← AI prompt localization
│   ├── 05-terminal-x.md   ← Terminal X shopping link integration
│   ├── 06-locale-ui.md    ← Locale toggle UI
│   └── 07-seasons.md      ← Israeli seasonal events
├── brands/
│   └── terminal-x.ts      ← Curated brand registry for Terminal X
└── locales/
    ├── he-strings.ts       ← Hebrew UI strings (draft)
    └── he-seasons.ts       ← Hebrew season/event names
```

## Key Principle

**One codebase, two modes.** A locale toggle (`EN` / `עב`) switches between:
- International: English, fictional brands, Google Shopping, €
- Israeli: Hebrew RTL, real Terminal X brands, terminalx.com links, ₪
