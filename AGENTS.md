# MonChéri Elite Fashion AI

## Project Overview
MonChéri is a full-stack AI-powered fashion styling application. Users upload a photo and receive personalized outfit suggestions, style analysis, and trend recommendations powered by Google's Gemini API.

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Backend**: Express.js + TypeScript (Node.js)
- **AI**: Google Gemini API (`@google/genai`)
- **Hosting**: Vercel (frontend) + Render (backend)

## Project Structure
```
├── App.tsx                    # Main React application
├── index.html                 # Entry HTML
├── index.css                  # Global styles
├── types.ts                   # Shared TypeScript types
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # Frontend TypeScript config
├── tsconfig.server.json       # Server TypeScript config (ESM, nodenext)
├── render.yaml                # Render deployment config
├── package.json               # Dependencies and scripts
│
├── components/                # React UI components
│   ├── Header.tsx
│   ├── OutfitCard.tsx         # Displays AI-generated outfit
│   ├── PremiumModal.tsx       # Paywall/upgrade modal
│   ├── PremiumDashboard.tsx   # Premium features dashboard
│   ├── LandingScreen.tsx      # Landing page
│   ├── QuoteDisplay.tsx       # Fashion quotes widget
│   ├── StyleDetailsForm.tsx   # User style input form
│   ├── SeasonalCollectionsPage.tsx
│   ├── SeasonalOutfitViewer.tsx
│   ├── SavedLooksModal.tsx
│   ├── StyleNotification.tsx
│   ├── ImageModal.tsx
│   ├── LoadingSpinner.tsx
│   └── ComicReliefToast.tsx
│
├── services/                  # Frontend services (API proxy calls)
│   ├── geminiService.ts       # All API calls to backend (uses VITE_API_URL)
│   ├── storageService.ts      # LocalStorage persistence
│   ├── tokenService.ts        # User token/credit management
│   ├── trendService.ts        # Trend data
│   ├── achievementService.ts  # Achievement/gamification logic
│   └── notificationService.ts # Push notification logic
│
└── server/                    # Backend Express server
    ├── index.ts               # Express routes, CORS, server setup
    ├── geminiService.ts       # Gemini API integration (all AI logic)
    ├── trendService.ts        # Server-side trend data
    └── types.ts               # Server-side type definitions
```

## Key Architecture Decisions
1. **API Key Security**: The Gemini API key is ONLY on the server. Frontend sends requests to the Express backend which proxies to Gemini.
2. **ESM Modules**: The project uses `"type": "module"` in package.json. Server TypeScript is compiled with `module: nodenext` and requires `.js` extensions on imports.
3. **Environment Variables**:
   - `GEMINI_API_KEY` (server, set in Render dashboard)
   - `VITE_API_URL` (frontend build-time, set in Vercel dashboard — points to Render backend URL)
   - `PORT` (server, set by Render to 10000, defaults to 3005 locally)

## Scripts
- `npm run dev` — Run frontend + backend concurrently for local development
- `npm run build` — Build frontend (Vite)
- `npm run build:server` — Build backend (tsc with tsconfig.server.json)
- `npm run start:server` — Start production backend (node dist/index.js)

## API Endpoints (Backend)
All routes are under `/api/`:
- `POST /api/generate-outfit-suggestions` — Generate outfit suggestions from photo
- `POST /api/generate-outfit-variations` — Generate variations of an outfit
- `POST /api/edit-image` — AI image editing
- `POST /api/critique-outfit` — Get style critique
- `POST /api/trend-outfits` — Get trend-based outfits
- `POST /api/seasonal-outfits` — Get seasonal outfit suggestions
- `POST /api/style-dna` — Generate user's Style DNA profile
- `POST /api/cinema-couture` — Cinema-inspired outfit generation

## Development Setup
1. Clone the repo
2. `npm install`
3. Create `.env.local` with `GEMINI_API_KEY=your_key_here`
4. `npm run dev` (starts both frontend on :5173 and backend on :3005)

## Deployment
- **Render**: Auto-deploys from `main` branch. Build: `npm install && npm run build:server`. Start: `npm run start:server`.
- **Vercel**: Auto-deploys from `main` branch. Framework: Vite. Env var: `VITE_API_URL=https://your-render-url.onrender.com`.
