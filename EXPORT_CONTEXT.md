# MonCheri Elite Fashion — Full Project Export
> Generated: Feb 9, 2026. Drop this + AI_DIRECTIVE.md into any LLM to resume.

## Quick Start
See AI_DIRECTIVE.md for system prompt, architecture, rules, and gotchas.

## Full Source


### index.html
```tsx
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MonChéri Elite Fashion</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600&family=Playfair+Display:wght@700&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        font-family: "Inter", sans-serif;
        transition: background 0.5s ease-in-out;
        background-color: #0e1120; /* Default background */
      }

      /* Theme Backgrounds */
      body.theme-light {
        background: linear-gradient(to bottom right, #fef7f3, #fcebe1);
      }
      body.theme-dark {
        background: linear-gradient(135deg, #0e1120, #111a2e);
      }
      body.theme-sunset {
        background: linear-gradient(to bottom right, #ffafbd, #ffc3a0);
      }
      body.theme-ocean {
        background: linear-gradient(to bottom right, #00c9ff, #92fe9d);
      }
      body.theme-synthwave {
        background: linear-gradient(to bottom right, #1d2b64, #f8cdda);
      }

      /* Fade-in animation for cards */
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .animate-fade-in {
        opacity: 0;
        animation: fadeIn 0.5s ease-out forwards;
      }

      @keyframes emoji-pulse {
        0%,
        100% {
          transform: scale(1);
          opacity: 0.8;
        }
        50% {
          transform: scale(1.15);
          opacity: 1;
        }
      }

      .animate-emoji-pulse {
        animation: emoji-pulse 2s ease-in-out infinite;
      }

      /* Glitch animation for cards */
      @keyframes glitch-shake {
        0% {
          transform: translate(0);
        }
        10% {
          transform: translate(-2px, 2px);
        }
        20% {
          transform: translate(2px, -2px);
        }
        30% {
          transform: translate(-2px, -2px);
        }
        40% {
          transform: translate(2px, 2px);
        }
        50% {
          transform: translate(-2px, 2px);
        }
        60% {
          transform: translate(2px, -2px);
        }
        70% {
          transform: translate(-2px, -2px);
        }
        80% {
          transform: translate(2px, 2px);
        }
        90% {
          transform: translate(-2px, 2px);
        }
        100% {
          transform: translate(0);
        }
      }

      .animate-glitch {
        animation: glitch-shake 0.4s ease-in-out;
      }

      /* NEW ANIMATIONS FOR LANDING SCREEN */
      @keyframes fade-slide-in-down {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-fade-slide-in-down {
        animation: fade-slide-in-down 0.45s ease-out forwards;
      }

      @keyframes fade-slide-in-up {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-fade-slide-in-up {
        animation: fade-slide-in-up 0.45s ease-out forwards;
      }

      @keyframes gentle-drift {
        0% {
          transform: translate(0, 0);
        }
        25% {
          transform: translate(2px, -3px);
        }
        50% {
          transform: translate(0px, 2px);
        }
        75% {
          transform: translate(-2px, -3px);
        }
        100% {
          transform: translate(0, 0);
        }
      }
      .animate-gentle-drift {
        animation: gentle-drift 12s ease-in-out infinite;
      }

      /* Button hover glow */
      .btn-hover-glow:hover {
        box-shadow: 0 0 15px 2px rgba(214, 186, 117, 0.25);
        border-color: rgba(214, 186, 117, 0.5);
      }

      /* Accessibility helper */
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
      }

      /* Token float-up animation */
      @keyframes float-up {
        0% {
          opacity: 1;
          transform: translateY(0);
        }
        100% {
          opacity: 0;
          transform: translateY(-20px);
        }
      }
      .animate-float-up {
        animation: float-up 1s ease-out forwards;
      }

      /* Achievement notification shimmer */
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      .animate-shimmer {
        animation: shimmer 2s ease-in-out infinite;
      }

      /* Subtle bounce for achievement icons */
      @keyframes bounce-subtle {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
      }
      .animate-bounce-subtle {
        animation: bounce-subtle 2s ease-in-out infinite;
      }
    </style>
    <script>
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            fontFamily: {
              serif: ['"Cormorant Garamond"', "serif"],
              display: ['"Playfair Display"', "serif"],
              sans: ["Inter", "sans-serif"],
            },
            colors: {
              gold: {
                500: "#bda37e",
                600: "#a78f6c",
              },
            },
          },
        },
      };
    </script>
    <script type="importmap">
      {
        "imports": {
          "react-dom/": "https://aistudiocdn.com/react-dom@^19.2.0/",
          "react/": "https://aistudiocdn.com/react@^19.2.0/",
          "react": "https://aistudiocdn.com/react@^19.2.0",
          "@google/genai": "https://aistudiocdn.com/@google/genai@^1.29.0"
        }
      }
    </script>
    <link rel="stylesheet" href="/index.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/index.tsx"></script>
  </body>
</html>

```

### index.tsx
```tsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```

### App.tsx
```tsx
import React, { useState, useEffect } from 'react';
import { OutfitResponse, GroundingChunk, Outfit, SavedLook, Theme, themes } from './types';
import { getOutfitSuggestions, getOutfitVariations, editImage, getEvent, MoncheriEventResult, getSeasonalOutfits, getTrendOutfits } from './services/geminiService';
import { getSavedLooks, saveLook, removeLook, isLookSaved, getRunCount, incrementRunCount, hasReachedFreeLimit, FREE_RUNS_LIMIT, setPremiumStatus, isPremiumUser, canVisualize, incrementFreeVizCount, resetFreeVizCount } from './services/storageService';
import Header from './components/Header';
import LandingScreen from './components/LandingScreen';
import LoadingSpinner from './components/LoadingSpinner';
import OutfitCard from './components/OutfitCard';
import QuoteDisplay from './components/QuoteDisplay';
import ImageModal from './components/ImageModal';
import SavedLooksModal from './components/SavedLooksModal';
import StyleDetailsForm from './components/StyleDetailsForm';
import Banner from './components/Banner';
import Toast from './components/Toast';
import CommentaryBox from './components/CommentaryBox';
import PremiumModal from './components/PremiumModal';
import TrendingNow from './components/TrendingNow';
import { recordLookGenerated, recordLookSaved, recordHiddenTrendUnlocked, recordSeasonalExplored, recordOutfitVisualized } from './services/achievementService';
import StyleNotification, { StyleAchievement } from './components/StyleNotification';

interface SuggestionsData {
  suggestions: OutfitResponse;
  sources: GroundingChunk[];
}

const App: React.FC = () => {
  const [actionCount, setActionCount] = useState(0);
  const [eventData, setEventData] = useState<MoncheriEventResult | null>(null);

  async function registerAction(
    type: "action" | "page_view" | "save" | "progress_check",
    name: string,
    context: string,
    lookIndex: number = 0
  ) {
    const next = actionCount + 1;
    setActionCount(next);

    // Only ask the AI sometimes so it feels organic
    const shouldAskAI = next % 3 === 0;
    if (!shouldAskAI) return;

    const payload = {
      type,
      name,
      context,
      look_index: lookIndex,
      action_count: next,
      should_reward: true,
    };

    try {
        const res = await getEvent(payload);
        setEventData(res);
    } catch (err) {
        console.error("Failed to register AI event:", err);
    }
  }

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [suggestionsData, setSuggestionsData] = useState<SuggestionsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [finalVariations, setFinalVariations] = useState<Outfit[] | null>(null);
  const [variationLoading, setVariationLoading] = useState<boolean>(false);
  const [variationError, setVariationError] = useState<string | null>(null);
  
  const [visualizedImages, setVisualizedImages] = useState<Record<string, string>>({});
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  const [savedLooks, setSavedLooks] = useState<SavedLook[]>([]);
  const [isSavedLooksModalOpen, setIsSavedLooksModalOpen] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);


  // New state for outfit viewer
  const [initialOutfits, setInitialOutfits] = useState<Outfit[]>([]);
  const [displayedOutfits, setDisplayedOutfits] = useState<Outfit[]>([]);
  const [currentOutfitIndex, setCurrentOutfitIndex] = useState(0);
  const [isSeasonalView, setIsSeasonalView] = useState(false);
  const [seasonalLoading, setSeasonalLoading] = useState(false);
  const [trendLoading, setTrendLoading] = useState(false);

  // Achievement system state (hidden - appears as notifications)
  const [currentAchievement, setCurrentAchievement] = useState<StyleAchievement | null>(null);

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme && themes.includes(savedTheme)) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    // Landing screen always has the minimalist dark navy theme
    if (!imageFile) {
      document.body.className = 'theme-dark'; // Remove other classes
      document.documentElement.classList.add('dark');
      return;
    }

    // Main app uses user-selected themes
    themes.forEach(t => document.body.classList.remove(`theme-${t}`));
    document.body.classList.add(`theme-${theme}`);
    
    // Manage tailwind dark mode on <html> for component styles
    if (['dark', 'synthwave'].includes(theme)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme, imageFile]);
  
  useEffect(() => {
    setSavedLooks(getSavedLooks());
  }, []);


  const toggleTheme = () => {
    setTheme(prevTheme => {
      const currentIndex = themes.indexOf(prevTheme);
      const nextIndex = (currentIndex + 1) % themes.length;
      return themes[nextIndex];
    });
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.onerror = (error) => reject(error);
    });
  
  const processNewFile = async (file: File) => {
      // Reset everything on new file upload
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setSuggestionsData(null);
      setError(null);
      setSelectedOutfit(null);
      setFinalVariations(null);
      setVariationError(null);
      setVisualizedImages({});
      setFullscreenImage(null);
      setInitialOutfits([]);
      setDisplayedOutfits([]);
      setCurrentOutfitIndex(0);
      setIsSeasonalView(false);

      try {
        const base64 = await fileToBase64(file);
        setImageBase64(base64);
      } catch (err) {
        setError("Failed to read the image file.");
        setImageBase64(null);
        setPreviewUrl(null);
        setImageFile(null);
      }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processNewFile(e.target.files[0]);
    }
  };

  const handlePhotoCapture = async (file: File) => {
    await processNewFile(file);
  };

  const handleVisualizeComplete = (outfitName: string, imageUrl: string) => {
    setVisualizedImages(prev => ({ ...prev, [outfitName]: imageUrl }));
  };

  const handleSubmit = async () => {
    if (!imageBase64 || !imageFile) {
      setError('Please upload a photo.');
      return;
    }

    // Check if user has reached free limit
    if (hasReachedFreeLimit()) {
      setIsPremiumModalOpen(true);
      return;
    }

    setLoading(true);
    setError(null);
    setSuggestionsData(null);
    setSelectedOutfit(null);
    setFinalVariations(null);
    setVariationError(null);
    setVisualizedImages({}); // Reset on new submission
    setIsBonusRevealed(false);
    setInitialOutfits([]);
    setDisplayedOutfits([]);
    setCurrentOutfitIndex(0);
    setIsSeasonalView(false);


    try {
      const currentRunCount = getRunCount();
      const result = await getOutfitSuggestions(imageBase64, imageFile.type, currentRunCount);
      setSuggestionsData(result);
      incrementRunCount();

      // Record achievement for generating outfits
      const achievement = recordLookGenerated();
      if (achievement) setCurrentAchievement(achievement);

      // Check if Future Forward unlocked (bonus trend)
      if (result.suggestions.outfits.some(o => o.style === 'Future Forward')) {
        setTimeout(() => {
          const trendAchievement = recordHiddenTrendUnlocked();
          if (trendAchievement) setCurrentAchievement(trendAchievement);
        }, 1500);
      }

      const allOutfits = result.suggestions.outfits;
      const estimatedAge = result.suggestions.age;

      setInitialOutfits(allOutfits);
      setDisplayedOutfits(allOutfits);
      setCurrentOutfitIndex(0);

      // Auto-visualize outfits: premium = all, free = first outfit only (teaser)
      const allVisualizableOutfits = result.suggestions.outfits.filter(o =>
        ['Luxury Edition', 'Contemporary Classic', 'Trend Accent', 'Future Forward'].includes(o.style)
      );

      const isPremium = isPremiumUser();
      const outfitsToVisualize = isPremium
        ? allVisualizableOutfits
        : allVisualizableOutfits.slice(0, 1); // Free users: 1 teaser only

      // Reset free viz counter per session
      resetFreeVizCount();

      const visualizePromises = outfitsToVisualize.map(async (outfit) => {
        const itemsDescription = outfit.items.map(i => `${i.name} (${i.color})`).join(', ');

        const prompt = `Edit this photo: REPLACE all the clothing on the person with the following outfit. The person should be wearing completely different clothes after your edit.

NEW OUTFIT TO DRESS THEM IN:
- Style: "${outfit.style}" for a ${estimatedAge}-year-old person.
- Items: ${itemsDescription}
- Vibe: "${outfit.reason}"

IMPORTANT: You MUST change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background, but their clothing must be completely replaced with the items listed above. Make it look like a real photograph.`;

        try {
            const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
            handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
            if (!isPremium) incrementFreeVizCount();
        } catch(err) {
            console.error(`Auto-visualization failed for "${outfit.name}":`, err);
        }
      });

      await Promise.all(visualizePromises);

    } catch (err: any)      {
      setError(err.message || 'An error occurred while getting suggestions.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOutfit = (outfit: Outfit) => {
    setSelectedOutfit(outfit);
    setFinalVariations(null);
    setVariationError(null);

    if (suggestionsData) {
        const lookIndex = suggestionsData.suggestions.outfits.findIndex(o => o.name === outfit.name);
        registerAction(
            "action",
            "select_aesthetic",
            `User selected aesthetic: ${outfit.name}`,
            lookIndex !== -1 ? lookIndex : 0
        );
        
        if (suggestionsData.suggestions.outfits.length >= 3) {
            registerAction(
                "progress_check",
                "milestone_aesthetic_selected",
                `User has viewed ${suggestionsData.suggestions.outfits.length} initial outfits and selected one, indicating engagement.`,
                lookIndex !== -1 ? lookIndex : 0
            );
        }
    }
  };
  
  const handleGetSeasonalLooks = async (season: 'halloween' | 'winter' | 'valentine' | 'spring' | 'summer' | 'nye') => {
    // Seasonal collections are premium-only
    if (hasReachedFreeLimit() || !isPremiumUser()) {
      setIsPremiumModalOpen(true);
      return;
    }

    if (!imageBase64 || !imageFile || !suggestionsData) {
      setError('Please generate initial styles before exploring seasonal looks.');
      return;
    }
    const ageNum = suggestionsData.suggestions.age;
    setSeasonalLoading(true);
    setError(null);

    try {
      const outfits = await getSeasonalOutfits(season, ageNum, imageBase64, imageFile.type);
      setDisplayedOutfits(outfits);
      setCurrentOutfitIndex(0);
      setIsSeasonalView(true);

      // Automatically visualize the new seasonal looks in the background
      const visualizePromises = outfits.map(async (outfit) => {
        if (visualizedImages[outfit.name]) return; // Skip if already visualized

        const itemsDescription = outfit.items.map(i => `${i.name} (${i.color})`).join(', ');
        
        const styleHints: Record<string, string> = {
          'Halloween Couture': 'Bold, dramatic high-fashion Halloween costume look.',
          'Winter Éclat': 'Elegant winter layering with luxurious outerwear.',
          "Valentine's Romance": 'Romantic reds, pinks, lace, and satin for date night.',
          'Spring Bloom': 'Fresh pastels, floral prints, and lightweight spring fabrics.',
          'Summer Radiance': 'Resort-luxe with bright colors and Mediterranean vibes.',
          'NYE Glamour': 'Dazzling sequins, metallics, and show-stopping party glamour.',
        };

        const styleHint = styleHints[outfit.style] || `Stylish "${outfit.style}" fashion look.`;

        const prompt = `Edit this photo: REPLACE all the clothing on the ${ageNum}-year-old person with the following outfit. Their clothes must be completely changed.

NEW OUTFIT:
- Items: ${itemsDescription}
- Style direction: ${styleHint}

