# MonChéri Elite Fashion — Complete Technical & Product Analysis

## Executive Summary

MonChéri Elite Fashion is a browser-based AI fashion stylist that takes a photo of a person, analyzes their age, body type, and facial expression, then generates complete designer outfit recommendations with real-time AI-powered "try-on" visualization. Built on React 19 + Vite + TypeScript with Google Gemini as the sole AI backend (text via gemini-2.5-flash, image editing via gemini-2.5-flash-image). The app includes a freemium monetization model, 15 seasonal/event collections, a hidden trend system, an achievement/gamification layer, and a quote-generating fashion philosopher persona.

**Codebase**: ~4,872 lines of TypeScript/TSX across 32 source files (24 components, 5 services, 3 config files). Zero external UI libraries — all styling via Tailwind CDN + custom CSS animations.

---

## 1. Architecture Overview

### Tech Stack
| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | React 19.2 | Latest with concurrent features |
| Build | Vite 6.4.1 | Dev + production builds |
| Language | TypeScript 5.8 | Strict-ish config |
| Styling | Tailwind CSS (CDN) | Not compiled — loaded via `<script>` tag at runtime |
| AI Text | Gemini 2.5 Flash | Outfit suggestions, variations, events, quotes |
| AI Image | Gemini 2.5 Flash Image | Virtual try-on / outfit visualization |
| State | React useState (local) | No external state library |
| Persistence | localStorage | Saved looks, premium status, achievements, run count |
| Auth | None | Premium is a localStorage flag |
| Hosting | Designed for Google AI Studio / Vite preview | Import maps point to aistudiocdn.com |

### File Structure
```
App.tsx (910 lines)          — Root component, all state, all handlers
types.ts (55 lines)          — Data models: Outfit, OutfitItem, FacialAnalysis, etc.
index.html (252 lines)       — Tailwind CDN, fonts, animations, import maps

services/
  geminiService.ts (699)     — All Gemini API calls (7 functions)
  storageService.ts (109)    — localStorage CRUD for looks, premium, viz limits
  trendService.ts (188)      — Static runway trend data (2025-2026)
  achievementService.ts (225)— Gamification: progress tracking, achievement unlocks
  notificationService.ts (128)— Browser push notification wrapper
  tokenService.ts (109)      — Legacy token system (partially deprecated)

components/ (24 files, 2,478 lines total)
  OutfitCard.tsx (526)       — The heaviest component: outfit display, viz, share, save
  SeasonalCollectionsPage.tsx (221) — Event/season selection grid
  SeasonalOutfitViewer.tsx (177) — Full-page seasonal outfit carousel
  LandingScreen.tsx (147)    — Landing page with upload, camera, demo
  LoadingSpinner.tsx (136)   — Animated loading with rotating fashion quotes
  TrendingNow.tsx (134)      — Trending silhouette carousel (premium feature)
  CameraCapture.tsx (134)    — Webcam capture via getUserMedia
  PremiumModal.tsx (124)     — Upgrade prompt modal
  StyleNotification.tsx (116)— Achievement toast notifications
  TokenDisplay.tsx (117)     — Legacy token counter (not actively used in main flow)
  QuoteDisplay.tsx (108)     — AI-generated existential fashion quote widget
  Header.tsx (89)            — Top nav with theme toggle + saved looks
  VizProgressBar.tsx (74)    — Visualization progress indicator (bottom pill)
  SavedLooksModal.tsx (74)   — Saved looks gallery modal
  ImageModal.tsx (58)        — Fullscreen image lightbox
  StyleDetailsForm.tsx (46)  — Photo preview + "Style Me" button
  CommentaryBox.tsx (39)     — AI narrator commentary display
  ComicReliefToast.tsx (37)  — Funny toast for kid expression couture
  Toast.tsx (37)             — Generic toast notification
  Banner.tsx (34)            — Full-width event banner
  GlossyLipsIcon.tsx (21)   — SVG lip icon (brand mark)
  EventDisplay.tsx (0)       — Empty file (unused)
  ImageEditor.tsx (0)        — Empty file (unused)
  Uploader.tsx (0)           — Empty file (unused)
```