RULES: Change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background. Make it look like a real photograph.`;
        
        try {
            const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
            handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
        } catch(err) {
            console.error(`Auto-visualization failed for seasonal outfit "${outfit.name}":`, err);
        }
      });
      
      // We don't await these promises so the UI updates immediately.
      // Visualizations will pop in as they complete.
      Promise.all(visualizePromises);

    } catch (err: any) {
      setError(err.message || `Could not get ${season} looks.`);
    } finally {
      setSeasonalLoading(false);
    }
  };

  const handleBackToInitial = () => {
      setDisplayedOutfits(initialOutfits);
      setCurrentOutfitIndex(0);
      setIsSeasonalView(false);
  };

  // Handle trend selection (premium feature)
  const handleTrendSelect = async (trend: { name: string; description: string; designers: string[]; colors: string[] }) => {
    if (!isPremiumUser()) {
      setIsPremiumModalOpen(true);
      return;
    }
    if (!imageBase64 || !imageFile || !suggestionsData) {
      setError('Please generate initial styles first before exploring trend-based looks.');
      return;
    }

    const ageNum = suggestionsData.suggestions.age;
    setTrendLoading(true);
    setError(null);

    try {
      const outfits = await getTrendOutfits(
        trend.name,
        trend.description,
        trend.designers,
        trend.colors,
        ageNum,
        imageBase64,
        imageFile.type
      );
      setDisplayedOutfits(outfits);
      setCurrentOutfitIndex(0);
      setIsSeasonalView(true); // Reuse seasonal view state for trend looks
    } catch (err: any) {
      setError(err.message || `Could not generate ${trend.name} looks.`);
    } finally {
      setTrendLoading(false);
    }
  };


  const handleResetToVibes = () => {
      setSelectedOutfit(null);
      setFinalVariations(null);
      setVariationError(null);
  };
  
  const handleGetVariations = async () => {
      if (!selectedOutfit || !imageBase64 || !imageFile || !suggestionsData) {
        setError('Could not generate variations due to missing data.');
        return;
      }
      
      const ageNum = suggestionsData.suggestions.age;

      setVariationLoading(true);
      setVariationError(null);
      setFinalVariations(null);

      if (suggestionsData) {
          const lookIndex = suggestionsData.suggestions.outfits.findIndex(o => o.name === selectedOutfit.name);
          registerAction(
              "action",
              "get_variations",
              `User requested variations for: ${selectedOutfit.name}`,
              lookIndex !== -1 ? lookIndex : 0
          );
      }

      try {
        const result = await getOutfitVariations(ageNum, imageBase64, imageFile.type, selectedOutfit);
        setFinalVariations(result);
        setVariationLoading(false);

        // Auto-visualize variation outfits in the background
        const isPremium = isPremiumUser();
        const outfitsToViz = isPremium ? result : result.slice(0, 1);

        outfitsToViz.forEach(async (outfit) => {
          const itemsDescription = outfit.items.map(i => `${i.name} (${i.color})`).join(', ');
          const prompt = `Edit this photo: REPLACE all the clothing on the ${ageNum}-year-old person with the following outfit. Their clothes must be completely changed.

NEW OUTFIT:
- Items: ${itemsDescription}
- Style: ${outfit.style}

RULES: Change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background. Make it look like a real photograph.`;

          try {
            const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
            handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
          } catch (err) {
            console.error(`Auto-visualization failed for variation "${outfit.name}":`, err);
          }
        });
      } catch (err: any) {
        setVariationError(err.message || 'Failed to generate variations. Tap to retry.');
        setVariationLoading(false);
      }
  };

  const handleSaveToggle = (outfitToToggle: Outfit) => {
    const outfitName = outfitToToggle.name;
    const wasSaved = isLookSaved(outfitName);

    if (wasSaved) {
      removeLook(outfitName);
    } else {
      const newLook: SavedLook = {
        outfit: outfitToToggle,
        visualizedImageUrl: visualizedImages[outfitName] || null,
        timestamp: Date.now(),
      };
      saveLook(newLook);

      // Record achievement for saving a look
      const achievement = recordLookSaved();
      if (achievement) setCurrentAchievement(achievement);

      let lookIndex = -1;
      if (suggestionsData) {
        lookIndex = suggestionsData.suggestions.outfits.findIndex(o => o.name === outfitName);
      }
      if (lookIndex === -1 && finalVariations) {
        lookIndex = finalVariations.findIndex(o => o.name === outfitName);
      }

      registerAction(
        "save", 
        "save_look", 
        `User saved look: ${outfitName}`, 
        lookIndex !== -1 ? lookIndex : 0
      );
    }
    setSavedLooks(getSavedLooks());
  };
  
  const handleRemoveLook = (outfitName: string) => {
      removeLook(outfitName);
      setSavedLooks(getSavedLooks());
  };
  
  const hasBonusOutfit = suggestionsData ? suggestionsData.suggestions.outfits.some(o => o.style === 'Future Forward') : false;
  
  return (
    <>
      {/* Achievement notification (appears as stylish push notification) */}
      <StyleNotification 
        achievement={currentAchievement}
        onDismiss={() => setCurrentAchievement(null)}
      />
      
      <div className="bg-transparent min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300 font-sans flex flex-col">
        {eventData && (
          eventData.banner_title ? (
            <Banner
              title={eventData.banner_title}
              subtitle={eventData.banner_subtitle}
              narratorLine={eventData.narrator_line}
              sourceLine={eventData.source_line}
              onClose={() => setEventData(null)}
            />
          ) : (
            <>
              {eventData.toast_text && (
                <Toast 
                  text={eventData.toast_text}
                  onDismiss={() => setEventData(null)}
                />
              )}
              {(eventData.narrator_line || eventData.source_line) && (
                <CommentaryBox
                  narratorLine={eventData.narrator_line}
                  sourceLine={eventData.source_line}
                  onDismiss={() => setEventData(null)}
                />
              )}
            </>
          )
        )}

        <div className="container mx-auto px-4 py-8 flex flex-col flex-grow">
            {imageFile && (
              <Header 
                theme={theme} 
                toggleTheme={toggleTheme} 
                onShowSavedClick={() => setIsSavedLooksModalOpen(true)}
              />
            )}
            <main className={`${imageFile ? 'mt-8' : ''} flex-grow flex flex-col ${!imageFile ? 'items-center justify-center' : ''}`}>
            {!imageFile ? (
              <LandingScreen
                onFileChange={handleFileChange}
                onPhotoCapture={handlePhotoCapture}
              />
            ) : (
              <>
                <StyleDetailsForm
                  previewUrl={previewUrl}
                  onFileChange={handleFileChange}
                  onSubmit={handleSubmit}
                  loading={loading}
                />
                <QuoteDisplay />
                <TrendingNow 
                  isPremium={isPremiumUser()}
                  isLoading={trendLoading}
                  onTrendSelect={handleTrendSelect}
                />
              </>
            )}
            
            {error && !loading && (
                <div className="mt-6 max-w-lg mx-auto bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
                <strong className="font-bold">Oops!</strong>
                <span className="block sm:inline ml-2">{error}</span>
                </div>
            )}

            {loading && <LoadingSpinner />}
            
            {/* PHASE 1: Initial Suggestions */}
            {suggestionsData && !selectedOutfit && displayedOutfits.length > 0 && (
                <div className="mt-12 w-full">
                <h2 className="text-4xl font-bold font-serif text-center mb-8 text-gray-800 dark:text-gray-100">
                    {isSeasonalView ? 'Seasonal Collection' : 'Phase 1: Select Your Aesthetic'}
                </h2>
                
                <div className="relative max-w-md mx-auto">
                    <div key={currentOutfitIndex} className="animate-fade-in">
                        <OutfitCard
                          outfit={displayedOutfits[currentOutfitIndex]}
                          originalImageBase64={imageBase64}
                          originalImageMimeType={imageFile?.type || null}
                          age={suggestionsData.suggestions.age}
                          gender={null}
                          onSelect={handleSelectOutfit}
                          isSelectable={true}
                          visualizedImage={visualizedImages[displayedOutfits[currentOutfitIndex].name] || null}
                          onVisualizeComplete={handleVisualizeComplete}
                          onImageClick={setFullscreenImage}
                          onSaveToggle={() => handleSaveToggle(displayedOutfits[currentOutfitIndex])}
                          isSaved={savedLooks.some(l => l.outfit.name === displayedOutfits[currentOutfitIndex].name)}
                          canVisualize={canVisualize()}
                          onPremiumRequired={() => setIsPremiumModalOpen(true)}
                        />
                    </div>
                    {/* Navigation Buttons */}
                    {displayedOutfits.length > 1 && (
                        <>
                            <button
                                onClick={() => setCurrentOutfitIndex(prev => Math.max(0, prev - 1))}
                                disabled={currentOutfitIndex === 0}
                                className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-md hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                                aria-label="Previous outfit"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                            </button>
                            <button
                                onClick={() => setCurrentOutfitIndex(prev => Math.min(displayedOutfits.length - 1, prev + 1))}
                                disabled={currentOutfitIndex === displayedOutfits.length - 1}
                                className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-md hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                                aria-label="Next outfit"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </button>
                        </>
                    )}
                </div>
                {/* Pagination Dots */}
                <div className="flex justify-center items-center mt-4 space-x-2">
                    {displayedOutfits.map((outfit, index) => {
                        const isFutureForward = outfit.style === 'Future Forward';
                        return (
                            <button
                                key={index}
                                onClick={() => setCurrentOutfitIndex(index)}
                                className={`rounded-full transition-all ${
                                    isFutureForward
                                        ? `h-3 w-3 ${currentOutfitIndex === index ? 'bg-purple-500 shadow-lg shadow-purple-500/50 scale-125' : 'bg-purple-400/60 animate-pulse'}`
                                        : `h-2.5 w-2.5 ${currentOutfitIndex === index ? 'bg-gold-500' : 'bg-gray-300 dark:bg-gray-600'}`
                                }`}
                                aria-label={isFutureForward ? 'Hidden Trend: Future Forward' : `Go to outfit ${index + 1}`}
                            />
                        );
                    })}
                </div>
                {/* Hidden Trend unlock hint — only shows when Future Forward is in carousel but not currently viewed */}
                {hasBonusOutfit && !isSeasonalView && displayedOutfits[currentOutfitIndex]?.style !== 'Future Forward' && (
                    <button
                        onClick={() => {
                            const ffIndex = displayedOutfits.findIndex(o => o.style === 'Future Forward');
                            if (ffIndex !== -1) setCurrentOutfitIndex(ffIndex);
                        }}
                        className="mx-auto mt-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition-all"
                    >
                        <span className="animate-pulse">&#9679;</span> Hidden trend unlocked — swipe to reveal
                    </button>
                )}

                {/* Seasonal Collections Section */}
                <div className="mt-12 text-center animate-fade-in">
                    {isSeasonalView ? (
                        <button 
                            onClick={handleBackToInitial}
                            className="py-2 px-6 bg-gray-700 text-white font-bold rounded-full hover:bg-black dark:bg-gray-200 dark:text-black dark:hover:bg-white transition-colors"
                        >
                            Back to Initial Suggestions
                        </button>
                    ) : (
                        <div className="p-6 bg-gray-500/5 dark:bg-gray-800/20 rounded-2xl max-w-2xl mx-auto">
                            <h3 className="text-xl font-bold font-serif text-gray-700 dark:text-gray-200 mb-4">✨ Explore Seasonal Collections</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                <button 
                                    onClick={() => handleGetSeasonalLooks('valentine')} 
                                    disabled={seasonalLoading}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-sm font-bold text-white bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 transition-all"
                                >
                                    💕 Valentine's
                                </button>
                                <button 
                                    onClick={() => handleGetSeasonalLooks('spring')} 
                                    disabled={seasonalLoading}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-sm font-bold text-gray-800 bg-gradient-to-r from-pink-200 to-green-200 hover:from-pink-300 hover:to-green-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400 disabled:opacity-50 transition-all"
                                >
                                    🌸 Spring Bloom
                                </button>
                                <button 
                                    onClick={() => handleGetSeasonalLooks('summer')} 
                                    disabled={seasonalLoading}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-sm font-bold text-white bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50 transition-all"
                                >
                                    ☀️ Summer
                                </button>
                                <button 
                                    onClick={() => handleGetSeasonalLooks('halloween')} 
                                    disabled={seasonalLoading}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-sm font-bold text-white bg-gradient-to-r from-orange-600 to-purple-700 hover:from-orange-700 hover:to-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-all"
                                >
                                    🎃 Halloween
                                </button>
                                <button 
                                    onClick={() => handleGetSeasonalLooks('winter')}
                                    disabled={seasonalLoading} 
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-sm font-bold text-gray-800 bg-gradient-to-r from-sky-200 to-blue-300 hover:from-sky-300 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50 transition-all"
                                >
                                    ❄️ Winter
                                </button>
                                <button 
                                    onClick={() => handleGetSeasonalLooks('nye')} 
                                    disabled={seasonalLoading}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-sm font-bold text-white bg-gradient-to-r from-yellow-500 via-gold-500 to-amber-600 hover:from-yellow-600 hover:via-gold-600 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50 transition-all"
                                >
                                    🥂 NYE Glamour
                                </button>
                            </div>
                            {seasonalLoading && <p className="text-sm mt-4 text-gray-500 dark:text-gray-400">Curating seasonal looks...</p>}
                        </div>
                    )}
                </div>
                
                
                <div className="text-center mt-10 max-w-2xl mx-auto p-4 bg-gray-500/5 dark:bg-gray-800/20 rounded-lg">
                    <p className="font-semibold mb-1 text-xs text-gray-500 dark:text-gray-400">{suggestionsData.suggestions.safety_notes}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                    Trend data sourced from: {suggestionsData.suggestions.trend_sources.join(', ')}.
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Curated From Top Fashion Houses</h4>
                        <div className="flex flex-wrap justify-center gap-2">
                            {['Dior', 'Valentino', 'Bottega Veneta', 'Jacquemus', 'Balenciaga', 'Off-White', 'Net-a-Porter', 'SSENSE'].map((store) => (
                                <span key={store} className="px-3 py-1 text-xs rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400 border border-gold-500/20">
                                    {store}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                </div>
            )}
            
            {/* PHASE 2: Refinement */}
            {suggestionsData && selectedOutfit && (
                <div className="mt-12">
                    <h2 className="text-4xl font-bold font-serif text-center mb-8 text-gray-800 dark:text-gray-100">Phase 2: Refine Your Look</h2>
                    <div className="max-w-md mx-auto">
                        <OutfitCard
                            key={selectedOutfit.name}
                            outfit={selectedOutfit}
                            originalImageBase64={imageBase64}
                            originalImageMimeType={imageFile?.type || null}
                            age={suggestionsData.suggestions.age}
                            gender={null}
                            isSelectable={false}
                            isPrimarySelection={true}
                            onGetVariations={handleGetVariations}
                            isVariationLoading={variationLoading}
                            variationError={variationError}
                            visualizedImage={visualizedImages[selectedOutfit.name] || null}
                            onVisualizeComplete={handleVisualizeComplete}
                            onImageClick={setFullscreenImage}
                            onSaveToggle={() => handleSaveToggle(selectedOutfit)}
                            isSaved={savedLooks.some(l => l.outfit.name === selectedOutfit.name)}
                            canVisualize={canVisualize()}
                            onPremiumRequired={() => setIsPremiumModalOpen(true)}
                        />
                    </div>

                    <div className="max-w-md mx-auto mt-6">
                        <button
                            onClick={handleResetToVibes}
                            className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm text-lg font-bold text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 transition-colors duration-200"
                        >
                            Back to Aesthetics
                        </button>
                    </div>
                    
                    {variationLoading && <LoadingSpinner />}
                    
                    {finalVariations && (
                        <div className="mt-12">
                            <h3 className="text-3xl font-bold font-serif text-center mb-8 text-gray-800 dark:text-gray-100">Curated Alternatives...</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                                {finalVariations.map((outfit, index) => (
                                    <div key={outfit.name} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                        <OutfitCard
                                            outfit={outfit}
                                            originalImageBase64={imageBase64}
                                            originalImageMimeType={imageFile?.type || null}
                                            age={suggestionsData.suggestions.age}
                                            gender={null}
                                            isSelectable={false}
                                            visualizedImage={visualizedImages[outfit.name] || null}
                                            onVisualizeComplete={handleVisualizeComplete}
                                            onImageClick={setFullscreenImage}
                                            onSaveToggle={() => handleSaveToggle(outfit)}
                                            isSaved={savedLooks.some(l => l.outfit.name === outfit.name)}
                                            canVisualize={canVisualize()}
                                            onPremiumRequired={() => setIsPremiumModalOpen(true)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
            </main>
        </div>
        {isSavedLooksModalOpen && (
            <SavedLooksModal
                looks={savedLooks}
                onClose={() => setIsSavedLooksModalOpen(false)}
                onRemove={handleRemoveLook}
                onImageClick={setFullscreenImage}
            />
        )}
        {fullscreenImage && <ImageModal src={fullscreenImage} onClose={() => setFullscreenImage(null)} />}
        {isPremiumModalOpen && (
            <PremiumModal
                runsUsed={FREE_RUNS_LIMIT}
                onClose={() => setIsPremiumModalOpen(false)}
                onUnlock={() => {
                    // For demo: unlock premium (in production, this would go through Stripe)
                    setPremiumStatus(true);
                    setIsPremiumModalOpen(false);
                }}
            />
        )}
    </div>
    </>
  );
};

export default App;
```

### types.ts
```tsx
export interface OutfitItem {
  category: "top" | "bottom" | "shoes" | "accessory";
  name: string;
  color: string;
  size_hint: string;
  price_estimate: number;
  designer?: string;
  description?: string;
  link?: string; // Shopping link for this item
}

export interface Outfit {
  name: string;
  style: "Luxury Edition" | "Contemporary Classic" | "Trend Accent" | "Future Forward" | "Halloween Couture" | "Winter Éclat" | "Valentine's Romance" | "Spring Bloom" | "Summer Radiance" | "NYE Glamour";
  items: OutfitItem[];
  reason: string;
  search_terms: string[];
}

export interface OutfitResponse {
  age: number;
  outfits: Outfit[];
  trend_sources: string[];
  safety_notes: string;
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface SuggestionsResult {
    suggestions: OutfitResponse;
    sources: GroundingChunk[];
}

export const themes = ['light', 'dark', 'sunset', 'ocean', 'synthwave'] as const;
export type Theme = typeof themes[number];

export interface SavedLook {
  outfit: Outfit;
  visualizedImageUrl: string | null;
  timestamp: number;
}
```

### vite.config.ts
```tsx
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});

```

### package.json
```tsx
{
  "name": "copy-of--🫦monchéri-elite-fashion🫦kj98",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react-dom": "^19.2.0",
    "react": "^19.2.0",
    "@google/genai": "^1.29.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "~5.8.2",
    "vite": "^6.2.0"
  }
}

```

### tsconfig.json
```tsx
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "types": [
      "node"
    ],
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  }
}
```

### services/geminiService.ts
```tsx
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { OutfitResponse, SuggestionsResult, Outfit } from '../types';
import { getTrendBrief, getCurrentSeason } from './trendService';

// Adjust path if your client file is elsewhere
// import { generativeModel } from "../client";

export type MoncheriEventInput = {
  type: "action" | "page_view" | "save" | "progress_check";
  name: string;
  context: string;
  look_index: number;
  action_count: number;
  should_reward: boolean;
};

export type MoncheriEventResult = {
  toast_text: string;
  banner_title: string;
  banner_subtitle: string;
  narrator_line: string;
  source_line: string;
  animation_hint: "none" | "toast_pop" | "banner_reveal" | "card_pulse" | "card_slide" | "card_glitch";
};

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const editImage = async (imageBase64: string, mimeType: string, prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [imagePart, textPart],
    },
    config: {
      responseModalities: [Modality.TEXT, Modality.IMAGE],
    },
  });

  const parts = response.candidates?.[0]?.content?.parts;
  if (parts) {
    for (const part of parts) {
      if (part.inlineData?.data) {
        return part.inlineData.data;
      }
    }
  }

  const finishReason = response.candidates?.[0]?.finishReason;
  const safetyRatings = response.candidates?.[0]?.safetyRatings;
  if (finishReason && finishReason !== 'STOP') {
      throw new Error(`Image generation stopped. Reason: ${finishReason}. Details: ${JSON.stringify(safetyRatings)}`);
  }

  throw new Error("Could not edit the image. The model did not return an image.");
};


export const getOutfitSuggestions = async (imageBase64: string, imageMimeType: string, runCount: number): Promise<SuggestionsResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);
  
  const bonusInstruction = runCount >= 5 
    ? `
    **HIDDEN TREND UNLOCKED**: As a special bonus for a loyal user, you MUST generate a FOURTH outfit.
    - This outfit's style MUST be "Future Forward".
    - This look should be highly experimental, avant-garde, and conceptual. Think digital couture, speculative fashion, or something from a sci-fi film. Push the boundaries of style with unusual materials, silhouettes, or technology-inspired elements.
    `
    : '';

  const jsonOutputInstruction = runCount >= 5
    ? `Your entire response MUST be a single, valid JSON object that conforms to the schema. The "outfits" array MUST contain exactly FOUR elements: one for each style as specified in instruction #4, plus the bonus "Future Forward" look.`
    : `Your entire response MUST be a single, valid JSON object that conforms to the schema. The "outfits" array MUST contain exactly THREE elements, one for each style as specified in instruction #4.`;


  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion, a high-fashion AI stylist.
    Your mission is to generate polished looks for the user in the provided photo.

    Your instructions:
    1.  **Analyze Photo & Estimate Age (CRITICAL)**: Your first and most critical task is to analyze the person in the photo and estimate their age. This estimated age MUST be used for all fashion suggestions and MUST be included in the 'age' field of your JSON response.
    2.  **Gender-Neutral Approach**: All fashion suggestions must be stylish, gender-neutral, or unisex options that are fashionable for anyone. Do not make assumptions about gender.
    3.  **Search for High-Fashion Trends**: Use your search tool to find current, global high-fashion trends relevant for the estimated age. Focus on runway collections, heritage brands, and contemporary designers.
    4.  **Generate Three Polished Looks**: CRITICAL: You MUST generate exactly three outfits. The \`outfits\` array in your response MUST contain one outfit for each of the following exclusive styles, in this exact order: "Luxury Edition", "Contemporary Classic", and "Trend Accent". Do not repeat styles.
        *   **Luxury Edition**: Prioritize runway and designer houses like Louis Vuitton, Armani, Hugo Boss, and other top couture names. Draw inspiration from their latest collections.
        *   **Contemporary Classic**: Blend timeless pieces from heritage brands with a modern twist. Think elevated basics and enduring style.
        *   **Trend Accent**: Offer a look centered on a current "sugar-rush" youth trend, but executed in a tasteful, high-fashion way.
    ${bonusInstruction}
    
    **INTEGRATE THESE REAL ${getCurrentSeason()} RUNWAY TRENDS:**
    ${getTrendBrief()}
    Use these authentic trends to inform your suggestions. Reference specific designers and colors where appropriate.
    5.  **Complete Looks**: Each outfit must be a full look, including a top, bottom, shoes, and at least one accessory.
    6.  **Provide Descriptive Styling Notes & Badge**: For the \`reason\` field of each outfit, you must follow two critical rules:
        a. **Writer Vibe**: Write in a fun, clever, writerly tone inspired by late-20th-century and modern authors and critics. Blend absurd humor, sharp cultural commentary, and fashion-mag wit. Keep sentences short and clear. DO NOT copy real quotes or name authors.
        b. **MonChéri Badge (CRITICAL)**: After the reason text, you MUST add a unique, inspiring badge in square brackets. The format must be exactly: [MonChéri Badge: <Fun Badge Name> — <Short 3-10 Word Description>]. The badge should feel like a cool achievement (e.g., "Runway Time Traveler," "Pattern Conspiracy Theorist"). The description should explain the fashion bravery this outfit unlocks.
        c. **Example \`reason\` string**: "This look turns a simple afternoon into a personal runway show, mixing grown-up tailoring with kid-proof comfort. They can run, jump, and negotiate for dessert. [MonChéri Badge: Tiny Runway Diplomat — negotiates snacks in perfect style]"
    7.  **Safety First**: All suggestions must be kid-safe, school-friendly, and age-appropriate based on your age estimation. No adult, suggestive, or unsafe content.
    8.  **JSON Output Only**: ${jsonOutputInstruction} The JSON object must conform to the following structure:
        {
          "age": "number (your estimate based on the photo)",
          "outfits": [
            {
              "name": "string",
              "style": "Luxury Edition" | "Contemporary Classic" | "Trend Accent" | "Future Forward",
              "items": [
                {
                  "category": "top" | "bottom" | "shoes" | "accessory",
                  "name": "string",
                  "color": "string",
                  "designer": "string (the brand or designer house, e.g., 'Gucci', 'Zara', 'The Row', 'Nike')",
                  "description": "A brief, descriptive note on material, fit, or style (e.g., 'Slim-fit silk blouse', 'Wide-leg linen trousers').",
                  "size_hint": "string",
                  "price_estimate": "number",
                  "link": "string (a real, working shopping URL to buy this item from the designer's website or a reputable retailer like Net-a-Porter, SSENSE, or Farfetch)"
                }
              ],
              "reason": "A rich, descriptive paragraph (2-4 sentences) in a specific writerly tone, ending with a mandatory '[MonChéri Badge: ...]' line as per instructions.",
              "search_terms": ["string", "string"]
            }
          ],
          "trend_sources": ["Lyst Index", "Google Shopping Trends", "Vogue Runway"],
          "safety_notes": "string"
        }
  `;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      tools: [{googleSearch: {}}],
      temperature: 0.7,
    },
  });
  
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  try {
    let jsonText = response.text.trim();
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }
    
    const suggestions = JSON.parse(jsonText) as OutfitResponse;
    return { suggestions, sources };
  } catch (e) {
    console.error("Failed to parse Gemini response:", e, "Raw response:", response.text);
    throw new Error("The fashion suggestion was in an unexpected format. Please try again.");
  }
};

export const getOutfitVariations = async (age: number, imageBase64: string, imageMimeType: string, selectedOutfit: Outfit): Promise<Outfit[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion. The user is ${age} years old and has selected the following outfit as their preferred aesthetic:
    ${JSON.stringify(selectedOutfit, null, 2)}
    Provide stylish, gender-neutral or unisex variations.

    Based on this selection, generate two new, alternative, complete outfits. These variations should be inspired by the selected style but offer different high-fashion interpretations.
    - One variation should be a more avant-garde or runway-inspired take on the aesthetic.
    - The other variation should be a refined streetwear or off-duty model interpretation.

    **INCORPORATE CURRENT ${getCurrentSeason()} TRENDS:**
    ${getTrendBrief()}
    Use these authentic runway trends to inform your variations.

    Your instructions:
    1.  **Analyze the Selection**: Understand the core elements of the user's chosen outfit (style, items, colors).
    2.  **Create Two Variations**: Design two new outfits based on the instructions above. Each outfit must be a full look (top, bottom, shoes, accessory).
    3.  **Provide Descriptive Styling Notes & Badge**: For the \`reason\` field of each new outfit, you must follow two critical rules:
        a. **Writer Vibe**: Write in a fun, clever, writerly tone. Blend absurd humor and sharp fashion commentary. The note must connect the new variation back to the user's original selection while telling its own unique story. Keep sentences short and clear.
        b. **MonChéri Badge (CRITICAL)**: After the reason text, you MUST add a unique, inspiring badge in square brackets. The format is: [MonChéri Badge: <Fun Badge Name> — <Short 3-10 Word Description>]. The badge should feel like a cool achievement.
        c. **Example \`reason\` string**: "Building on the minimalist foundation you liked, this version introduces architectural shapes and a dramatic hemline, turning the classic look into a bold, editorial statement. [MonChéri Badge: Silhouette Sculptor — crafts new shapes from classic ideas]"
    4.  **JSON Output Only**: Your entire response MUST be a single, valid JSON object that conforms to the schema. Do not include any extra text, comments, or markdown. The JSON object must contain ONLY an "outfits" array with exactly two outfit objects.
        
        Schema:
        {
          "outfits": [
            {
              "name": "string",
              "style": "Luxury Edition" | "Contemporary Classic" | "Trend Accent" | "Future Forward" | "Halloween Couture" | "Winter Éclat" | "Valentine's Romance" | "Spring Bloom" | "Summer Radiance" | "NYE Glamour",
              "items": [
                {
                  "category": "top" | "bottom" | "shoes" | "accessory",
                  "name": "string",
                  "color": "string",
                  "designer": "string (the brand or designer house, e.g., 'Gucci', 'Zara', 'The Row', 'Nike')",
                  "description": "A brief, descriptive note on material, fit, or style (e.g., 'Slim-fit silk blouse', 'Wide-leg linen trousers').",
                  "size_hint": "string",
                  "price_estimate": "number",
                  "link": "string (a real shopping URL to buy this item)"
                }
              ],
              "reason": "A rich, descriptive paragraph in a specific writerly tone, ending with a mandatory '[MonChéri Badge: ...]' line. It must connect the new look to the original selection.",
              "search_terms": ["string", "string"]
            }
          ]
        }
  `;

  const makeRequest = async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{
        role: 'user',
        parts: [imagePart, { text: prompt }],
      }],
      config: {
        temperature: 0.7,
      },
    });

    let jsonText = response.text.trim();
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }

    const result = JSON.parse(jsonText) as { outfits: Outfit[] };
    if (!result.outfits || result.outfits.length === 0) {
        throw new Error("Missing outfits in response.");
    }
    return result.outfits;
  };

  // Try once, retry on parse failure
  try {
    return await makeRequest();
  } catch (firstError) {
    console.warn("First variation attempt failed, retrying:", firstError);
    try {
      return await makeRequest();
    } catch (retryError) {
      console.error("Variation retry also failed:", retryError);
      throw new Error("Couldn't generate variations right now. Tap retry to try again.");
    }
  }
};

// Generate outfits based on a specific runway trend
export const getTrendOutfits = async (
  trendName: string,
  trendDescription: string,
  trendDesigners: string[],
  trendColors: string[],
  age: number,
  imageBase64: string,
  imageMimeType: string
): Promise<Outfit[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion. The user is ${age} years old.
    
    **PREMIUM FEATURE: TREND-FOCUSED STYLING**
    
    The user has selected to explore the "${trendName}" trend from the 2025-2026 runway seasons.
    
    **TREND DETAILS:**
    - Name: ${trendName}
    - Description: ${trendDescription}
    - Featured by: ${trendDesigners.join(', ')}
    - Associated colors: ${trendColors.join(', ')}
    
    Generate exactly 2 stunning outfits that FULLY EMBODY this specific trend. Every item should reflect the "${trendName}" aesthetic.
    
    **Your instructions:**
    1. **Analyze the Photo**: Study the person's vibe, body type, and setting.
    2. **Create Two Trend-Forward Looks**: Design outfits that showcase "${trendName}" in different ways — one more subtle/wearable, one bolder/editorial.
    3. **Use Trend-Aligned Brands**: Prioritize pieces from ${trendDesigners.slice(0, 3).join(', ')} or similar aesthetic designers.
    4. **Incorporate Trend Colors**: Feature colors like ${trendColors.slice(0, 3).join(', ')} where appropriate.
    5. **Style Tag**: Use "Trend Accent" as the style for both outfits.
    6. **MonChéri Badge**: End each reason with a unique badge, e.g., [MonChéri Badge: ${trendName} Virtuoso — channeling the runway's freshest silhouettes]
    
    **JSON Output Only**: Return ONLY a valid JSON object:
    {
      "outfits": [
        {
          "name": "string",
          "style": "Trend Accent",
          "items": [
            {
              "category": "top" | "bottom" | "shoes" | "accessory",
              "name": "string",
              "color": "string",
              "designer": "string",
              "description": "string",
              "size_hint": "string",
              "price_estimate": "number",
              "link": "string"
            }
          ],
          "reason": "A rich, descriptive paragraph explaining how this outfit embodies the ${trendName} trend, ending with '[MonChéri Badge: ...]'",
          "search_terms": ["string", "string"]
        }
      ]
    }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      temperature: 0.8,
    },
  });

  try {
    let jsonText = response.text.trim();
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }
    
    const result = JSON.parse(jsonText) as { outfits: Outfit[] };
    if (!result.outfits || result.outfits.length === 0) {
      throw new Error("Invalid JSON structure for trend outfits.");
    }
    return result.outfits;
  } catch (e) {
    console.error("Failed to parse Gemini response for trend outfits:", e, "Raw response:", response.text);
    throw new Error("The trend-focused looks came back in an unexpected format. Please try again.");
  }
};