---

## 2. Core User Flow

### Phase 0: Landing
1. User sees dark navy landing screen with MonChéri branding, glossy lip icon
2. Three entry points: **Upload Photo**, **Use Camera**, **Try Demo Look**
3. Demo alternates 50/50 between a female model (model.jpg) and male model (man.png)
4. Random chic subtitle rotates on each visit

### Phase 1: Style Generation ("Style Me")
1. User uploads/captures photo → base64 encoded
2. Photo sent to Gemini 2.5 Flash with a massive prompt (~3,000 words) that instructs:
   - Age estimation from the photo
   - Body measurement estimation for size recommendations
   - 3 outfit generation (Luxury Edition, Contemporary Classic, Trend Accent)
   - 4th "Future Forward" outfit unlocked after 5 runs (hidden loyalty reward)
   - 5th "Expression Couture" outfit if child detected with strong emotion (score >= 7)
   - Facial expression analysis (0-10 scale) with comic relief for parents
   - Real trend integration from trendService (current runway season data)
   - Existential-philosophical writing style for outfit descriptions
   - Shopping links from real retailers (Net-a-Porter, SSENSE, Farfetch)
   - Size estimation per item (US/EU dual sizing)
   - MonChéri Badge per outfit (philosophical achievement title)
3. Text results display immediately (loading spinner dismissed)
4. Image visualizations start generating in background via Gemini 2.5 Flash Image
5. VizProgressBar shows progress at bottom of screen
6. Each visualization replaces the person's clothes in their original photo

### Phase 2: Refinement
1. User selects an aesthetic from the carousel
2. App generates 2 variations (avant-garde + refined streetwear)
3. Variations auto-visualize in background
4. User can save any look, share (Web Share API), or view fullscreen

### Phase 3: Seasonal Collections (Premium)
1. 15 event/season categories: Valentine's, Spring, Summer, Halloween, Winter, NYE, Wedding, Bachelor, Cinco de Mayo, July 4th, Prom, Birthday, Graduation, Baby Shower, Festival
2. Each has a unique prompt, style name, color palette, and designer references
3. Wedding & Bachelor generate 3 looks (Ceremony/Reception/After-Party), others generate 2
4. Full-page viewer with themed gradient backgrounds and ambient effects