export const getSeasonalOutfits = async (season: 'halloween' | 'winter' | 'valentine' | 'spring' | 'summer' | 'nye', age: number, imageBase64: string, imageMimeType: string): Promise<Outfit[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const seasonConfigs: Record<string, { style: string; promptPart: string }> = {
    halloween: {
      style: "Halloween Couture",
      promptPart: "Generate 2 chic, high-fashion Halloween outfits. These looks MUST be bold, creative, and unmistakably Halloween-themed. Break conventional fashion rules to create a truly unique 'couture costume' look. You are explicitly allowed and encouraged to mix luxury fashion brands (like Armani) with playful, thematic, or costume-specific brands (e.g., from specialist shops, indie designers, or even fantasy-inspired pieces) to achieve the perfect result. Think runway-inspired spooky couture, dark fairytale elegance, or a sophisticated take on a classic monster. Be adventurous and create a memorable, fashion-forward Halloween statement."
    },
    winter: {
      style: "Winter Éclat",
      promptPart: "Generate 2 high-fashion winter outfits for the user. Focus on luxurious layering, statement outerwear (e.g., tailored coats, elegant faux fur), and sophisticated cold-weather accessories. The looks should be elegant, warm, and suitable for a stylish winter day in a major city."
    },
    valentine: {
      style: "Valentine's Romance",
      promptPart: "Generate 2 stunning Valentine's Day outfits that exude romance and allure. Think soft reds, blush pinks, rich burgundies, and champagne tones. Include romantic details like lace accents, satin fabrics, heart motifs done tastefully, and elegant jewelry. These looks should be perfect for a romantic dinner, a chic date night, or a galentine's celebration. Balance sensuality with sophistication — think Valentino red, delicate florals, and timeless elegance."
    },
    spring: {
      style: "Spring Bloom",
      promptPart: "Generate 2 fresh, rejuvenating spring outfits that capture the essence of renewal and natural beauty. Focus on soft pastels (lavender, mint, blush, butter yellow), floral prints, lightweight fabrics like linen and cotton, and nature-inspired accessories. Think garden party elegance, Easter brunch chic, or a sophisticated picnic in the park. Include playful elements like bow details, flowy silhouettes, and botanical motifs."
    },
    summer: {
      style: "Summer Radiance",
      promptPart: "Generate 2 effortlessly glamorous summer outfits perfect for warm-weather occasions. Think resort wear luxury, Mediterranean vibes, and sun-soaked elegance. Include lightweight fabrics, bold tropical prints or crisp whites, statement sunglasses, straw accessories, and chic sandals. These looks should transition from beach club to rooftop cocktails. Focus on breathable glamour — think Amalfi Coast, Hamptons brunch, or Miami nights."
    },
    nye: {
      style: "NYE Glamour",
      promptPart: "Generate 2 show-stopping New Year's Eve outfits that are pure celebration and glamour. Think sequins, metallic fabrics, velvet, statement jewelry, and dramatic silhouettes. These looks should be camera-ready for midnight — bold, dazzling, and unforgettable. Include champagne golds, midnight blacks, silver sparkle, and jewel tones. Perfect for a gala, rooftop party, or ringing in the new year in style."
    }
  };

  const seasonSpecifics = seasonConfigs[season];
  
  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion. The user is ${age} years old.
    Provide stylish, gender-neutral or unisex options.

    Your task: ${seasonSpecifics.promptPart}

    Your instructions:
    1.  **Analyze the Photo**: Observe the style and vibe of the person in the photo to inform your seasonal suggestions.
    2.  **Create Two Outfits**: Design two complete outfits based on the seasonal theme. Each must include a top, bottom, shoes, and at least one accessory.
    3.  **CRITICAL Style Tag**: The 'style' for both outfits MUST be "${seasonSpecifics.style}".
    4.  **Provide Descriptive Styling Notes & Badge**: For the \`reason\` field of each outfit, follow the established MonChéri format:
        a. **Writer Vibe**: Write in a fun, clever, writerly tone.
        b. **MonChéri Badge (CRITICAL)**: End the reason with a unique badge, e.g., [MonChéri Badge: Frost-Kissed Couturier — mastering the art of the winter layer].
    5.  **JSON Output Only**: Your entire response MUST be a single, valid JSON object containing ONLY an "outfits" array with exactly two outfit objects. Do not include any extra text, comments, or markdown.
        
        Schema:
        {
          "outfits": [
            {
              "name": "string",
              "style": "${seasonSpecifics.style}",
              "items": [
                {
                  "category": "top" | "bottom" | "shoes" | "accessory",
                  "name": "string",
                  "color": "string",
                  "designer": "string (the brand or designer house)",
                  "description": "A brief, descriptive note on material, fit, or style.",
                  "size_hint": "string",
                  "price_estimate": "number",
                  "link": "string (a real shopping URL to buy this item)"
                }
              ],
              "reason": "A rich, descriptive paragraph in the MonChéri writerly tone, ending with a mandatory '[MonChéri Badge: ...]' line.",
              "search_terms": ["string", "string"]
            }
          ]
        }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      temperature: 0.8,
    },
  });

  try {
    let jsonText = response.text.trim();
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }
    
    const result = JSON.parse(jsonText) as { outfits: Outfit[] };
    if (!result.outfits || result.outfits.length === 0) {
        throw new Error("Invalid JSON structure for seasonal outfits. Missing 'outfits' key or empty array.");
    }
    return result.outfits;
  } catch (e) {
    console.error("Failed to parse Gemini response for seasonal outfits:", e, "Raw response:", response.text);
    throw new Error("The seasonal fashion look was in an unexpected format. Please try again.");
  }
};


export const getEvent = async (
  event: MoncheriEventInput
): Promise<MoncheriEventResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const promptHeader = "MODE: EVENT_MODE\n\n";

  const eventBlock =
    "Event:\n" +
    `- type: "${event.type}"\n` +
    `- name: "${event.name}"\n` +
    `- context: "${event.context}"\n` +
    `- look_index: ${event.look_index}\n` +
    `- action_count: ${event.action_count}\n` +
    `- should_reward: ${event.should_reward ? "true" : "false"}\n\n` +
    "Return ONLY a single JSON object with the keys: " +
    "toast_text, banner_title, banner_subtitle, narrator_line, source_line, animation_hint. " +
    "No markdown, no backticks, no extra text.";

  const prompt = promptHeader + eventBlock;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  try {
    let jsonText = response.text.trim();
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }
    
    const result = JSON.parse(jsonText) as MoncheriEventResult;
    return result;
  } catch (e) {
    console.error("Failed to parse Gemini response for event:", e, "Raw response:", response.text);
    throw new Error("The event response was in an unexpected format. Please try again.");
  }
};

export const getFashionQuote = async (): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    MODE: SUMMARY_MODE

    Generate a single, short, witty, and clever quote about fashion, style, or clothing.
    The tone should be sophisticated, humorous, and slightly philosophical, in the style of a modern fashion critic or author.
    - Keep it to a single sentence.
    - Maximum 30 words.
    - Do not include quotation marks in the response.
    - Do not include any introductory text like "Here is a quote:".
    - Just return the quote.

    Example inspirations:
    "Style is the art of saying everything without speaking a word, mostly because your shoes are doing all the talking."
    "The most courageous act is still to think for yourself. And to wear stripes with plaid. Aloud."
    "Real style is never right or wrong. It's a matter of being yourself on purpose, with better lighting."
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
        temperature: 0.9,
    },
  });

  return response.text.trim();
};
```

### services/storageService.ts
```tsx
import { SavedLook } from '../types';

// Dev mode: bypasses all premium/run/viz limits on localhost
const DEV_MODE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

const SAVED_LOOKS_KEY = 'moncheri-saved-looks';
const RUN_COUNT_KEY = 'moncheri-run-count';

// === Saved Looks ===

export const getSavedLooks = (): SavedLook[] => {
  try {
    const saved = localStorage.getItem(SAVED_LOOKS_KEY);
    if (saved) {
      const looks = JSON.parse(saved) as SavedLook[];
      return looks.sort((a, b) => b.timestamp - a.timestamp); // Sort by most recent
    }
    return [];
  } catch (error) {
    console.error("Failed to parse saved looks from localStorage", error);
    return [];
  }
};

export const saveLook = (lookToSave: SavedLook) => {
  const looks = getSavedLooks();
  // Prevent duplicates by name, filter out old one if it exists
  const updatedLooks = looks.filter(l => l.outfit.name !== lookToSave.outfit.name);
  updatedLooks.unshift(lookToSave); // Add to the beginning
  localStorage.setItem(SAVED_LOOKS_KEY, JSON.stringify(updatedLooks));
};

export const removeLook = (outfitName: string) => {
  const looks = getSavedLooks();
  const updatedLooks = looks.filter(l => l.outfit.name !== outfitName);
  localStorage.setItem(SAVED_LOOKS_KEY, JSON.stringify(updatedLooks));
};

export const isLookSaved = (outfitName: string): boolean => {
  const looks = getSavedLooks();
  return looks.some(l => l.outfit.name === outfitName);
};

// === Run Count for Hidden Feature ===

export const getRunCount = (): number => {
    try {
        const count = localStorage.getItem(RUN_COUNT_KEY);
        return count ? parseInt(count, 10) : 0;
    } catch (error) {
        console.error("Failed to read run count from localStorage", error);
        return 0;
    }
};

export const incrementRunCount = () => {
    const currentCount = getRunCount();
    localStorage.setItem(RUN_COUNT_KEY, (currentCount + 1).toString());
};

// === Premium Status ===

const PREMIUM_KEY = 'moncheri-premium';
const FREE_VIZ_KEY = 'moncheri-free-viz-used';
export const FREE_RUNS_LIMIT = 3;
export const FREE_VIZ_PER_SESSION = 1;

export const isPremiumUser = (): boolean => {
    if (DEV_MODE) return true;
    try {
        return localStorage.getItem(PREMIUM_KEY) === 'true';
    } catch (error) {
        return false;
    }
};

export const setPremiumStatus = (status: boolean) => {
    localStorage.setItem(PREMIUM_KEY, status.toString());
};

export const hasReachedFreeLimit = (): boolean => {
    if (DEV_MODE) return false;
    if (isPremiumUser()) return false;
    return getRunCount() >= FREE_RUNS_LIMIT;
};

// === Free Visualization Tracking ===

export const getFreeVizCount = (): number => {
    try {
        const count = localStorage.getItem(FREE_VIZ_KEY);
        return count ? parseInt(count, 10) : 0;
    } catch {
        return 0;
    }
};

export const incrementFreeVizCount = () => {
    localStorage.setItem(FREE_VIZ_KEY, (getFreeVizCount() + 1).toString());
};

export const resetFreeVizCount = () => {
    localStorage.setItem(FREE_VIZ_KEY, '0');
};

export const canVisualize = (): boolean => {
    if (DEV_MODE) return true;
    if (isPremiumUser()) return true;
    return getFreeVizCount() < FREE_VIZ_PER_SESSION;
};
```

### services/achievementService.ts
```tsx
// Style Achievement Service for MonChéri
// Creates engaging, fashion-forward achievements instead of boring tokens

import { StyleAchievement } from '../components/StyleNotification';
import { sendNotification, isNotificationEnabled } from './notificationService';

const ACHIEVEMENTS_KEY = 'moncheri-achievements';
const PROGRESS_KEY = 'moncheri-style-progress';

export interface StyleProgress {
  looksGenerated: number;
  looksSaved: number;
  outfitsVisualized: number;
  trendsUnlocked: number;
  seasonsExplored: number;
}

// Achievement definitions - fashion-forward and inspiring
const ACHIEVEMENT_CATALOG: Record<string, Omit<StyleAchievement, 'id'>> = {
  // First-time achievements
  'first-look': {
    title: 'Style Awakening',
    message: 'Your fashion journey begins. The runway awaits.',
    icon: '✨',
    tier: 'bronze',
  },
  'first-save': {
    title: 'Curator\'s Eye',
    message: 'You\'ve saved your first look. Your personal collection begins.',
    icon: '💫',
    tier: 'bronze',
  },
  'first-visualize': {
    title: 'Vision Board',
    message: 'Seeing is believing. Your outfit has come to life.',
    icon: '🪞',
    tier: 'bronze',
  },
  
  // Milestone achievements
  'looks-5': {
    title: 'Style Explorer',
    message: '5 looks generated! Your fashion instincts are sharpening.',
    icon: '🧭',
    tier: 'silver',
  },
  'looks-10': {
    title: 'Runway Regular',
    message: '10 looks! The fashion houses are taking notice.',
    icon: '👑',
    tier: 'gold',
  },
  'looks-25': {
    title: 'Style Icon',
    message: '25 looks! You\'re officially a MonChéri connoisseur.',
    icon: '🌟',
    tier: 'platinum',
  },
  
  'saves-3': {
    title: 'Collection Started',
    message: '3 saved looks. Your wardrobe vision is taking shape.',
    icon: '📸',
    tier: 'silver',
  },
  'saves-10': {
    title: 'Fashion Archivist',
    message: '10 saved looks! You could curate a boutique.',
    icon: '🏛️',
    tier: 'gold',
  },
  
  // Special unlocks
  'hidden-trend': {
    title: 'Trendsetter Unlocked',
    message: 'You\'ve discovered the hidden Future Forward collection.',
    icon: '🔮',
    tier: 'platinum',
  },
  'seasonal-explorer': {
    title: 'Season\'s Greetings',
    message: 'You\'ve explored a seasonal collection. Style knows no calendar.',
    icon: '🍂',
    tier: 'gold',
  },
  
  // Engagement achievements
  'visualize-3': {
    title: 'Virtual Fitting Room',
    message: '3 outfits visualized. You\'re mastering the art of try-before-you-buy.',
    icon: '🎨',
    tier: 'silver',
  },
  'daily-return': {
    title: 'Fashion Devotee',
    message: 'Welcome back, style maven. Consistency is chic.',
    icon: '💋',
    tier: 'silver',
  },
};

// Get current progress
export const getStyleProgress = (): StyleProgress => {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    return saved ? JSON.parse(saved) : {
      looksGenerated: 0,
      looksSaved: 0,
      outfitsVisualized: 0,
      trendsUnlocked: 0,
      seasonsExplored: 0,
    };
  } catch {
    return {
      looksGenerated: 0,
      looksSaved: 0,
      outfitsVisualized: 0,
      trendsUnlocked: 0,
      seasonsExplored: 0,
    };
  }
};

// Get unlocked achievement IDs
const getUnlockedAchievements = (): string[] => {
  try {
    const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Save achievement as unlocked
const saveAchievement = (id: string): void => {
  const unlocked = getUnlockedAchievements();
  if (!unlocked.includes(id)) {
    unlocked.push(id);
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlocked));
  }
};

// Save progress
const saveProgress = (progress: StyleProgress): void => {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

// Check and unlock achievement
const tryUnlockAchievement = (id: string): StyleAchievement | null => {
  const unlocked = getUnlockedAchievements();
  if (unlocked.includes(id)) return null;
  
  const achievementDef = ACHIEVEMENT_CATALOG[id];
  if (!achievementDef) return null;
  
  saveAchievement(id);
  
  // Also send push notification if enabled
  if (isNotificationEnabled()) {
    sendNotification(
      `${achievementDef.icon} ${achievementDef.title}`,
      achievementDef.message
    );
  }
  
  return { id, ...achievementDef };
};

// Action handlers that return achievements to show
export const recordLookGenerated = (): StyleAchievement | null => {
  const progress = getStyleProgress();
  progress.looksGenerated++;
  saveProgress(progress);
  
  // Check for achievements
  if (progress.looksGenerated === 1) return tryUnlockAchievement('first-look');
  if (progress.looksGenerated === 5) return tryUnlockAchievement('looks-5');
  if (progress.looksGenerated === 10) return tryUnlockAchievement('looks-10');
  if (progress.looksGenerated === 25) return tryUnlockAchievement('looks-25');
  
  return null;
};

export const recordLookSaved = (): StyleAchievement | null => {
  const progress = getStyleProgress();
  progress.looksSaved++;
  saveProgress(progress);
  
  if (progress.looksSaved === 1) return tryUnlockAchievement('first-save');
  if (progress.looksSaved === 3) return tryUnlockAchievement('saves-3');
  if (progress.looksSaved === 10) return tryUnlockAchievement('saves-10');
  
  return null;
};

export const recordOutfitVisualized = (): StyleAchievement | null => {
  const progress = getStyleProgress();
  progress.outfitsVisualized++;
  saveProgress(progress);
  
  if (progress.outfitsVisualized === 1) return tryUnlockAchievement('first-visualize');
  if (progress.outfitsVisualized === 3) return tryUnlockAchievement('visualize-3');
  
  return null;
};

export const recordHiddenTrendUnlocked = (): StyleAchievement | null => {
  const progress = getStyleProgress();
  if (progress.trendsUnlocked === 0) {
    progress.trendsUnlocked++;
    saveProgress(progress);
    return tryUnlockAchievement('hidden-trend');
  }
  return null;
};

export const recordSeasonalExplored = (): StyleAchievement | null => {
  const progress = getStyleProgress();
  if (progress.seasonsExplored === 0) {
    progress.seasonsExplored++;
    saveProgress(progress);
    return tryUnlockAchievement('seasonal-explorer');
  }
  return null;
};

```

### services/notificationService.ts
```tsx
// Push Notification Service for MonChéri
// Handles browser notification permissions and sending notifications

const NOTIFICATION_KEY = 'moncheri-notifications-enabled';

export const isNotificationSupported = (): boolean => {
  return 'Notification' in window;
};

export const getNotificationPermission = (): NotificationPermission | 'unsupported' => {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
};

export const isNotificationEnabled = (): boolean => {
  try {
    return localStorage.getItem(NOTIFICATION_KEY) === 'true';
  } catch {
    return false;
  }
};

export const setNotificationEnabled = (enabled: boolean): void => {
  localStorage.setItem(NOTIFICATION_KEY, enabled.toString());
};

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!isNotificationSupported()) {
    console.warn('Push notifications are not supported in this browser');
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setNotificationEnabled(true);
      // Send a welcome notification
      sendNotification(
        '✨ MonChéri Notifications Enabled!',
        "You'll be the first to know about new hidden trends and exclusive style paths."
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
};

export const sendNotification = (title: string, body: string, icon?: string): void => {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return;
  }

  try {
    new Notification(title, {
      body,
      icon: icon || '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'moncheri-notification',
      requireInteraction: false,
    });
  } catch (error) {
    console.error('Error sending notification:', error);
  }
};

// Pre-defined notification messages for hidden trends
export const HIDDEN_TREND_NOTIFICATIONS = [
  {
    title: '🔮 New Hidden Trend Unlocked!',
    body: 'Your style journey has revealed a secret path. Check your Hidden Trend section!',
  },
  {
    title: '✨ Exclusive Style Path Available',
    body: 'A new avant-garde look is waiting for you. Explore your hidden trends now!',
  },
  {
    title: '🚀 Future Forward Look Detected',
    body: 'Your fashion instincts have unlocked something special. Come see what awaits!',
  },
];

export const sendRandomHiddenTrendNotification = (): void => {
  const notification = HIDDEN_TREND_NOTIFICATIONS[
    Math.floor(Math.random() * HIDDEN_TREND_NOTIFICATIONS.length)
  ];
  sendNotification(notification.title, notification.body);
};

// Token milestone notifications
const TOKEN_MILESTONE_MESSAGES: Record<number, { title: string; body: string }> = {
  25: {
    title: '🪙 25 Tokens Earned!',
    body: "You're styling like a pro! Keep exploring looks to earn more.",
  },
  50: {
    title: '🌟 50 Tokens Milestone!',
    body: "Half a century of style tokens! You're becoming a fashion connoisseur.",
  },
  100: {
    title: '💎 100 Token Club!',
    body: "Triple digits! You've officially graduated to MonChéri Elite status.",
  },
  250: {
    title: '🏆 250 Tokens — Style Legend!',
    body: "A quarter thousand tokens! Your fashion instincts are unmatched.",
  },
  500: {
    title: '👑 500 Tokens — Fashion Royalty!',
    body: "You've reached the pinnacle of MonChéri engagement. Truly iconic!",
  },
};

export const sendTokenMilestoneNotification = (milestone: number): void => {
  const message = TOKEN_MILESTONE_MESSAGES[milestone];
  if (message) {
    sendNotification(message.title, message.body);
  }
};

export const sendTokenEarnedNotification = (amount: number, action: string): void => {
  sendNotification(
    `🪙 +${amount} MonChéri Tokens!`,
    action
  );
};

```

### services/trendService.ts
```tsx
// Real Fashion Trends 2025-2026
// Curated from Vogue, Harper's Bazaar, Marie Claire, and runway shows

export interface TrendInfo {
  name: string;
  description: string;
  designers: string[];
  colors: string[];
  season: 'SS25' | 'FW25' | 'SS26' | 'FW26' | 'all';
}

// Key color trends for 2025-2026
export const TRENDING_COLORS_2025_2026 = [
  { name: 'Chocolate Brown', hex: '#3D2314', season: 'FW25', designers: ['Max Mara', 'Schiaparelli', 'Tod\'s'] },
  { name: 'Burgundy', hex: '#800020', season: 'FW25', designers: ['Valentino', 'Gucci', 'Bottega Veneta'] },
  { name: 'Mocha Mousse', hex: '#A47149', season: 'SS25', designers: ['Loro Piana', 'The Row'] },
  { name: 'Cardinal Red', hex: '#C41E3A', season: 'FW25', designers: ['Gucci', 'Dior', 'Saint Laurent'] },
  { name: 'Tangerine', hex: '#FF9966', season: 'SS25', designers: ['Hermès', 'Valentino'] },
  { name: 'Powder Blue', hex: '#B0E0E6', season: 'SS25', designers: ['Prabal Gurung', 'Chloé'] },
  { name: 'Frog Green', hex: '#4F7942', season: 'SS26', designers: ['Sandy Liang', 'Victoria Beckham'] },
  { name: 'Marigold', hex: '#EAA221', season: 'SS25', designers: ['Prada', 'Ferragamo'] },
  { name: 'Amethyst Violet', hex: '#9966CC', season: 'FW25', designers: ['Versace', 'Balenciaga'] },
  { name: 'Winter White', hex: '#F5F5F5', season: 'FW25', designers: ['The Row', 'Jil Sander'] },
  { name: '24K Gold', hex: '#FFD700', season: 'all', designers: ['Bottega Veneta', 'Saint Laurent', 'Gabriela Hearst'] },
  { name: 'Periwinkle', hex: '#CCCCFF', season: 'SS26', designers: ['Stella McCartney', 'Tod\'s'] },
];

// Key silhouette and style trends
export const TRENDING_SILHOUETTES_2025_2026: TrendInfo[] = [
  {
    name: 'Bubble Silhouettes',
    description: 'Voluminous bubble hems, balloon pants, and sculptural poof dresses',
    designers: ['JW Anderson', 'Simone Rocha', 'Vicera'],
    colors: ['Powder Blue', 'Winter White', 'Marigold'],
    season: 'SS25',
  },
  {
    name: 'Romantic Ruffles',
    description: 'Cascading ruffles on blouses, skirts, and dresses with soft movement',
    designers: ['Zimmermann', 'Erdem', 'Chloé'],
    colors: ['Powder Blue', 'Tea Rose', 'Winter White'],
    season: 'SS25',
  },
  {
    name: 'Gothic Romance',
    description: 'Dark lace, dramatic velvet, and moody Victorian-inspired pieces',
    designers: ['Rodarte', 'Alexander McQueen', 'Ann Demeulemeester'],
    colors: ['Burgundy', 'Amethyst Violet', 'Chocolate Brown'],
    season: 'FW25',
  },
  {
    name: 'Elevated Athleisure',
    description: 'Sporty sophistication with tank tops, windbreakers, and polo dresses',
    designers: ['Ralph Lauren', 'Ferragamo', 'Lacoste', 'Ganni'],
    colors: ['Winter White', 'Tangerine', 'Cardinal Red'],
    season: 'SS25',
  },
  {
    name: 'Quiet Luxury',
    description: 'Understated elegance with refined fabrics and minimal branding',
    designers: ['The Row', 'Loro Piana', 'Brunello Cucinelli'],
    colors: ['Mocha Mousse', 'Chocolate Brown', 'Winter White'],
    season: 'all',
  },
  {
    name: 'Power Tailoring',
    description: 'Sculpted shoulders, nipped waists, and structured blazers',
    designers: ['Saint Laurent', 'Balenciaga', 'Bottega Veneta'],
    colors: ['Cardinal Red', 'Burgundy', 'Chocolate Brown'],
    season: 'FW25',
  },
  {
    name: 'Sheer Layers',
    description: 'Transparent organza, mesh tops, and naked dressing in wearable forms',
    designers: ['Dior', 'Valentino', 'Mugler'],
    colors: ['Powder Blue', 'Winter White', 'Periwinkle'],
    season: 'SS26',
  },
  {
    name: 'Leopard Everything',
    description: 'Animal prints from outerwear to accessories, especially leopard',
    designers: ['Alaïa', 'Dolce & Gabbana', 'Roberto Cavalli'],
    colors: ['Chocolate Brown', 'Mocha Mousse', 'Marigold'],
    season: 'FW25',
  },
  {
    name: 'Low-Rise Revival',
    description: 'Low-slung pants, bumster jeans, and hip-hugging silhouettes',
    designers: ['Miu Miu', 'Blumarine', 'Alexander Wang'],
    colors: ['Frog Green', 'Tangerine', 'Cardinal Red'],
    season: 'FW25',
  },
  {
    name: 'Coquette Core',
    description: 'Feminine bows, lace details, and playful girlish accents',
    designers: ['Simone Rocha', 'Sandy Liang', 'Shushu/Tong'],
    colors: ['Powder Blue', 'Tea Rose', 'Periwinkle'],
    season: 'SS25',
  },
  {
    name: 'Safari Chic',
    description: 'Khaki tones, utility pockets, and expedition-inspired styling',
    designers: ['Isabel Marant', 'Burberry', 'Max Mara'],
    colors: ['Mocha Mousse', 'Frog Green', 'Winter White'],
    season: 'SS26',
  },
  {
    name: 'Velvet Luxe',
    description: 'Sumptuous velvet in blazers, trousers, and evening gowns',
    designers: ['Tom Ford', 'Armani', 'Etro'],
    colors: ['Burgundy', 'Amethyst Violet', 'Chocolate Brown'],
    season: 'FW25',
  },
];

// Key accessory trends
export const TRENDING_ACCESSORIES_2025_2026 = [
  { name: 'Chunky Boots', description: 'Platform soles and rugged details', season: 'FW25' },
  { name: 'Squishy Bags', description: 'Soft, oversized totes and pouches', season: 'FW25' },
  { name: 'Furry Everything', description: 'Faux fur trims on bags, shoes, and coats', season: 'FW25' },
  { name: 'Statement Belts', description: 'Wide belts and multi-belt styling', season: 'all' },
  { name: 'Bow Shoes', description: 'Feminine bows on heels and flats', season: 'SS25' },
  { name: 'Beaded Accessories', description: 'Beaded bags, jewelry, and trim details', season: 'SS26' },
  { name: 'Oversized Sunglasses', description: 'Big frames for dramatic effect', season: 'SS26' },
  { name: 'Woven Accessories', description: 'Artisanal woven bags and sandals', season: 'SS26' },
];

// Get current season based on date
export const getCurrentSeason = (): 'SS25' | 'FW25' | 'SS26' | 'FW26' => {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  
  // Fashion shows are ahead of actual seasons
  if (year >= 2026) {
    return month >= 3 && month <= 8 ? 'SS26' : 'FW26';
  }
  return month >= 3 && month <= 8 ? 'SS25' : 'FW25';
};

// Get relevant trends for the current period
export const getCurrentTrends = (): TrendInfo[] => {
  const season = getCurrentSeason();
  return TRENDING_SILHOUETTES_2025_2026.filter(
    t => t.season === season || t.season === 'all'
  );
};

// Get a curated trend brief for AI prompts
export const getTrendBrief = (): string => {
  const season = getCurrentSeason();
  const relevantTrends = TRENDING_SILHOUETTES_2025_2026
    .filter(t => t.season === season || t.season === 'all')
    .slice(0, 5);
  
  const relevantColors = TRENDING_COLORS_2025_2026
    .filter(c => c.season === season || c.season === 'all')
    .slice(0, 6);

  const accessories = TRENDING_ACCESSORIES_2025_2026
    .filter(a => a.season === season || a.season === 'all')
    .slice(0, 4);

  let brief = `**CURRENT RUNWAY TRENDS (${season}):**\n\n`;
  
  brief += `**KEY SILHOUETTES:**\n`;
  relevantTrends.forEach(t => {
    brief += `- ${t.name}: ${t.description} (seen at ${t.designers.slice(0, 2).join(', ')})\n`;
  });
  
  brief += `\n**TRENDING COLORS:**\n`;
  relevantColors.forEach(c => {
    brief += `- ${c.name} (${c.designers.slice(0, 2).join(', ')})\n`;
  });

  brief += `\n**HOT ACCESSORIES:**\n`;
  accessories.forEach(a => {
    brief += `- ${a.name}: ${a.description}\n`;
  });

  return brief;
};

// Get random featured trend for display
export const getRandomFeaturedTrend = (): TrendInfo => {
  const trends = getCurrentTrends();
  return trends[Math.floor(Math.random() * trends.length)];
};

```

### services/tokenService.ts
```tsx
// Token Service for MonChéri Gamification
// Manages user tokens earned through app engagement

const TOKEN_BALANCE_KEY = 'moncheri-token-balance';
const TOKEN_HISTORY_KEY = 'moncheri-token-history';
const NOTIFIED_MILESTONES_KEY = 'moncheri-notified-milestones';

export type TokenAction = 
  | 'GENERATE_OUTFITS'
  | 'SAVE_LOOK'
  | 'VISUALIZE_OUTFIT'
  | 'RATE_OUTFIT'
  | 'SHARE_LOOK'
  | 'UNLOCK_HIDDEN_TREND'
  | 'SEASONAL_COLLECTION';

export interface TokenEvent {
  action: TokenAction;
  amount: number;
  timestamp: number;
  description: string;
}

// Token rewards for each action
const TOKEN_REWARDS: Record<TokenAction, { amount: number; description: string }> = {
  GENERATE_OUTFITS: { amount: 10, description: '🎨 Generated new looks' },
  SAVE_LOOK: { amount: 5, description: '⭐ Saved a look' },
  VISUALIZE_OUTFIT: { amount: 3, description: '✨ Visualized an outfit' },
  RATE_OUTFIT: { amount: 2, description: '💫 Rated a look' },
  SHARE_LOOK: { amount: 5, description: '📤 Shared your style' },
  UNLOCK_HIDDEN_TREND: { amount: 15, description: '🔮 Unlocked hidden trend' },
  SEASONAL_COLLECTION: { amount: 8, description: '🌟 Explored seasonal looks' },
};

const MILESTONES = [25, 50, 100, 250, 500];

export const getTokenBalance = (): number => {
  try {
    const balance = localStorage.getItem(TOKEN_BALANCE_KEY);
    return balance ? parseInt(balance, 10) : 0;
  } catch {
    return 0;
  }
};

export const getTokenHistory = (): TokenEvent[] => {
  try {
    const history = localStorage.getItem(TOKEN_HISTORY_KEY);
    if (history) {
      const events = JSON.parse(history) as TokenEvent[];
      return events.slice(0, 10); // Keep only last 10 events
    }
    return [];
  } catch {
    return [];
  }
};

const getNotifiedMilestones = (): number[] => {
  try {
    const milestones = localStorage.getItem(NOTIFIED_MILESTONES_KEY);
    return milestones ? JSON.parse(milestones) : [];
  } catch {
    return [];
  }
};

const setNotifiedMilestones = (milestones: number[]): void => {
  localStorage.setItem(NOTIFIED_MILESTONES_KEY, JSON.stringify(milestones));
};

export const addTokens = (action: TokenAction): { newBalance: number; amountAdded: number; milestone: number | null } => {
  const reward = TOKEN_REWARDS[action];
  const currentBalance = getTokenBalance();
  const newBalance = currentBalance + reward.amount;
  
  // Save new balance
  localStorage.setItem(TOKEN_BALANCE_KEY, newBalance.toString());
  
  // Add to history
  const history = getTokenHistory();
  const newEvent: TokenEvent = {
    action,
    amount: reward.amount,
    timestamp: Date.now(),
    description: reward.description,
  };
  history.unshift(newEvent);
  localStorage.setItem(TOKEN_HISTORY_KEY, JSON.stringify(history.slice(0, 10)));
  
  // Check for milestone
  const notifiedMilestones = getNotifiedMilestones();
  let reachedMilestone: number | null = null;
  
  for (const milestone of MILESTONES) {
    if (newBalance >= milestone && !notifiedMilestones.includes(milestone)) {
      reachedMilestone = milestone;
      notifiedMilestones.push(milestone);
      setNotifiedMilestones(notifiedMilestones);
      break; // Only notify one milestone at a time
    }
  }
  
  return { newBalance, amountAdded: reward.amount, milestone: reachedMilestone };
};

export const getRewardAmount = (action: TokenAction): number => {
  return TOKEN_REWARDS[action].amount;
};

```

### components/Banner.tsx
```tsx
import React from 'react';

interface BannerProps {
  title: string;
  subtitle: string;
  narratorLine: string;
  sourceLine: string;
  onClose: () => void;
}

const Banner: React.FC<BannerProps> = ({ title, subtitle, narratorLine, sourceLine, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      style={{ animationDuration: '0.3s' }}
      onClick={onClose}
    >
      <div className="bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 rounded-2xl shadow-2xl w-full max-w-md text-center p-8 border-2 border-amber-300" onClick={e => e.stopPropagation()}>
        <h2 className="text-4xl font-bold font-serif">{title}</h2>
        {subtitle && <p className="mt-2 text-lg text-amber-100">{subtitle}</p>}
        {narratorLine && <p className="mt-6 text-md italic text-amber-200">"{narratorLine}"</p>}
        {sourceLine && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-amber-300">{sourceLine}</p>}
        <button 
          onClick={onClose}
          className="mt-8 py-2 px-6 bg-gray-900/80 text-white font-bold rounded-full hover:bg-black transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Banner;

```

### components/CameraCapture.tsx
```tsx
import React, { useRef, useEffect, useState } from 'react';

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);

  useEffect(() => {
    let activeStream: MediaStream | null = null;
    const startCamera = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("Camera API not supported by this browser.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
        activeStream = stream;
        setStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            setIsCameraReady(true);
          };
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        if (err instanceof DOMException) {
            switch (err.name) {
                case "NotFoundError":
                    setError("No camera found. Please connect a camera and try again.");
                    break;
                case "NotAllowedError":
                    setError("Camera access denied. Please allow camera access in your browser settings.");
                    break;
                case "NotReadableError":
                    setError("Camera is already in use by another application.");
                    break;
                default:
                    setError("Could not access camera. Please check permissions.");
                    break;
            }
        } else {
             setError("An unknown error occurred while accessing the camera.");
        }
      }
    };

    startCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        // Flip the image horizontally for a mirror effect
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], `moncheri-capture-${Date.now()}.jpg`, { type: 'image/jpeg' });
            onCapture(file);
          }
        }, 'image/jpeg', 0.95);
      }
    }
  };

  return (
    <div className="relative w-full aspect-square bg-gray-900 rounded-md overflow-hidden flex items-center justify-center text-white">
        <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 transform scale-x-[-1] ${isCameraReady ? 'opacity-100' : 'opacity-0'}`}
        />
        <canvas ref={canvasRef} className="hidden" />

        {error && 
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center p-4">
                <p className="text-white text-center text-sm">{error}</p>
            </div>
        }

        {!isCameraReady && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/50">
                <svg className="animate-spin h-8 w-8 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-sm">Starting Camera...</p>
            </div>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-4">
            <button
                onClick={handleCapture}
                disabled={!isCameraReady}
                className="w-16 h-16 rounded-full bg-white flex items-center justify-center ring-4 ring-white/30 ring-offset-4 ring-offset-black/50 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform duration-200 active:scale-90"
                aria-label="Take photo"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </button>
        </div>

        <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/40 text-white backdrop-blur-sm hover:bg-black/60 transition-colors z-20"
            aria-label="Close camera"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
    </div>
  );
};

export default CameraCapture;
```

### components/CommentaryBox.tsx
```tsx
import React, { useEffect, useState } from 'react';

interface CommentaryBoxProps {
  narratorLine: string;
  sourceLine: string;
  onDismiss: () => void;
}

const CommentaryBox: React.FC<CommentaryBoxProps> = ({ narratorLine, sourceLine, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (narratorLine || sourceLine) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Add a delay for the fade-out animation to complete before calling dismiss
        setTimeout(onDismiss, 300); 
      }, 5000); // Dismiss after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [narratorLine, sourceLine, onDismiss]);

  if (!narratorLine && !sourceLine) return null;

  return (
    <div 
      className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm p-4 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700 text-center">
        {narratorLine && <p className="text-sm italic text-gray-600 dark:text-gray-300">"{narratorLine}"</p>}
        {sourceLine && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{sourceLine}</p>}
      </div>
    </div>
  );
};

export default CommentaryBox;

```

### components/GlossyLipsIcon.tsx
```tsx
import React from 'react';

interface GlossyLipsIconProps {
  className?: string;
}

const GlossyLipsIcon: React.FC<GlossyLipsIconProps> = ({ className }) => {
  return (
    <span 
      className={`inline-block ${className}`}
      style={{
        color: '#FF69B4', // Hot Pink
        textShadow: 'none',
      }}
    >
      <span className="sr-only">MonChéri Elite Fashion Logo</span>
      🫦
    </span>
  );
};