### Auxiliary Features
- **TrendingNow**: Auto-rotating runway trend carousel (current season). Premium users can generate outfits from specific trends.
- **QuoteDisplay**: AI-generated existential fashion quote via "Le Mot" persona (temperature 1.2)
- **Achievement System**: Hidden gamification with bronze/silver/gold/platinum tiers (Style Awakening, Curator's Eye, Runway Regular, Style Icon, etc.)
- **Event System**: Every 3rd user action, AI generates contextual narrator commentary/toasts/banners
- **Theme System**: 5 themes (light, dark, sunset, ocean, synthwave) with full CSS transitions
- **Push Notifications**: Browser notifications for achievements

---

## 3. AI Integration Deep Dive

### Models Used
| Model | Purpose | Temperature | Grounding |
|-------|---------|-------------|-----------|
| gemini-2.5-flash | Main suggestions | 0.7 | Google Search |
| gemini-2.5-flash | Variations | 0.7 | None |
| gemini-2.5-flash | Trend outfits | 0.8 | None |
| gemini-2.5-flash | Seasonal outfits | 0.8 | None |
| gemini-2.5-flash | Event commentary | default | None |
| gemini-2.5-flash | Fashion quotes | 1.2 | None |
| gemini-2.5-flash-image | Virtual try-on | N/A | N/A |

### API Call Count Per Full Session
A premium user doing a full exploration generates approximately:
- 1 call for main suggestions
- 3-4 calls for auto-visualization (image editing)
- 1 call for fashion quote
- 1 call for variations
- 1-2 calls for variation visualization
- 2-3 calls for seasonal outfits
- 2-3 calls for seasonal visualization
- ~3 event calls (every 3rd action)
- **Total: ~15-20 Gemini API calls per full session**

### Prompt Engineering Highlights
- Main prompt is ~3,000 words with detailed JSON schema
- Uses existential/philosophical writer persona ("Write like Camus reviewed fashion")
- Trend data injected dynamically from trendService based on current date
- Expression Couture has conditional logic (only triggers for kids with strong emotions)
- Retry logic on variations (try once, retry on parse failure)
- JSON extraction uses regex to strip markdown code fences: `/```(?:json)?\s*([\s\S]+?)\s*```/`

### Image Editing Prompts
- Explicit "Do NOT add any text, labels, watermarks, or badges to the image" instruction
- Badge text stripped from reason before passing to image model
- Each prompt includes age, style, item list with colors, and vibe description
- Seasonal prompts include style-specific hints (e.g., "Bold, dramatic high-fashion Halloween costume look")

---

## 4. Data Models

### OutfitItem
```typescript
{
  category: "top" | "bottom" | "shoes" | "accessory"
  name: string           // "Oversized Wool Blazer"
  color: string          // "Charcoal Grey"
  size_hint: string      // "US M / EU 48"
  price_estimate: number // 1200
  designer?: string      // "Balenciaga"
  description?: string   // "Relaxed-fit double-breasted blazer"
  link?: string          // Shopping URL
}
```

### Outfit
```typescript
{
  name: string           // "Midnight Architecture"
  style: string          // "Luxury Edition" | "Contemporary Classic" | etc.
  items: OutfitItem[]    // 4+ items per outfit
  reason: string         // Philosophical styling note
  badge?: string         // "Prophet of the Seam — speaks truth through thread"
  search_terms: string[] // For potential future search integration
}
```

### Styles Generated
- **Core 3**: Luxury Edition, Contemporary Classic, Trend Accent
- **Hidden**: Future Forward (unlocked after 5 runs)
- **Conditional**: Expression Couture (kids with strong emotions)
- **Seasonal (15)**: Halloween Couture, Winter Éclat, Valentine's Romance, Spring Bloom, Summer Radiance, NYE Glamour, Wedding Couture, Bachelor Bash, Cinco Fiesta, Stars & Stripes Luxe, Prom Royalty, Birthday Icon, Magna Cum Drip, Bloom & Bump, Festival Fever

---

## 5. Monetization / Premium Model

### Free Tier
- 3 total "Style Me" runs (lifetime, stored in localStorage)
- 1 visualization per session
- Phase 1 only (no seasonal collections, no trend-based generation)

### Premium Tier
- Unlimited runs
- All visualizations auto-generated
- Seasonal collections access (15 events)
- Trend-based outfit generation
- Currently a demo toggle (localStorage flag, no real payment)

### DEV_MODE Bypass
- On localhost/127.0.0.1, all limits are bypassed automatically
- `isPremiumUser()` returns true, `hasReachedFreeLimit()` returns false, `canVisualize()` returns true

---

## 6. State Management Analysis

### All State Lives in App.tsx
The root component manages 20+ useState hooks:
- `imageFile`, `imageBase64`, `previewUrl` — Photo data
- `loading` — Main loading spinner
- `suggestionsData` — AI response (outfits + metadata)
- `selectedOutfit` — Phase 2 selection
- `finalVariations` — Phase 2 variations
- `variationLoading`, `variationError` — Variation state
- `visualizedImages` — Record<outfitName, base64ImageUrl>
- `vizTotal`, `vizDone` — Background visualization progress
- `fullscreenImage` — Lightbox state
- `savedLooks` — Persisted saved outfits
- `displayedOutfits`, `currentOutfitIndex` — Carousel navigation
- `isSeasonalView`, `currentSeason`, `seasonalOutfits` — Seasonal mode
- `showSeasonalLanding` — Seasonal landing page toggle
- `trendLoading` — Trend generation loading
- `currentAchievement` — Active achievement notification
- `eventData` — AI narrator event (toast/banner/commentary)
- `comicReliefMessage` — Expression couture toast
- `theme` — Current visual theme
- `actionCount` — Event system counter

### Props Drilling
State flows down through props to child components. No Context API or state management library used. The deepest prop chain is:
```
App → SeasonalOutfitViewer → OutfitCard → (internal visualization logic)
```

### Key Observation
App.tsx at 910 lines is the single largest file and acts as both state manager and orchestrator for all async operations (7+ async handlers). This is the main architectural bottleneck — all logic, all state, all side effects live here.

---

## 7. Identified Issues & Technical Debt

### Critical
1. **API Key Exposure**: `process.env.API_KEY` is used client-side. In the Vite build, this gets bundled into JavaScript. Anyone can extract the Gemini API key from browser DevTools. This is acceptable for a demo but would be a security vulnerability in production.

2. **No Server Component**: All AI calls happen client-side. There's no backend to protect API keys, rate-limit users, or validate requests. A malicious user could bypass all limits by modifying localStorage.

3. **Premium Security is Fake**: Premium status is a `localStorage.setItem('moncheri-premium', 'true')`. Any user can unlock premium via browser console. This is intentional for demo purposes but would need server-side validation for real monetization.

### High Priority
4. **TrendingNow Shows Stale Data for FW26**: The `getCurrentSeason()` function returns 'FW26' (February 2026), but `TRENDING_SILHOUETTES_2025_2026` only has data for SS25, FW25, SS26, and 'all'. The filter returns only "Quiet Luxury" (season: 'all'), showing a single trend on repeat. Needs FW26 trend data or fallback logic.

5. **Three Empty Component Files**: `EventDisplay.tsx`, `ImageEditor.tsx`, and `Uploader.tsx` are 0 bytes — dead files that should be removed.

6. **Legacy Token System**: `tokenService.ts` (109 lines) and `TokenDisplay.tsx` (117 lines) exist but appear to be a deprecated engagement system replaced by the achievement service. They're still importable but not wired into the main flow.

7. **No Error Boundary**: If any component throws during render, the entire app crashes with a white screen. React Error Boundaries would prevent this.

### Medium Priority
8. **App.tsx God Component**: 910 lines with 20+ state variables and 7+ async handlers. Should be decomposed into custom hooks (useOutfitGeneration, useVisualization, useSeasonalCollection, etc.).

9. **Tailwind via CDN**: The `<script src="https://cdn.tailwindcss.com">` approach means Tailwind is loaded at runtime, not compiled. This adds ~300KB+ to initial load and prevents tree-shaking. Production should use PostCSS-compiled Tailwind.

10. **Import Maps from aistudiocdn.com**: React and GenAI SDK are loaded via import maps from Google's AI Studio CDN. This works in AI Studio but would need adjustment for independent hosting.

11. **No Image Compression**: Photos are base64-encoded at full resolution and sent to Gemini. A 4K phone photo could be 5-10MB in base64. No client-side resizing occurs.

12. **Visualization Race Condition**: If a user navigates away from the main view while visualizations are running in background, the `setVizDone` and `handleVisualizeComplete` callbacks still fire, updating state on an unmounted conceptual view. React handles this gracefully (no crash), but it wastes API calls.

### Low Priority
13. **localStorage Quota**: Saved looks include full outfit JSON + base64 visualized images. A handful of saved looks with visualizations could exceed the 5-10MB localStorage limit, causing silent failures.

14. **No Accessibility Audit**: While there are some aria-labels, the app lacks comprehensive keyboard navigation, screen reader support, and WCAG compliance. The color contrast on some gold-on-dark-background text may not meet AA standards.

15. **No Analytics/Telemetry**: Beyond the in-app achievement system, there's no tracking of user behavior, API errors, or performance metrics.

16. **Hardcoded Retry Logic**: Only `getOutfitVariations` has retry logic (try once, retry on failure). Other API calls fail without retry.

---

## 8. Performance Profile

### Initial Load
- Tailwind CDN: ~300KB (blocking)
- Google Fonts: 3 font families (Cormorant Garamond, Inter, Playfair Display)
- React + ReactDOM via import map: ~45KB
- App bundle: ~594KB gzipped to ~152KB
- **Total estimated: ~600KB+ initial load**

### API Latency
- Text suggestions: ~3-8 seconds (Gemini 2.5 Flash with grounding)
- Image visualization: ~10-30 seconds per image (Gemini 2.5 Flash Image)
- Fashion quote: ~2-4 seconds
- Event commentary: ~2-3 seconds

### Key Performance Decision
The app now shows text results immediately and runs visualizations in background. This was a recent change — previously, the loading spinner waited for ALL visualizations to complete (30-60+ seconds of spinner).

---

## 9. UX Design Analysis

### Strengths
- **Luxury Aesthetic**: The dark navy landing, gold accents, serif fonts, and philosophical copy create a genuine luxury brand feel
- **Progressive Disclosure**: Landing → Photo → Suggestions → Selection → Variations is a well-structured funnel
- **Delight Moments**: Rotating fashion quotes during loading, achievement notifications, comic relief for kids, existential outfit descriptions
- **5 Visual Themes**: Light, dark, sunset, ocean, synthwave give personalization depth
- **Seasonal Collections**: 15 event types with unique prompts, color palettes, and themed UIs (gradient backgrounds, ambient effects)
- **Demo Mode**: Instant try-with-demo removes the friction of uploading a photo
- **VizProgressBar**: The new patience indicator solves the "is it stuck?" problem elegantly

### Weaknesses
- **No Onboarding**: New users get no explanation of what to expect, how long it takes, or what features exist
- **Mobile Navigation**: The carousel with small arrow buttons may be hard to tap on small screens. No swipe gesture support despite the copy mentioning "swipe gestures"
- **No Loading Skeletons**: When transitioning between views, there are abrupt show/hide switches rather than smooth transitions
- **Quote Display Calls API on Every Mount**: The QuoteDisplay component fires a Gemini API call every time it mounts, adding unnecessary cost
- **Seasonal Landing Has No Preview**: Users choose a season blindly without seeing what kind of looks to expect

---

## 10. Feature Inventory

| Feature | Status | Premium | Notes |
|---------|--------|---------|-------|
| Photo Upload | ✅ Active | Free | Supports camera + file picker |
| Demo Mode | ✅ Active | Free | 50/50 male/female alternation |
| Age Estimation | ✅ Active | Free | From photo analysis |
| Size Estimation | ✅ Active | Free | US/EU dual sizing per item |
| 3 Core Outfits | ✅ Active | Free (3 runs) | Luxury, Classic, Trend |
| Future Forward | ✅ Active | Free | Unlocks after 5 runs |
| Expression Couture | ✅ Active | Free | Conditional on facial expression |
| Auto-Visualization | ✅ Active | 1 free / all premium | AI virtual try-on |
| Viz Progress Bar | ✅ Active | Both | Background progress tracking |
| Outfit Variations | ✅ Active | Free | 2 variations per selection |
| Save Looks | ✅ Active | Free | localStorage persistence |
| Share Looks | ✅ Active | Free | Web Share API + clipboard fallback |
| 15 Seasonal Events | ✅ Active | Premium only | Full-page themed viewer |
| Trend-Based Styling | ✅ Active | Premium only | Generate from specific runway trends |
| Fashion Quotes | ✅ Active | Free | AI-generated existential quotes |
| Event Commentary | ✅ Active | Free | AI narrator (every 3rd action) |
| Achievements | ✅ Active | Free | 12 achievements, 4 tiers |
| Push Notifications | ✅ Active | Free | Browser notifications for achievements |
| 5 Visual Themes | ✅ Active | Free | Dark, light, sunset, ocean, synthwave |
| Shopping Links | ✅ Active | Free | Per-item links to real retailers |
| Badge System | ✅ Active | Free | Philosophical achievement titles per outfit |
| Token System | ⚠️ Legacy | N/A | Service exists but not wired to main flow |
| Swipe Gestures | ❌ Missing | N/A | Copy mentions swipe but not implemented |
| Image Editor | ❌ Empty | N/A | Component file exists but is 0 bytes |

---

## 11. Prompt Architecture Summary

The app uses 7 distinct Gemini prompts:

1. **getOutfitSuggestions** (~3,000 words): The main prompt. Includes age estimation, body measurement, 3-4 outfit generation, facial analysis, Expression Couture logic, trend injection, existential writing style instructions, and a detailed JSON schema.

2. **getOutfitVariations** (~1,500 words): Takes the selected outfit as context, generates 2 variations (avant-garde + streetwear). Includes trend data injection and retry logic.

3. **getTrendOutfits** (~800 words): Generates 2 outfits based on a specific runway trend with designer and color constraints.

4. **getSeasonalOutfits** (~500-1,000 words each): 15 unique prompt configurations with season-specific instructions, designer references, and color palettes. Wedding and Bachelor get 3 looks.

5. **getEvent** (~200 words): Event mode prompt that generates contextual toasts, banners, and narrator lines based on user actions.

6. **getFashionQuote** (~500 words): "Le Mot" persona prompt at temperature 1.2 for maximum creativity. Generates existential fashion philosophy quotes.

7. **editImage**: Not a text prompt per se, but uses the image editing model with specific instructions about clothing replacement, badge/text suppression, and photorealism requirements.

---

## 12. Competitive Positioning

MonChéri occupies a unique niche: **AI-powered luxury fashion styling with philosophical personality**. It's not a generic outfit recommender — it has a distinct editorial voice, real designer references, actual shopping links, and a virtual try-on feature that edits the user's own photo.

### Differentiators
- Virtual try-on using the user's actual photo (not a mannequin)
- Real designer and retailer integration (shopping links, brand references)
- Existential/philosophical personality throughout the UX
- Seasonal event system covering 15 occasions
- Hidden loyalty rewards (Future Forward after 5 runs)
- Expression analysis with comic relief for parents of kids

### Limitations vs. Competitors
- No real payment processing (premium is a demo flag)
- No user accounts or cloud persistence
- No social features (no feed, no following)
- No AR/3D — visualization is 2D image editing
- Single-image input only (no full-body scanning)

---

## 13. Recommendations for Production

### Must-Have
1. Move API calls to a backend (Next.js API routes, Cloudflare Workers, etc.) to protect API keys
2. Implement real authentication and premium payment (Stripe)
3. Add image compression before API calls (resize to max 1024px)
4. Compile Tailwind at build time instead of CDN
5. Add Error Boundaries around main content areas
6. Update trendService with FW26 data (or add fallback logic)
7. Remove the 3 empty component files

### Should-Have
8. Extract App.tsx logic into custom hooks
9. Add loading skeletons / transitions between views
10. Implement actual swipe gestures for mobile carousel
11. Add retry logic to all API calls (not just variations)
12. Cache the fashion quote to avoid unnecessary API calls
13. Compress saved look images before localStorage storage

### Nice-to-Have
14. Add analytics (Mixpanel, PostHog, or similar)
15. Implement social sharing with OG image generation
16. Add outfit comparison view (side-by-side)
17. Progressive Web App (PWA) with offline saved looks
18. A/B test the philosophical vs. casual writing style

---

*Analysis generated for NotebookLM ingestion. Total codebase: 4,872 lines across 32 source files. Last updated: February 2026.*