export default GlossyLipsIcon;
```

### components/Header.tsx
```tsx
import React, { useState, useEffect } from 'react';
import { Theme } from '../types';
import GlossyLipsIcon from './GlossyLipsIcon';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  onShowSavedClick: () => void;
}

const chicSubtitles = [
  "Runway-ready looks. For everyone.",
  "Designer style, now on your terms.",
  "Every face, top-tier fashion.",
  "Walk like a model. Dress like the pros.",
  "High couture, no gatekeeping.",
  "Your look. Their runway."
];


const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onShowSavedClick }) => {
  const [subtitle, setSubtitle] = useState('');

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * chicSubtitles.length);
    setSubtitle(chicSubtitles[randomIndex]);
  }, []);

  const ThemeIcon = () => {
    switch (theme) {
      case 'dark':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        );
      case 'sunset':
        return <span className="text-xl sm:text-2xl" role="img" aria-label="sunset">🌅</span>;
      case 'ocean':
        return <span className="text-xl sm:text-2xl" role="img" aria-label="ocean wave">🌊</span>;
      case 'synthwave':
        return <span className="text-xl sm:text-2xl" role="img" aria-label="crystal ball">🔮</span>;
      case 'light':
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        );
    }
  };
  
  return (
    <header className="py-2 sm:py-4 flex items-center justify-between">
      {/* Left-aligned title */}
      <div className="flex items-center gap-2 sm:gap-3">
        <GlossyLipsIcon className="text-2xl sm:text-3xl" />
        <div>
            <h1 className="text-base sm:text-xl md:text-2xl font-bold font-serif text-gray-800 dark:text-gray-100">
                MonChéri <span className="text-gold-500 hidden sm:inline">Elite Fashion</span><span className="text-gold-500 sm:hidden">Elite</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs hidden md:block">{subtitle}</p>
        </div>
      </div>

      {/* Right-aligned buttons */}
      <div className="flex items-center gap-1.5 sm:gap-3">
        <button
          onClick={onShowSavedClick}
          className="p-1.5 sm:p-2 rounded-full bg-gray-500/10 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200 hover:bg-gray-500/20 dark:hover:bg-gray-600/50 transition-colors"
          aria-label="Show saved looks"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        </button>
        <button
          onClick={toggleTheme}
          className="h-9 w-9 sm:h-11 sm:w-11 flex items-center justify-center rounded-full bg-gray-500/10 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200 hover:bg-gray-500/20 dark:hover:bg-gray-600/50 transition-colors"
          aria-label="Toggle theme"
        >
          <ThemeIcon />
        </button>
      </div>
    </header>
  );
};

export default Header;

```

### components/ImageEditor.tsx
```tsx

```

### components/ImageModal.tsx
```tsx
import React, { useEffect } from 'react';

interface ImageModalProps {
  src: string;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ src, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
      style={{ animationDuration: '0.2s' }}
    >
      {/* 
        This container is centered by the parent flexbox. 
        It has max-width and max-height to ensure it never overflows the viewport.
        It is NOT a flex container itself, simplifying the layout.
      */}
      <div 
        className="relative max-w-[90vw] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image itself
      >
        {/*
          The image is set to fill this container (w-full, h-full).
          'object-contain' ensures the image scales down to fit within these bounds
          while maintaining its aspect ratio, preventing any cropping.
        */}
        <img src={src} alt="Full screen view" className="block w-full h-full object-contain rounded-lg shadow-2xl" />
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 h-10 w-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors focus:outline-none ring-2 ring-white/50"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ImageModal;
```

### components/LandingScreen.tsx
```tsx
import React, { useState, useEffect } from 'react';
import CameraCapture from './CameraCapture';
import GlossyLipsIcon from './GlossyLipsIcon';

interface LandingScreenProps {
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPhotoCapture: (file: File) => void;
}

const chicSubtitles = [
  "Runway-ready looks. For everyone.",
  "Designer style, now on your terms.",
  "Every face, top-tier fashion.",
  "Walk like a model. Dress like the pros.",
  "High couture, no gatekeeping.",
  "Your look. Their runway."
];


const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const LandingScreen: React.FC<LandingScreenProps> = ({ onFileChange, onPhotoCapture }) => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [subtitle, setSubtitle] = useState('');

  useEffect(() => {
    // Set a random subtitle on component mount
    setSubtitle(chicSubtitles[Math.floor(Math.random() * chicSubtitles.length)]);
    // Ensure the app is in dark mode for the landing screen aesthetic
    document.documentElement.classList.add('dark');
  }, []);


  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsCameraActive(false);
    onFileChange(e);
  };

  const handleCaptureAndClose = (file: File) => {
    onPhotoCapture(file);
    setIsCameraActive(false);
  };

  if (isCameraActive) {
    return (
        <div className="w-full max-w-lg mx-auto animate-fade-in">
            <CameraCapture onCapture={handleCaptureAndClose} onClose={() => setIsCameraActive(false)} />
        </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 animate-fade-in">
      {/* Main Hero Content */}
      <div className="flex flex-col items-center space-y-6 max-w-lg">
          <div className="animate-fade-slide-in-down">
            <GlossyLipsIcon className="text-6xl sm:text-9xl mb-4 sm:mb-8" />
          </div>
          <div className="animate-fade-slide-in-up" style={{ animationDelay: '100ms' }}>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-display text-white">
                MonChéri <span style={{ color: '#D6BA75' }}>Elite</span> Fashion
            </h1>
            <p className="text-white/65 text-sm sm:text-base md:text-lg mt-2 sm:mt-4 font-sans">{subtitle}</p>
          </div>
          
          {/* Action buttons */}
          <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0 animate-fade-slide-in-up" style={{ animationDelay: '200ms' }}>
            
            <label 
              htmlFor="photo-upload-landing" 
              className="flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-2.5 sm:py-3 w-full sm:w-64 rounded-full bg-transparent border border-white/20 text-white font-semibold text-sm sm:text-base cursor-pointer transition-all duration-300 btn-hover-glow"
            >
              <UploadIcon />
              <span>Upload Your Look</span>
              <input id="photo-upload-landing" name="photo-upload-landing" type="file" className="sr-only" accept="image/*" onChange={handleFileSelect} />
            </label>
            
            <button
              onClick={() => setIsCameraActive(true)}
              type="button"
              className="flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-2.5 sm:py-3 w-full sm:w-64 rounded-full bg-transparent border border-white/20 text-white font-semibold text-sm sm:text-base transition-all duration-300 btn-hover-glow"
            >
              <CameraIcon />
              <span>Use Camera</span>
            </button>
          </div>
      </div>
    </div>
  );
};

export default LandingScreen;
```

### components/LoadingSpinner.tsx
```tsx
import React, { useState, useEffect, useRef } from 'react';
import GlossyLipsIcon from './GlossyLipsIcon';

const fashionQuotes = [
  "\"Fashion is the armor to survive everyday life.\" — Bill Cunningham",
  "\"Style is a way to say who you are without speaking.\" — Rachel Zoe",
  "\"Elegance is elimination.\" — Cristóbal Balenciaga",
  "\"In a world full of trends, remain a classic.\" — Iman",
  "\"Fashion is about dressing according to what's fashionable. Style is more about being yourself.\" — Oscar de la Renta",
  "\"Simplicity is the keynote of all true elegance.\" — Coco Chanel",
  "\"Fashion is instant language.\" — Miuccia Prada",
  "\"I don't design clothes. I design dreams.\" — Ralph Lauren",
];

const designerReferences = [
  "Consulting the Maison Valentino archives...",
  "Drawing inspiration from Dior's New Look...",
  "Channeling Virgil Abloh's Off-White vision...",
  "Exploring Alexander McQueen's dramatic silhouettes...",
  "Referencing Phoebe Philo's minimalist elegance...",
  "Studying Jacquemus' Mediterranean aesthetic...",
  "Analyzing Bottega Veneta's quiet luxury...",
  "Reviewing Balenciaga's avant-garde collections...",
];

const storeInspirations = [
  "Browsing the racks at Bergdorf Goodman...",
  "Scouting looks from the Harrods archives...",
  "Curating pieces inspired by Dover Street Market...",
  "Pulling references from Selfridges' edit...",
  "Exploring Le Bon Marché's curation...",
  "Reviewing Saks Fifth Avenue's top picks...",
  "Checking Net-a-Porter's trending selection...",
  "Studying Mytheresa's designer lineup...",
];

const mainMessages = [
  ...designerReferences,
  ...storeInspirations,
];

const subMessages = [
  ...fashionQuotes,
  "Matching runway trends to your personal style.",
  "Your digital stylist is crafting the perfect look.",
  "Blending haute couture with ready-to-wear magic.",
  "Creating looks worthy of the front row.",
];


const LoadingSpinner: React.FC = () => {
  const [mainMessage, setMainMessage] = useState(mainMessages[0]);
  const [subMessage, setSubMessage] = useState(subMessages[0]);
  const [isFading, setIsFading] = useState(false);

  // Using refs to hold the current messages to avoid including them in the useEffect dependency array
  const mainMessageRef = useRef(mainMessage);
  mainMessageRef.current = mainMessage;
  const subMessageRef = useRef(subMessage);
  subMessageRef.current = subMessage;

  useEffect(() => {
    // Set initial random messages
    setMainMessage(mainMessages[Math.floor(Math.random() * mainMessages.length)]);
    setSubMessage(subMessages[Math.floor(Math.random() * subMessages.length)]);

    const interval = setInterval(() => {
        setIsFading(true);
        setTimeout(() => {
            let newMain: string;
            do {
                newMain = mainMessages[Math.floor(Math.random() * mainMessages.length)];
            } while (mainMessages.length > 1 && newMain === mainMessageRef.current);
            
            let newSub: string;
            do {
                newSub = subMessages[Math.floor(Math.random() * subMessages.length)];
            } while (subMessages.length > 1 && newSub === subMessageRef.current);

            setMainMessage(newMain);
            setSubMessage(newSub);
            setIsFading(false);
        }, 300); // Corresponds to transition duration
    }, 2800); // 2.5s visible + 0.3s transition

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center my-12 text-center">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-gold-500/20 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-gold-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-3xl animate-emoji-pulse">
          <GlossyLipsIcon />
        </div>
      </div>
      <div className="h-16 flex flex-col justify-center"> {/* Fixed height container to prevent layout shift */}
        <p className={`mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          {mainMessage}
        </p>
        <p className={`text-gray-500 dark:text-gray-400 transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          {subMessage}
        </p>
      </div>
      {/* Patience notification */}
      <div className="mt-6 max-w-sm mx-auto p-4 bg-gold-500/10 border border-gold-500/30 rounded-xl text-center">
        <p className="text-sm font-semibold text-gold-600 dark:text-gold-400 mb-1">
          ✨ Your personalized collection is loading...
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          We're crafting multiple outfit options for you. Once ready, you'll be able to <strong>scroll through all looks</strong> using the arrows or swipe gestures!
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;

```

### components/OutfitCard.tsx
```tsx
import React, { useState, useEffect, useRef } from 'react';
import { Outfit } from '../types';
import { editImage } from '../services/geminiService'; // Corrected import path
import GlossyLipsIcon from './GlossyLipsIcon';

interface OutfitCardProps {
  outfit: Outfit;
  originalImageBase64: string | null;
  originalImageMimeType: string | null;
  age: number;
  gender: 'boy' | 'girl' | null;
  onSelect?: (outfit: Outfit) => void;
  isSelectable?: boolean;
  onGetVariations?: () => void;
  isPrimarySelection?: boolean;
  isVariationLoading?: boolean;
  variationError?: string | null;
  visualizedImage: string | null;
  onVisualizeComplete: (outfitName: string, imageUrl: string) => void;
  onImageClick: (imageUrl: string) => void;
  onSaveToggle: () => void;
  isSaved: boolean;
  isGlitching?: boolean;
  canVisualize?: boolean;
  onPremiumRequired?: () => void;
}

const STYLE_META = {
  'Luxury Edition': { icon: '💎', title: 'Luxury Edition' },
  'Contemporary Classic': { icon: '🏛️', title: 'Contemporary Classic' },
  'Trend Accent': { icon: '🔥', title: 'Trend Accent' },
  'Future Forward': { icon: '🚀', title: 'Future Forward' },
  'Halloween Couture': { icon: '🎃', title: 'Halloween Couture' },
  'Winter Éclat': { icon: '❄️', title: 'Winter Éclat' },
  "Valentine's Romance": { icon: '💕', title: "Valentine's Romance" },
  'Spring Bloom': { icon: '🌸', title: 'Spring Bloom' },
  'Summer Radiance': { icon: '☀️', title: 'Summer Radiance' },
  'NYE Glamour': { icon: '🥂', title: 'NYE Glamour' },
};

const trendsetterSynonyms = [
  'Runway Ready',
  'Avant-Garde',
  'Couture Vision',
  'Editorial Look',
  'Style Edit',
  'Future Classic'
];

const ItemIcon: React.FC<{category: string}> = ({ category }) => {
    const icons: {[key:string]: string} = {
        top: '👕',
        bottom: '👖',
        shoes: '👟',
        accessory: '🧢'
    }
    return <span className="mr-2">{icons[category] || '▫️'}</span>
}

const loadingMessages = [
    "Consulting the archives...",
    "Sketching couture concepts...",
    "Draping the digital mannequin...",
    "Tailoring your virtual look...",
    "Dialing the fashion houses...",
    "Polishing the pixels...",
    "Finalizing the fitting...",
    "Unleashing our inner editor...",
    "Beaming down a new look...",
    "Weaving some code couture...",
    "Rendering the runway...",
    "Warming up the AI's sketchbook...",
];

const OutfitCard: React.FC<OutfitCardProps> = ({ outfit, originalImageBase64, originalImageMimeType, age, gender, onSelect, isSelectable, onGetVariations, isPrimarySelection, visualizedImage, onVisualizeComplete, onImageClick, onSaveToggle, isSaved, isVariationLoading, variationError, isGlitching, canVisualize: canVizProp = true, onPremiumRequired }) => {
  const meta = STYLE_META[outfit.style];
  const [isVisualizing, setIsVisualizing] = useState<boolean>(false);
  const [visualizeError, setVisualizeError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState<string>(loadingMessages[0]);
  const loadingIntervalRef = useRef<number | null>(null);
  const [trendsetterTerm, setTrendsetterTerm] = useState<string>('');
  const [isSelectedAnimating, setIsSelectedAnimating] = useState(false);

  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
  const storageKey = `moncheri-rating:${outfit.name.replace(/\s+/g, '-')}`;

  useEffect(() => {
    setTrendsetterTerm(trendsetterSynonyms[Math.floor(Math.random() * trendsetterSynonyms.length)]);
    
    const savedRating = localStorage.getItem(storageKey);
    if (savedRating) {
        setRating(parseInt(savedRating, 10));
    }
  }, [outfit, storageKey]);

  useEffect(() => {
    if (isVisualizing) {
        // Set an initial random message
        setLoadingMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);

        loadingIntervalRef.current = window.setInterval(() => {
            setLoadingMessage(prevMessage => {
                let newMessage;
                do {
                    newMessage = loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
                } while (loadingMessages.length > 1 && newMessage === prevMessage);
                return newMessage;
            });
        }, 2500); // Change every 2.5 seconds
    } else {
        if (loadingIntervalRef.current) {
            clearInterval(loadingIntervalRef.current);
            loadingIntervalRef.current = null;
        }
    }

    return () => {
        if (loadingIntervalRef.current) {
            clearInterval(loadingIntervalRef.current);
        }
    };
  }, [isVisualizing]);

  const handleSetRating = (newRating: number) => {
    setRating(newRating);
    localStorage.setItem(storageKey, newRating.toString());
  };

  const handleVisualizeClick = async (e: React.MouseEvent) => {
    e.stopPropagation();

    // Gate visualization behind premium if free limit reached
    if (!canVizProp && !visualizedImage) {
      onPremiumRequired?.();
      return;
    }

    if (!originalImageBase64 || !originalImageMimeType) {
      setVisualizeError("Original image not found.");
      return;
    }

    setIsVisualizing(true);
    setVisualizeError(null);
  
    const isRevisualizing = !!visualizedImage;
    const itemsDescription = outfit.items.map(i => `${i.name} (${i.color})`).join(', ');
  
    const styleHint = outfit.style === 'Halloween Couture' ? 'Make it bold and dramatic — high-fashion Halloween costume.'
        : outfit.style === 'Winter Éclat' ? 'Elegant winter layering with luxurious outerwear and accessories.'
        : outfit.style === 'Future Forward' ? 'Futuristic and avant-garde — metallic fabrics, clean lines, tech-wear.'
        : outfit.style === "Valentine's Romance" ? 'Romantic reds, pinks, lace, and satin — dreamy date-night elegance.'
        : outfit.style === 'Spring Bloom' ? 'Fresh pastels, floral prints, and lightweight spring fabrics.'
        : outfit.style === 'Summer Radiance' ? 'Resort-luxe with bright colors, lightweight fabrics, Mediterranean vibes.'
        : outfit.style === 'NYE Glamour' ? 'Dazzling sequins, metallics, and show-stopping party glamour.'
        : `Stylish "${outfit.style}" fashion look.`;

    const prompt = `Edit this photo: REPLACE all the clothing on the ${age}-year-old ${gender || 'person'} with the following outfit. Their clothes must be completely changed.

NEW OUTFIT:
- Items: ${itemsDescription}
- Style direction: ${styleHint}
${isRevisualizing ? '\nThis is a fresh re-edit. Create a new interpretation of the outfit — vary the exact shades, textures, and details while keeping the same items.' : ''}

RULES: Change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background. Make it look like a real photograph.`;
  
    try {
      const newImageBase64 = await editImage(originalImageBase64, originalImageMimeType, prompt);
      onVisualizeComplete(outfit.name, `data:${originalImageMimeType};base64,${newImageBase64}`);
    } catch (err: any) {
      setVisualizeError(err.message || 'Failed to generate image.');
    } finally {
      setIsVisualizing(false);
    }
  };

  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareText = `Check out this "${outfit.name}" look from MonChéri Elite!\n\n${outfit.items.map(item => `- ${item.name} (${item.color})`).join('\n')}\n\n${outfit.reason}`;

    if (navigator.share) {
      try {
        const shareData: ShareData = {
          title: `MonChéri Elite Outfit: ${outfit.name}`,
          text: shareText,
        };

        if (visualizedImage) {
          const response = await fetch(visualizedImage);
          const blob = await response.blob();
          const file = new File([blob], 'moncheri-look.png', { type: blob.type });

          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            shareData.files = [file];
          }
        }
        
        await navigator.share(shareData);
      } catch (error) {
        console.log('Sharing failed or was cancelled', error);
      }
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2500);
      });
    }
  };
  
  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
  
    // Clicks on buttons or links should be handled by their own onClick handlers, which should stop propagation.
    // This check is a safeguard.
    if (target.closest('button, a')) {
      return;
    }
  
    // Check if the click was on the image container. If so, trigger the image action.
    if (target.closest('[data-action="view-image"]')) {
      const imageUrl = visualizedImage || (originalImageBase64 ? `data:${originalImageMimeType};base64,${originalImageBase64}` : null);
      if (imageUrl && !isVisualizing) {
        onImageClick(imageUrl);
      }
      return; // Stop processing this click
    }
  
    // If we've reached here, it's a click on the card's "body".
    if (isSelectable && onSelect) {
      setIsSelectedAnimating(true);
      // Timeout ensures the animation is visible before the parent component re-renders
      setTimeout(() => {
        onSelect(outfit);
      }, 150);
    }
  };


  return (
    <div 
      onClick={handleCardClick}
      className={`bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-md flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300 ${isSelectable ? 'cursor-pointer hover:shadow-xl hover:scale-[1.03]' : ''} ${isSelectedAnimating ? 'scale-[1.05] shadow-2xl' : ''} ${isGlitching ? 'animate-glitch' : ''}`}
    >
      <div 
        data-action="view-image"
        className="relative aspect-square w-full bg-gray-100 dark:bg-gray-700/50 flex items-center justify-center overflow-hidden cursor-pointer group"
      >
        {visualizedImage ? (
          <img src={visualizedImage} alt={`Visualization of ${outfit.name}`} className="absolute inset-0 h-full w-full object-cover" />
        ) : originalImageBase64 ? (
          <img src={`data:${originalImageMimeType};base64,${originalImageBase64}`} alt="Your uploaded photo" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="text-center p-4 text-gray-400 dark:text-gray-500">
              <span className="text-4xl">📸</span>
              <p className="text-sm mt-2 font-semibold">Image Preview</p>
          </div>
        )}
        
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 group-active:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                <span className="text-white text-xs font-bold uppercase tracking-widest drop-shadow-md bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">View</span>
            </div>
        </div>

        {isVisualizing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 border-2 border-gold-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-t-2 border-gold-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-2xl animate-emoji-pulse">
                <GlossyLipsIcon />
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-gray-600 dark:text-gray-300">{loadingMessage}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">This can take a moment!</p>
          </div>
        )}
        
        {visualizeError && !isVisualizing && (
           <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-red-500/10 dark:bg-red-900/30">
            <p className="font-bold text-red-700 dark:text-red-300">Visualization Failed</p>
            <p className="mt-1 text-xs text-red-600 dark:text-red-400 max-w-full truncate">{visualizeError}</p>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gold-500 dark:text-gold-400">
                <span className="text-xl">{meta.icon}</span>
                <h3 className="text-lg font-bold font-serif">{meta.title}</h3>
            </div>
            <button
                onClick={(e) => { e.stopPropagation(); onSaveToggle(); }}
                className={`p-2 rounded-full transition-colors ${isSaved ? 'bg-gold-500 text-white hover:bg-gold-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-400 hover:text-gold-500 dark:hover:text-gold-400'}`}
                aria-label={isSaved ? "Remove from saved looks" : "Save this look"}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth={isSaved ? "0" : "2"}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
            </button>
        </div>
        <h4 className="text-xl font-bold font-serif mb-3 text-gray-800 dark:text-gray-100">"{outfit.name}"</h4>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">{outfit.reason}</p>
        
        <button 
          onClick={(e) => { e.stopPropagation(); setIsDetailsExpanded(!isDetailsExpanded); }}
          className="flex items-center justify-between w-full text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 hover:text-gold-500 transition-colors"
        >
          <span>Outfit Details ({outfit.items.length} items)</span>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-4 w-4 transition-transform duration-200 ${isDetailsExpanded ? 'rotate-180' : ''}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {/* Collapsible items list */}
        <div className={`overflow-hidden transition-all duration-300 ${isDetailsExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <ul className="list-none p-0 m-0 space-y-2 text-gray-600 dark:text-gray-400 text-sm mb-4">
            {outfit.items.map((item, index) => (
                <li key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <ItemIcon category={item.category} />
                        <div className="flex flex-col">
                            {item.link ? (
                                <a 
                                    href={item.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="font-medium text-gold-500 hover:text-gold-600 hover:underline cursor-pointer flex items-center gap-1"
                                >
                                    {item.name}
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            ) : (
                                <span className="font-medium">{item.name}</span>
                            )}
                            <span className="text-xs text-gray-500 dark:text-gray-500">
                                {item.designer && <span className="text-gold-500 font-semibold">{item.designer}</span>}
                                {item.designer && item.color && ' · '}
                                {item.color}
                            </span>
                        </div>
                    </div>
                    {item.price_estimate && <span className="font-semibold text-sm text-gray-700 dark:text-gray-300">${item.price_estimate}</span>}
                </li>
            ))}
        </ul>
        </div>

        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
            <button 
                onClick={handleVisualizeClick}
                disabled={isVisualizing}
                className="flex items-center gap-1 text-gold-500 hover:text-gold-600 font-semibold disabled:text-gray-400 dark:disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
                aria-label="Visualize outfit on your photo"
            >
                {isVisualizing ? (
                    <>
                        <svg className="animate-spin h-4 w-4 text-gold-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Visualizing...
                    </>
                ) : (
                    <>
                        {!canVizProp && !visualizedImage ? (
                            <>
                                <span className="text-sm">🔒</span>
                                Visualize Look
                            </>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {visualizedImage ? 'Re-visualize' : 'Visualize Look'}
                            </>
                        )}
                    </>
                )}
            </button>
            <div className="flex items-center gap-1 sm:gap-2">
                {/* Download Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        const imageUrl = visualizedImage || (originalImageBase64 ? `data:${originalImageMimeType};base64,${originalImageBase64}` : null);
                        if (imageUrl) {
                            const link = document.createElement('a');
                            link.href = imageUrl;
                            link.download = `moncheri-${outfit.name.replace(/\s+/g, '-').toLowerCase()}.png`;
                            link.click();
                        }
                    }}
                    className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Download outfit image"
                    title="Download"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                </button>
                {/* Instagram Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        const caption = encodeURIComponent(`✨ ${outfit.name} by MonChéri Elite\n\n${outfit.items.map(i => `• ${i.name}`).join('\n')}\n\n#MonCheriStyle #AIFashion #OOTD`);
                        window.open(`https://www.instagram.com/`, '_blank');
                    }}
                    className="p-3 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white hover:opacity-80 transition-opacity min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Share to Instagram"
                    title="Share to Instagram"
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                </button>
                {/* TikTok Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        window.open('https://www.tiktok.com/upload', '_blank');
                    }}
                    className="p-3 rounded-full bg-black text-white hover:opacity-80 transition-opacity min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Share to TikTok"
                    title="Share to TikTok"
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                    </svg>
                </button>
                {/* General Share Button */}
                <button
                    onClick={handleShareClick}
                    className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Share this look"
                    title={isCopied ? 'Copied!' : 'More share options'}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></svg>
                </button>
            </div>
        </div>

        {isPrimarySelection && (
          <div className="mt-6">
            <button
              onClick={(e) => { e.stopPropagation(); onGetVariations && onGetVariations(); }}
              disabled={isVariationLoading}
              className="w-full flex justify-center items-center py-2 px-4 border border-gold-500 rounded-full shadow-sm text-sm font-bold text-gold-500 bg-gold-500/10 hover:bg-gold-500/20 dark:bg-gold-500 dark:text-gray-900 dark:hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isVariationLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Getting Variations...
                </>
              ) : variationError ? 'Retry Variations' : 'Get Variations'}
            </button>
            {variationError && (
              <p className="mt-2 text-sm text-red-500 dark:text-red-400 text-center">
                {variationError}
              </p>
            )}
          </div>
        )}

        <div className="mt-5 text-center">
            <div className="flex justify-center items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                        key={star}
                        className={`h-6 w-6 cursor-pointer transition-colors duration-150 ${
                            (hoverRating || rating) >= star ? 'text-gold-500' : 'text-gray-300 dark:text-gray-600'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={(e) => { e.stopPropagation(); handleSetRating(star); }}
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                ))}
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Rate this look</p>
        </div>
      </div>
    </div>
  );
};

export default OutfitCard;

```

### components/PremiumModal.tsx
```tsx
import React, { useState } from 'react';

// Dev mode check - allows instant unlock without payment in development
const IS_DEV_MODE = process.env.NODE_ENV === 'development' || window.location.hostname === 'localhost';

// Stripe configuration - replace with your actual Stripe link
const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/YOUR_PAYMENT_LINK';

interface PremiumModalProps {
  runsUsed: number;
  onClose: () => void;
  onUnlock: () => void;
}

const PremiumModal: React.FC<PremiumModalProps> = ({ runsUsed, onClose, onUnlock }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStripeCheckout = () => {
    setIsProcessing(true);
    // Redirect to Stripe Checkout
    window.location.href = STRIPE_PAYMENT_LINK;
  };

  const handleDevUnlock = () => {
    // Dev mode: instant unlock without payment
    onUnlock();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-center border border-gold-500/30">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-2"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Dev Mode Badge */}
        {IS_DEV_MODE && (
          <div className="absolute top-4 left-4 px-2 py-1 bg-emerald-500/20 border border-emerald-500/50 rounded text-xs text-emerald-400 font-mono">
            DEV MODE
          </div>
        )}

        {/* Icon */}
        <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-3xl sm:text-4xl">✨</span>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-800 dark:text-gray-100 mb-2">
          You've Discovered Your Style!
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
          You've explored <strong className="text-gold-500">{runsUsed}</strong> free looks.
          Go premium for the full runway experience.
        </p>

        {/* Features */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 mb-6 text-left">
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li className="flex items-center gap-2">
              <span className="text-gold-500">♾️</span> Unlimited outfit generations
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-500">✨</span> AI visualization on every look
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-500">🎃</span> Seasonal collections (Halloween, Winter)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-500">🔄</span> Outfit variations & refinements
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold-500">📲</span> Share to Instagram & TikTok
            </li>
          </ul>
        </div>

        {/* CTA Button - Stripe Checkout */}
        <button
          onClick={handleStripeCheckout}
          disabled={isProcessing}
          className="w-full py-3 sm:py-4 px-6 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-base sm:text-lg disabled:opacity-50 min-h-[48px]"
        >
          {isProcessing ? 'Redirecting to Checkout...' : 'Unlock Premium — $4.99/month'}
        </button>

        {/* Dev Mode Unlock Button */}
        {IS_DEV_MODE && (
          <button
            onClick={handleDevUnlock}
            className="w-full mt-3 py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all duration-200 text-sm min-h-[44px]"
          >
            🔓 Dev Mode: Unlock Instantly
          </button>
        )}

        {/* Secondary actions */}
        <div className="mt-4 flex justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <button className="hover:text-gold-500 transition-colors p-2">
            Restore Purchase
          </button>
          <span className="py-2">|</span>
          <button onClick={onClose} className="hover:text-gray-700 dark:hover:text-gray-200 transition-colors p-2">
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;

```

### components/QuoteDisplay.tsx
```tsx
import React, { useState, useEffect } from 'react';
import { getFashionQuote } from '../services/geminiService';

const QuoteDisplay: React.FC = () => {
  const [quote, setQuote] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        setLoading(true);
        const newQuote = await getFashionQuote();
        setQuote(newQuote);
      } catch (error) {
        console.error("Failed to fetch fashion quote:", error);
        // A sensible fallback quote if the API fails
        setQuote("Style is the art of saying everything without speaking a word.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-lg mx-auto bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mt-8 animate-fade-in">
        <div className="text-center">
          <p className="text-lg italic text-gray-500 dark:text-gray-400">"Finding the right words..."</p>
        </div>
      </div>
    );
  }

  if (!quote) {
    return null;
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mt-8 animate-fade-in">
      <div className="text-center">
        <p className="text-lg italic text-gray-700 dark:text-gray-300">"{quote}"</p>
      </div>
    </div>
  );
};

export default QuoteDisplay;

```

### components/SavedLooksModal.tsx
```tsx
import React from 'react';
import { SavedLook } from '../types';

interface SavedLooksModalProps {
  looks: SavedLook[];
  onClose: () => void;
  onRemove: (outfitName: string) => void;
  onImageClick: (imageUrl: string) => void;
}

const SavedLooksModal: React.FC<SavedLooksModalProps> = ({ looks, onClose, onRemove, onImageClick }) => {
  return (
    <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
        onClick={onClose}
        style={{ animationDuration: '0.2s' }}
    >
        <div 
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] max-h-[800px] flex flex-col"
            onClick={(e) => e.stopPropagation()}
        >
            <header className="p-6 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold font-serif text-gray-800 dark:text-gray-100">Saved Looks</h2>
                <button
                    onClick={onClose}
                    className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    aria-label="Close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </header>
            <div className="flex-grow p-6 overflow-y-auto">
                {looks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                        <h3 className="text-xl font-semibold">No Saved Looks Yet</h3>
                        <p className="max-w-xs mt-1">Click the star icon on any outfit card to save it for later.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {looks.map(({ outfit, visualizedImageUrl }) => (
                            <div key={outfit.name} className="bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-md overflow-hidden group animate-fade-in">
                                <div 
                                    className="relative aspect-square w-full bg-gray-200 dark:bg-gray-700 cursor-pointer"
                                    onClick={() => visualizedImageUrl && onImageClick(visualizedImageUrl)}
                                >
                                    {visualizedImageUrl ? (
                                        <img src={visualizedImageUrl} alt={`Visualization of ${outfit.name}`} className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-gray-400">
                                            <span className="text-3xl">📸</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-gray-800 dark:text-gray-100 truncate" title={outfit.name}>"{outfit.name}"</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{outfit.style}</p>
                                    <button
                                        onClick={() => onRemove(outfit.name)}
                                        className="mt-3 w-full text-center py-2 px-3 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-bold rounded-full hover:bg-red-500/10 transition-colors"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default SavedLooksModal;
```

### components/StyleDetailsForm.tsx
```tsx
import React from 'react';

interface StyleDetailsFormProps {
  previewUrl: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  loading: boolean;
}

const StyleDetailsForm: React.FC<StyleDetailsFormProps> = ({ previewUrl, onFileChange, onSubmit, loading }) => {
  return (
    <div className="w-full max-w-lg mx-auto bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-fade-in">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your Photo
          </label>
          <div className="mt-1 flex justify-center items-center">
            <div className="space-y-4 text-center">
              {previewUrl && (
                  <>
                      <img src={previewUrl} alt="Preview" className="mx-auto h-32 w-32 object-cover rounded-lg shadow-md" />
                      <label htmlFor="photo-upload-change" className="relative cursor-pointer bg-transparent rounded-md font-medium text-gold-500 hover:text-gold-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-gold-500 inline-flex items-center gap-2">
                          <span>✏️ Change photo</span>
                          <input id="photo-upload-change" name="photo-upload-change" type="file" className="sr-only" accept="image/*" onChange={onFileChange} />
                      </label>
                  </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8">
        <button
          onClick={onSubmit}
          disabled={!previewUrl || loading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-gray-800 hover:bg-black dark:bg-gold-500 dark:hover:bg-gold-600 dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {loading ? 'Styling...' : 'Discover Your Style ✨'}
        </button>
      </div>
    </div>
  );
};

export default StyleDetailsForm;
```

### components/StyleNotification.tsx
```tsx
import React, { useEffect, useState } from 'react';

export interface StyleAchievement {
  id: string;
  title: string;
  message: string;
  icon: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

interface StyleNotificationProps {
  achievement: StyleAchievement | null;
  onDismiss: () => void;
}

const tierStyles = {
  bronze: {
    gradient: 'from-amber-700/90 to-amber-900/90',
    border: 'border-amber-500/50',
    glow: 'shadow-amber-500/30',
    badge: '🥉',
  },
  silver: {
    gradient: 'from-slate-400/90 to-slate-600/90',
    border: 'border-slate-300/50',
    glow: 'shadow-slate-400/30',
    badge: '🥈',
  },
  gold: {
    gradient: 'from-yellow-500/90 to-amber-600/90',
    border: 'border-yellow-400/50',
    glow: 'shadow-yellow-500/40',
    badge: '🥇',
  },
  platinum: {
    gradient: 'from-violet-500/90 to-purple-700/90',
    border: 'border-violet-400/50',
    glow: 'shadow-violet-500/40',
    badge: '💎',
  },
};

const StyleNotification: React.FC<StyleNotificationProps> = ({ achievement, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      setIsExiting(false);
      
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          setIsVisible(false);
          onDismiss();
        }, 500);
      }, 4000);
      
      return () => clearTimeout(timer);
    }
  }, [achievement, onDismiss]);

  if (!achievement || !isVisible) return null;

  const style = tierStyles[achievement.tier];

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm transition-all duration-500 ease-out ${
        isExiting 
          ? 'opacity-0 translate-x-full' 
          : 'opacity-100 translate-x-0'
      }`}
    >
      <div 
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${style.gradient} backdrop-blur-xl border ${style.border} shadow-2xl ${style.glow}`}
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
        
        <div className="relative p-4">
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div className="flex-shrink-0 text-3xl animate-bounce-subtle">
              {achievement.icon}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{style.badge}</span>
                <h4 className="font-bold text-white text-sm uppercase tracking-wide truncate">
                  {achievement.title}
                </h4>
              </div>
              <p className="text-white/90 text-sm leading-relaxed">
                {achievement.message}
              </p>
            </div>
          </div>
          
          {/* MonChéri branding */}
          <div className="mt-3 pt-2 border-t border-white/20 flex items-center justify-between">
            <span className="text-white/60 text-xs italic">MonChéri Achievement</span>
            <span className="text-white/80 text-xs">✨ Style unlocked</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleNotification;

```

### components/Toast.tsx
```tsx
import React, { useEffect, useState } from 'react';

interface ToastProps {
  text: string;
  onDismiss: () => void;
}

const Toast: React.FC<ToastProps> = ({ text, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (text) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Add a delay for the fade-out animation to complete before calling dismiss
        setTimeout(onDismiss, 300);
      }, 5000); // Dismiss after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [text, onDismiss]);

  if (!text) return null;

  return (
    <div
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm p-4 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700 text-center">
        <p className="font-bold text-gold-500">{text}</p>
      </div>
    </div>
  );
};

export default Toast;

```

### components/TokenDisplay.tsx
```tsx
import React, { useState, useEffect } from 'react';
import { TokenEvent } from '../services/tokenService';

interface TokenDisplayProps {
  balance: number;
  recentEvent: TokenEvent | null;
  onAnimationComplete?: () => void;
}

const TokenDisplay: React.FC<TokenDisplayProps> = ({ balance, recentEvent, onAnimationComplete }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [displayedBalance, setDisplayedBalance] = useState(balance);

  useEffect(() => {
    if (recentEvent) {
      setIsAnimating(true);
      
      // Animate the balance counting up
      const startBalance = displayedBalance;
      const endBalance = balance;
      const duration = 600;
      const startTime = Date.now();
      
      const animateCount = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(startBalance + (endBalance - startBalance) * easeOut);
        setDisplayedBalance(currentValue);
        
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setTimeout(() => {
            setIsAnimating(false);
            onAnimationComplete?.();
          }, 500);
        }
      };
      
      requestAnimationFrame(animateCount);
    }
  }, [recentEvent, balance]);

  useEffect(() => {
    // Only update displayed balance directly when there's no animation
    if (!isAnimating) {
      setDisplayedBalance(balance);
    }
  }, [balance, isAnimating]);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Token Badge */}
      <div 
        className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-gold-500/20 border border-gold-500/30 cursor-default transition-all duration-300 ${
          isAnimating ? 'scale-110 shadow-lg shadow-gold-500/30' : 'hover:bg-gold-500/20'
        }`}
      >
        <span className={`text-sm sm:text-lg ${isAnimating ? 'animate-bounce' : ''}`}>🪙</span>
        <span className={`font-bold text-gold-500 tabular-nums text-sm sm:text-base ${isAnimating ? 'text-gold-400' : ''}`}>
          {displayedBalance}
        </span>
        
        {/* Floating +amount indicator */}
        {isAnimating && recentEvent && (
          <span className="absolute -top-2 -right-1 text-xs font-bold text-emerald-500 animate-float-up">
            +{recentEvent.amount}
          </span>
        )}
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute top-full right-0 mt-2 w-56 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 animate-fade-in">
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200 dark:border-gray-700">
            <span className="text-xl">🪙</span>
            <div>
              <p className="font-bold text-gray-800 dark:text-gray-100">MonChéri Tokens</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Earn tokens as you style!</p>
            </div>
          </div>
          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Generate looks</span>
              <span className="text-gold-500 font-semibold">+10</span>
            </div>
            <div className="flex justify-between">
              <span>Save a look</span>
              <span className="text-gold-500 font-semibold">+5</span>
            </div>
            <div className="flex justify-between">
              <span>Visualize outfit</span>
              <span className="text-gold-500 font-semibold">+3</span>
            </div>
            <div className="flex justify-between">
              <span>Rate a look</span>
              <span className="text-gold-500 font-semibold">+2</span>
            </div>
            <div className="flex justify-between">
              <span>Share look</span>
              <span className="text-gold-500 font-semibold">+5</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenDisplay;

```

### components/TrendingNow.tsx
```tsx
import React, { useState, useEffect } from 'react';
import { getCurrentTrends, TRENDING_COLORS_2025_2026, getCurrentSeason, TrendInfo } from '../services/trendService';

interface TrendingNowProps {
  isPremium: boolean;
  onTrendSelect?: (trend: TrendInfo) => void;
  isLoading?: boolean;
}

const TrendingNow: React.FC<TrendingNowProps> = ({ isPremium, onTrendSelect, isLoading = false }) => {
  const [currentTrendIndex, setCurrentTrendIndex] = useState(0);
  const season = getCurrentSeason();
  const trends = getCurrentTrends();
  const colors = TRENDING_COLORS_2025_2026.filter(c => c.season === season || c.season === 'all').slice(0, 6);

  useEffect(() => {
    if (isLoading) return; // Pause rotation when loading
    const interval = setInterval(() => {
      setCurrentTrendIndex(prev => (prev + 1) % trends.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [trends.length, isLoading]);

  const currentTrend = trends[currentTrendIndex];

  if (!currentTrend) return null;

  const handleTrendClick = () => {
    if (onTrendSelect) {
      onTrendSelect(currentTrend);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 mb-4">
      {/* Section Header */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-lg">🔥</span>
        <h3 className="text-lg font-bold font-serif text-gray-700 dark:text-gray-200">
          Trending Now — {season}
        </h3>
        {isPremium && (
          <span className="px-2 py-0.5 text-xs rounded-full bg-gold-500/20 text-gold-600 dark:text-gold-400 font-semibold">
            INTERACTIVE
          </span>
        )}
      </div>

      {/* Featured Trend Card */}
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-gold-500/10 via-purple-500/5 to-gold-500/10 border border-gold-500/20 p-5 transition-all ${isPremium ? 'hover:border-gold-500/40 hover:shadow-lg hover:shadow-gold-500/10' : ''}`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-3xl" />
        
        {/* Trend Info */}
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-gold-500 font-semibold uppercase tracking-wider mb-1">Featured Silhouette</p>
              <h4 className="text-xl font-bold font-serif text-gray-800 dark:text-white">
                {currentTrend.name}
              </h4>
            </div>
            <div className="flex gap-1">
              {trends.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTrendIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${idx === currentTrendIndex ? 'bg-gold-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                  aria-label={`Go to trend ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            {currentTrend.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {currentTrend.designers.slice(0, 3).map(designer => (
              <span key={designer} className="px-2 py-1 text-xs rounded-full bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                {designer}
              </span>
            ))}
          </div>

          {/* Premium Action Button */}
          {isPremium && onTrendSelect && (
            <button
              onClick={handleTrendClick}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 disabled:opacity-50 transition-all shadow-sm"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating looks...
                </span>
              ) : (
                <>✨ Style Me in "{currentTrend.name}"</>
              )}
            </button>
          )}

          {!isPremium && (
            <div className="w-full py-2.5 px-4 rounded-xl text-center text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              🔒 Premium: Click to generate looks based on this trend
            </div>
          )}
        </div>

        {/* Color Palette */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-semibold">Trending Colors</p>
          <div className="flex gap-2 flex-wrap">
            {colors.map(color => (
              <div key={color.name} className="flex items-center gap-1.5 group" title={`${color.name} — ${color.designers.join(', ')}`}>
                <div 
                  className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-700 shadow-sm transition-transform group-hover:scale-110" 
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-xs text-gray-600 dark:text-gray-400 hidden sm:inline">{color.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingNow;

```
