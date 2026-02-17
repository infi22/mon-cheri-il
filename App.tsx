import React, { useState, useEffect } from 'react';
import { OutfitResponse, GroundingChunk, Outfit, SavedLook, Theme, themes, SeasonId, StyleDNA, Critique } from './types';
import { getOutfitSuggestions, getOutfitVariations, editImage, getEvent, MoncheriEventResult, getSeasonalOutfits, getTrendOutfits, generateStyleDNA, getOutfitCritique, getCinemaCouture, CinemaKey } from './services/geminiService';
import { getSavedLooks, saveLook, removeLook, isLookSaved, getRunCount, incrementRunCount, hasReachedFreeLimit, FREE_RUNS_LIMIT, FREE_VIZ_PER_SESSION, setPremiumStatus, isPremiumUser, canVisualize, incrementFreeVizCount, resetFreeVizCount, getStyleDNA, saveStyleDNA, shouldRegenerateDNA, ensureFreeUserState } from './services/storageService';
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
// TrendingNow removed — trend data still feeds AI prompts via trendService
import SeasonalCollectionsPage from './components/SeasonalCollectionsPage';
import SeasonalOutfitViewer from './components/SeasonalOutfitViewer';
import { recordLookGenerated, recordLookSaved, recordHiddenTrendUnlocked, recordSeasonalExplored, recordOutfitVisualized } from './services/achievementService';
import StyleNotification, { StyleAchievement } from './components/StyleNotification';
import ComicReliefToast from './components/ComicReliefToast';
import VizProgressBar from './components/VizProgressBar';
import PremiumDashboard from './components/PremiumDashboard';
import { getTokenBalance, getTokenHistory, addTokens } from './services/tokenService';
import type { TokenAction, TokenEvent } from './services/tokenService';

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

  const awardTokens = (action: TokenAction) => {
    const result = addTokens(action);
    setTokenBalance(result.newBalance);
    setTokenHistory(getTokenHistory());
  };

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [suggestionsData, setSuggestionsData] = useState<SuggestionsData | null>(null);
  const [comicReliefMessage, setComicReliefMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [finalVariations, setFinalVariations] = useState<Outfit[] | null>(null);
  const [variationLoading, setVariationLoading] = useState<boolean>(false);
  const [variationError, setVariationError] = useState<string | null>(null);
  
  const [visualizedImages, setVisualizedImages] = useState<Record<string, string>>({});
  const [vizTotal, setVizTotal] = useState(0);
  const [vizDone, setVizDone] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  const [savedLooks, setSavedLooks] = useState<SavedLook[]>([]);
  const [isSavedLooksModalOpen, setIsSavedLooksModalOpen] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  // === DASHBOARD + TOKEN STATE ===
  const [showDashboard, setShowDashboard] = useState(false);
  const [tokenBalance, setTokenBalance] = useState<number>(() => getTokenBalance());
  const [tokenHistory, setTokenHistory] = useState<TokenEvent[]>(() => getTokenHistory());

  // New state for outfit viewer
  const [initialOutfits, setInitialOutfits] = useState<Outfit[]>([]);
  const [displayedOutfits, setDisplayedOutfits] = useState<Outfit[]>([]);
  const [currentOutfitIndex, setCurrentOutfitIndex] = useState(0);
  const [isSeasonalView, setIsSeasonalView] = useState(false);
  const [currentSeason, setCurrentSeason] = useState<SeasonId | null>(null);
  const [seasonalOutfits, setSeasonalOutfits] = useState<Outfit[]>([]);
  const [seasonalLoading, setSeasonalLoading] = useState(false);
  const [showSeasonalLanding, setShowSeasonalLanding] = useState(false);
  const [trendLoading, setTrendLoading] = useState(false);

  // Achievement system state (hidden - appears as notifications)
  const [currentAchievement, setCurrentAchievement] = useState<StyleAchievement | null>(null);

  // === DEEP LLM STATE ===
  const [styleDNA, setStyleDNA] = useState<StyleDNA | null>(null);
  const [critiques, setCritiques] = useState<Record<string, Critique>>({});
  const [analyzingOutfit, setAnalyzingOutfit] = useState<string | null>(null);
  const [isCinemaMode, setIsCinemaMode] = useState(false); // For Dracula collection

  // === FLASH UI THEME ENFORCEMENT ===
  useEffect(() => {
    // Always enforce dark mode and flash class
    document.documentElement.classList.add('dark');
    document.body.className = 'theme-dark'; 
  }, []);
  
  useEffect(() => {
    // On user-mode (port 3001), clear any stale premium status from dev testing
    ensureFreeUserState();
    // Load Style DNA on mount
    const dna = getStyleDNA();
    if (dna) setStyleDNA(dna);
  }, []);

  useEffect(() => {
    setSavedLooks(getSavedLooks());
  }, []);




  // === DEEP LLM HANDLERS ===

  const handleCritiqueClick = async (outfit: Outfit) => {
    // If already analyzed, do nothing
    if (critiques[outfit.name]) return;

    if (!imageBase64 || !imageFile) return;

    setAnalyzingOutfit(outfit.name);
    try {
        const critique = await getOutfitCritique(outfit, imageBase64, imageFile.type);
        console.log("[MonChéri] Critique received for:", outfit.name, critique);
        setCritiques(prev => ({ ...prev, [outfit.name]: critique }));
    } catch (err) {
        console.error("Critique failed — using fallback:", err);
        // Even on total failure, show a fallback so the user sees something
        setCritiques(prev => ({ ...prev, [outfit.name]: {
          text: "A compelling composition that speaks to both structure and freedom. The proportions are deliberate, the palette considered — this is fashion with intention.",
          blur_index: 40,
          historical_reference: "Contemporary Couture",
        }}));
    } finally {
        setAnalyzingOutfit(null);
    }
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
    console.log(`%c[MonChéri Paywall] Submit check — runs: ${getRunCount()}/3, premium: ${isPremiumUser()}`, 'color: #f59e0b; font-weight: bold;');
    if (hasReachedFreeLimit()) {
      console.log('%c[MonChéri Paywall] BLOCKED — free limit reached', 'color: #ef4444; font-weight: bold;');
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
    setVizTotal(0); // Reset viz progress
    setVizDone(0);
    setComicReliefMessage(null); // Reset comic relief
    setInitialOutfits([]);
    setDisplayedOutfits([]);
    setCurrentOutfitIndex(0);
    setIsSeasonalView(false);


    try {
      const currentRunCount = getRunCount();
      console.log(`%c[MonChéri] Calling Gemini API... (run ${currentRunCount + 1})`, 'color: #22d3ee; font-weight: bold;');
      // Pass Style DNA for personalized results
      const result = await getOutfitSuggestions(imageBase64, imageFile.type, currentRunCount, styleDNA);
      console.log(`%c[MonChéri] API returned ${result.suggestions.outfits?.length || 0} outfits`, 'color: #22d3ee; font-weight: bold;');
      setSuggestionsData(result);

      // DEBUG: Log gender detection result
      const detectedGender = result.suggestions.facialAnalysis?.gender_presentation || 'unknown';
      console.log(`%c[MonChéri] Gender Detection: ${detectedGender.toUpperCase()}`, 'color: #FFD700; font-weight: bold; font-size: 14px;');
      console.log('[MonChéri] Full Facial Analysis:', JSON.stringify(result.suggestions.facialAnalysis, null, 2));
      
      // Check for comic relief message
      if (result.suggestions.facialAnalysis?.comic_relief) {
        setComicReliefMessage(result.suggestions.facialAnalysis.comic_relief);
      }
      
      incrementRunCount();

      // Record achievement for generating outfits
      const achievement = recordLookGenerated();
      if (achievement) setCurrentAchievement(achievement);
      awardTokens('GENERATE_OUTFITS');

      // Check if Future Forward unlocked (bonus trend)
      if ((result.suggestions.outfits || []).some(o => o.style === 'Future Forward')) {
        setTimeout(() => {
          const trendAchievement = recordHiddenTrendUnlocked();
          if (trendAchievement) setCurrentAchievement(trendAchievement);
        }, 1500);
      }

      const allOutfits = result.suggestions.outfits;
      const genderLabel = result.suggestions.facialAnalysis?.gender_presentation === 'masculine' ? 'man' : result.suggestions.facialAnalysis?.gender_presentation === 'feminine' ? 'woman' : 'person';

      setInitialOutfits(allOutfits);
      setDisplayedOutfits(allOutfits);
      setCurrentOutfitIndex(0);

      // Show text results immediately — stop the main loading spinner
      setLoading(false);

      // Auto-visualize outfits in background: premium = all, free = first outfit only (teaser)
      // Visualize ALL outfits that have items (don't filter by style name — Gemini returns varying style labels)
      const allVisualizableOutfits = result.suggestions.outfits.filter(o =>
        o.items && o.items.length > 0
      );

      const isPremium = isPremiumUser();

      // Reset free viz counter per session
      resetFreeVizCount();

      // Track visualization progress — free users get 1 viz only
      setVizTotal(isPremium ? allVisualizableOutfits.length : 1);
      setVizDone(0);

      // Serialize visualization calls with delay to avoid Gemini rate limits (parallel = 429 errors)
      const visualizeSequentially = async () => {
        let freeVizSuccess = 0;

        for (let i = 0; i < allVisualizableOutfits.length; i++) {
          const outfit = allVisualizableOutfits[i];
          // Free users: stop after 1 successful visualization
          if (!isPremium && freeVizSuccess >= 1) break;

          // Small delay between calls to avoid 429 rate limits (skip first)
          if (i > 0) await new Promise(r => setTimeout(r, 2000));

          const itemsDescription = (outfit.items || []).map(i => `${i.name} (${i.color})`).join(', ');

          const prompt = `Edit this photo: REPLACE all the clothing on the ${genderLabel} with the following outfit. The ${genderLabel} should be wearing completely different clothes after your edit.

NEW OUTFIT TO DRESS THEM IN:
- Style: "${outfit.style}" for the ${genderLabel}.
- Items: ${itemsDescription}
- Vibe: "${outfit.reason.replace(/\s*\[MonChéri Badge:.*?\]\s*/g, '').trim()}"

IMPORTANT: You MUST change their clothes to this new outfit. Keep the same ${genderLabel} (face, hair, body, pose) and same background, but their clothing must be completely replaced with the items listed above. The outfit must be appropriate for a ${genderLabel}. Make it look like a real photograph. Do NOT add any text, labels, watermarks, or badges to the image.`;

          try {
              console.log(`[MonChéri Viz] Starting outfit ${i + 1}/${allVisualizableOutfits.length}: "${outfit.name}" (style: ${outfit.style})`);
              const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
              console.log(`[MonChéri Viz] SUCCESS for "${outfit.name}" — image length: ${newImageBase64?.length || 0}`);
              handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
              if (!isPremium) {
                incrementFreeVizCount();
                freeVizSuccess++;
              }
          } catch(err: any) {
              console.error(`[MonChéri Viz] FAILED for "${outfit.name}":`, err?.message || err);
              if (!isPremium) console.log(`[MonChéri] Retrying with next outfit...`);
          } finally {
              setVizDone(prev => prev + 1);
          }
        }
        setVizTotal(0);
        setVizDone(0);
      };

      // Don't await — let visualizations finish in the background
      visualizeSequentially();

    } catch (err: any)      {
      console.error('%c[MonChéri] API ERROR:', 'color: #ef4444; font-weight: bold;', err);
      setError(err.message || 'An error occurred while getting suggestions.');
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
  
  const handleGetSeasonalLooks = async (season: SeasonId) => {
    // Seasonal collections are premium-only
    if (hasReachedFreeLimit() || !isPremiumUser()) {
      setIsPremiumModalOpen(true);
      return;
    }

    if (!imageBase64 || !imageFile || !suggestionsData) {
      setError('Please generate initial styles before exploring seasonal looks.');
      return;
    }
    // const ageNum = 30; // Deprecated
    setSeasonalLoading(true);
    setError(null);

    try {
      const outfits = await getSeasonalOutfits(season, imageBase64, imageFile.type);
      setSeasonalOutfits(outfits);
      setCurrentSeason(season);
      setIsSeasonalView(true);
      setShowSeasonalLanding(false);
      awardTokens('SEASONAL_COLLECTION');

      // Automatically visualize the new seasonal looks in the background
      const outfitsToViz = outfits.filter(o => !visualizedImages[o.name]);
      setVizTotal(outfitsToViz.length);
      setVizDone(0);

      // Serialize visualization calls to avoid Gemini rate limits
      const visualizeSequentially = async () => {
        const styleHints: Record<string, string> = {
          'Halloween Couture': 'Bold, dramatic high-fashion Halloween costume look.',
          'Winter Éclat': 'Elegant winter layering with luxurious outerwear.',
          "Valentine's Romance": 'Romantic reds, pinks, lace, and satin for date night.',
          'Spring Bloom': 'Fresh pastels, floral prints, and lightweight spring fabrics.',
          'Summer Radiance': 'Resort-luxe with bright colors and Mediterranean vibes.',
          'NYE Glamour': 'Dazzling sequins, metallics, and show-stopping party glamour.',
          'Wedding Couture': 'Breathtaking bridal or wedding-day fashion — ethereal, elegant, once-in-a-lifetime.',
          'Bachelor Bash': 'Bold, celebratory bachelor/bachelorette party fashion — main character energy.',
          'Cinco Fiesta': 'Vibrant, festive Cinco de Mayo fashion with bold colors and cultural flair.',
          'Stars & Stripes Luxe': 'Patriotic red, white, and blue fashion elevated to high-fashion.',
          'Prom Royalty': 'Jaw-dropping formal wear — Met Gala energy for prom night.',
          'Birthday Icon': 'Showstopping birthday outfit — main character, center of attention.',
          'Magna Cum Drip': 'Polished, sophisticated graduation fashion — "I have arrived" energy.',
          'Bloom & Bump': 'Beautiful, comfortable baby shower fashion — elegant and celebratory.',
          'Festival Fever': 'Fashion-forward music festival looks — Coachella meets Paris Fashion Week.',
        };

        for (const outfit of outfitsToViz) {
          const itemsDescription = (outfit.items || []).map(i => `${i.name} (${i.color})`).join(', ');
          const styleHint = styleHints[outfit.style] || `Stylish "${outfit.style}" fashion look.`;

          const prompt = `Edit this photo: REPLACE all the clothing on the person with the following outfit. Their clothes must be completely changed.

NEW OUTFIT:
- Items: ${itemsDescription}
- Style direction: ${styleHint}

RULES: Change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background. Make it look like a real photograph. Do NOT add any text, labels, watermarks, or badges to the image.`;

          try {
              console.log(`[MonChéri Seasonal] Starting visualization for "${outfit.name}"...`);
              const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
              console.log(`[MonChéri Seasonal] SUCCESS for "${outfit.name}" - image length: ${newImageBase64?.length || 0}`);
              handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
          } catch(err: any) {
              console.error(`[MonChéri Seasonal] FAILED for "${outfit.name}":`, err?.message || err);
          } finally {
              setVizDone(prev => prev + 1);
          }
        }
        setVizTotal(0);
        setVizDone(0);
      };

      visualizeSequentially();

    } catch (err: any) {
      setError(err.message || `Could not get ${season} looks.`);
    } finally {
      setSeasonalLoading(false);
    }
  };

  const handleBackToInitial = () => {
      setSeasonalOutfits([]);
      setCurrentSeason(null);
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

    const ageNum = 30; // Default placeholder
    setTrendLoading(true);
    setError(null);

    try {
      const outfits = await getTrendOutfits(
        imageBase64,
        imageFile.type,
        trend.name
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

  const handleGetCinemaCouture = async (cinemaKey: CinemaKey = 'dracula') => {
    if (!isPremiumUser()) {
      setIsPremiumModalOpen(true);
      return;
    }
    if (!imageBase64 || !imageFile || !suggestionsData) {
      setError('Please generate initial styles first.');
      return;
    }

    const ageNum = 30; // Default placeholder since age logic is removed
    setSeasonalLoading(true);
    setError(null);

    try {
        const outfits = await getCinemaCouture(cinemaKey, imageBase64, imageFile.type);
        console.log('[MonChéri Cinema] Got outfits:', outfits.length, outfits.map(o => o.name));

        if (!outfits || outfits.length === 0) {
          throw new Error("Cinema Couture returned no outfits.");
        }

        setSeasonalOutfits(outfits);
        setCurrentSeason(cinemaKey as SeasonId);
        setIsSeasonalView(true);
        setShowSeasonalLanding(false);

        // Auto-visualize background
        const outfitsToViz = outfits.filter(o => !visualizedImages[o.name] && o.items?.length > 0);
        setVizTotal(outfitsToViz.length);
        setVizDone(0);

        // Serialize visualization calls to avoid Gemini rate limits
        const visualizeSequentially = async () => {
          for (const outfit of outfitsToViz) {
            const itemsDescription = (outfit.items || []).map(i => `${i.name} (${i.color})`).join(', ');
            const prompt = `Edit this photo: REPLACE all the clothing with the following Avant-Garde High Fashion outfit.

            OUTFIT: ${outfit.name}
            ITEMS: ${itemsDescription}
            STYLE: ${outfit.style} - ${outfit.badge}

            INSTRUCTIONS:
            - Create a cinematic, high-contrast fashion editorial look.
            - Ensure the clothing fabrics look incredibly expensive (silk, velvet, armor).
            - Keep the user's face and body, but the lighting on the clothes should be dramatic.
            `;

            try {
                const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
                handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
            } catch (err) {
                console.error(`Cinema viz failed for ${outfit.name}`, err);
            } finally {
                setVizDone(prev => prev + 1);
            }
          }
          setVizTotal(0);
          setVizDone(0);
        };

        visualizeSequentially();

    } catch (err: any) {
        setError(err.message || "Failed to load Cinema Couture.");
    } finally {
        setSeasonalLoading(false);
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
        const result = await getOutfitVariations(imageBase64, imageFile.type, selectedOutfit);
        setFinalVariations(result);
        setVariationLoading(false);
        awardTokens('VISUALIZE_OUTFIT');

        // Auto-visualize variation outfits in the background
        const isPremium = isPremiumUser();
        const outfitsToViz = isPremium ? result : result.slice(0, 1);

        setVizTotal(outfitsToViz.length);
        setVizDone(0);

        // Serialize visualization calls to avoid Gemini rate limits
        const visualizeSequentially = async () => {
          for (const outfit of outfitsToViz) {
            const itemsDescription = (outfit.items || []).map(i => `${i.name} (${i.color})`).join(', ');
            const prompt = `Edit this photo: REPLACE all the clothing on the person with the following outfit. Their clothes must be completely changed.

NEW OUTFIT:
- Items: ${itemsDescription}
- Style: ${outfit.style}

RULES: Change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background. Make it look like a real photograph. Do NOT add any text, labels, watermarks, or badges to the image.`;

            try {
              const newImageBase64 = await editImage(imageBase64, imageFile.type, prompt);
              handleVisualizeComplete(outfit.name, `data:${imageFile.type};base64,${newImageBase64}`);
            } catch (err) {
              console.error(`Auto-visualization failed for variation "${outfit.name}":`, err);
            } finally {
              setVizDone(prev => prev + 1);
            }
          }
          setVizTotal(0);
          setVizDone(0);
        };

        visualizeSequentially();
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
      awardTokens('SAVE_LOOK');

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
        "User saved look: " + outfitName, 
        lookIndex !== -1 ? lookIndex : 0
      );

      // Check if we should regenerate Style DNA
      if (shouldRegenerateDNA()) {
        // Run in background
        const currentSaved = getSavedLooks();
        generateStyleDNA(currentSaved).then(dna => {
            saveStyleDNA(dna);
            setStyleDNA(dna);
            // Optional: Show a subtle toast that "Style DNA Evolved"
        }).catch(err => console.error("DNA Generation failed", err));
      }
    }
    setSavedLooks(getSavedLooks());
  };
  
  const handleRemoveLook = (outfitName: string) => {
      removeLook(outfitName);
      setSavedLooks(getSavedLooks());
  };
  
  const hasBonusOutfit = suggestionsData ? suggestionsData.suggestions.outfits.some(o => o.style === 'Future Forward') : false;
  
  const handleDemoLoad = async () => {
      setLoading(true);
      try {
          // Fetch the local demo image (Reference 2 / OG Babe)
          const response = await fetch('/hero-before.png');
          const blob = await response.blob();
          
          // Convert to Base64
          const reader = new FileReader();
          reader.onloadend = () => {
              const base64data = (reader.result as string).split(',')[1];
              setImageBase64(base64data);
              
              // Create a dummy file object
              const file = new File([blob], "demo-photo.png", { type: "image/png" });
              setImageFile(file);
              setPreviewUrl(URL.createObjectURL(blob));
              
              // Trigger analytics
              registerAction('action', 'demo_load', 'User loaded demo image');
          };
          reader.readAsDataURL(blob);
      } catch (err) {
          console.error("Demo load failed", err);
          setError("Could not load demo. Please upload a photo.");
          setLoading(false);
      }
  };

  return (
    <>
      <div className="flash-bg">
        <div className="flash-orb orb-1"></div>
        <div className="flash-orb orb-2"></div>
        <div className="flash-orb orb-3"></div>
      </div>
      {/* Achievement notification (appears as stylish push notification) */}
      <StyleNotification 
        achievement={currentAchievement}
        onDismiss={() => setCurrentAchievement(null)}
      />

      {/* Seasonal Collections Landing Page */}
      {showSeasonalLanding && suggestionsData && (
        <SeasonalCollectionsPage
          onSelectSeason={(season) => {
            setShowSeasonalLanding(false);
            handleGetSeasonalLooks(season);
          }}
          onSelectCinemaEra={(era) => {
            setShowSeasonalLanding(false);
            handleGetCinemaCouture(era as CinemaKey);
          }}
          onBack={() => setShowSeasonalLanding(false)}
          isLoading={seasonalLoading}
          isPremium={isPremiumUser()}
          onPremiumRequired={() => setIsPremiumModalOpen(true)}
        />
      )}

      {/* Dedicated Seasonal Outfit Viewer - Full Page Experience */}
      {isSeasonalView && currentSeason && seasonalOutfits.length > 0 && suggestionsData && (
        <SeasonalOutfitViewer
          season={currentSeason}
          outfits={seasonalOutfits}
          originalImageBase64={imageBase64}
          originalImageMimeType={imageFile?.type || null}
          visualizedImages={visualizedImages}
          onVisualizeComplete={handleVisualizeComplete}
          onImageClick={setFullscreenImage}
          onSaveToggle={handleSaveToggle}
          savedLooks={savedLooks.map(l => l.outfit.name)}
          onBack={handleBackToInitial}
          canVisualize={canVisualize()}
          onPremiumRequired={() => setIsPremiumModalOpen(true)}
        />
      )}
      
      {/* Premium Dashboard — Full Page Experience */}
      {showDashboard && (
        <PremiumDashboard
          savedLooks={savedLooks}
          styleDNA={styleDNA}
          isPremium={isPremiumUser()}
          onClose={() => setShowDashboard(false)}
          onRemoveLook={handleRemoveLook}
          onImageClick={setFullscreenImage}
          onPremiumRequired={() => setIsPremiumModalOpen(true)}
          tokenBalance={tokenBalance}
          tokenHistory={tokenHistory}
        />
      )}

      {!showSeasonalLanding && !isSeasonalView && !showDashboard && (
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
                onShowSavedClick={() => setIsSavedLooksModalOpen(true)}
                onShowDashboardClick={() => setShowDashboard(true)}
                onLogoClick={() => {
                  setImageFile(null);
                  setImageBase64(null);
                  setPreviewUrl(null);
                  setSuggestionsData(null);
                  setError(null);
                  setSelectedOutfit(null);
                  setFinalVariations(null);
                  setVariationError(null);
                  setVisualizedImages({});
                  setInitialOutfits([]);
                  setDisplayedOutfits([]);
                  setCurrentOutfitIndex(0);
                  setIsSeasonalView(false);
                  setShowSeasonalLanding(false);
                  setShowDashboard(false);
                  setLoading(false);
                }}
                savedLooksCount={savedLooks.length}
                tokenBalance={tokenBalance}
                isPremium={isPremiumUser()}
              />
            )}
            <main className={`${imageFile ? 'mt-8' : ''} flex-grow flex flex-col ${!imageFile ? 'items-center justify-center' : ''}`}>
            {!imageFile ? (
              <LandingScreen
                onStart={() => {}} 
                onDemo={handleDemoLoad}
                onUpload={handleFileChange}
              />
            ) : (
              <>
                <StyleDetailsForm
                  previewUrl={previewUrl}
                  onFileChange={handleFileChange}
                  onSubmit={handleSubmit}
                  loading={loading}
                />
                {!loading && <QuoteDisplay />}
                {!loading && !suggestionsData && (
                  <div className="w-full mt-16 mb-8 animate-fade-in-up">
                    {/* Section header */}
                    <div className="text-center mb-10">
                      <p className="text-[10px] uppercase tracking-[0.4em] text-gold-500/60 font-medium mb-3">Your AI Stylist Will Generate</p>
                      <h3 className="text-2xl sm:text-3xl font-serif text-white/90 tracking-tight">Three Curated Looks</h3>
                    </div>

                    {/* 3 Category Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto px-4">
                      {[
                        { icon: '💎', title: 'Luxury Edition', desc: 'Editorial haute couture — silk, cashmere, and architectural tailoring', delay: '0ms' },
                        { icon: '🏛️', title: 'Contemporary Classic', desc: 'Quiet luxury investment pieces — the palette of old money', delay: '100ms' },
                        { icon: '🔥', title: 'Trend Accent', desc: 'Bold runway trends — conversation pieces you\'ll be known for', delay: '200ms' },
                      ].map((cat) => (
                        <div
                          key={cat.title}
                          className="animate-fade-in-up group/cat"
                          style={{ animationDelay: cat.delay }}
                        >
                          <div className="relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm p-6 h-full transition-all duration-500 group-hover/cat:-translate-y-1 group-hover/cat:border-white/10 group-hover/cat:bg-white/[0.05]">
                            <span className="text-3xl mb-4 block filter drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]">{cat.icon}</span>
                            <h4 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-2">{cat.title}</h4>
                            <p className="text-xs text-white/40 leading-relaxed font-light">{cat.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Scroll indicator */}
                    <div className="flex flex-col items-center mt-10 animate-bounce-slow">
                      <p className="text-[9px] uppercase tracking-[0.3em] text-white/20 mb-2">Tap Discover Above</p>
                      <svg className="w-4 h-4 text-white/15" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  </div>
                )}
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
                    Phase 1: Select Your Aesthetic
                </h2>

                {!isPremiumUser() ? (
                  /* FREE USER: 2 cards side by side */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {displayedOutfits.slice(0, 2).map((outfit, idx) => (
                      <div key={outfit.name} className="animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                        <OutfitCard
                          outfit={outfit}
                          originalImageBase64={imageBase64}
                          originalImageMimeType={imageFile?.type || null}
                          gender={null}
                          onSelect={handleSelectOutfit}
                          isSelectable={true}
                          visualizedImage={visualizedImages[outfit.name] || null}
                          onVisualizeComplete={handleVisualizeComplete}
                          onImageClick={setFullscreenImage}
                          onSaveToggle={() => handleSaveToggle(outfit)}
                          isSaved={savedLooks.some(l => l.outfit.name === outfit.name)}
                          canVisualize={idx === 0 ? (canVisualize() || !!visualizedImages[outfit.name]) : false}
                          onPremiumRequired={() => setIsPremiumModalOpen(true)}
                          critique={critiques[outfit.name]}
                          onCritiqueClick={() => handleCritiqueClick(outfit)}
                          isCritiqueLoading={analyzingOutfit === outfit.name}
                          isPremium={false}
                        />
                      </div>
                    ))}
                    {/* Teaser for 3rd outfit */}
                    {displayedOutfits.length > 2 && (
                      <div className="md:col-span-2 flex justify-center">
                        <button
                          onClick={() => setIsPremiumModalOpen(true)}
                          className="group flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/30 hover:bg-amber-400/5 transition-all"
                        >
                          <span className="text-lg opacity-50">👗</span>
                          <span className="text-xs text-white/40 group-hover:text-amber-400/70 transition-colors">
                            +{displayedOutfits.length - 2} more {displayedOutfits.length - 2 === 1 ? 'look' : 'looks'} with Elite
                          </span>
                          <span className="text-amber-400/50 text-xs">→</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* PREMIUM: Full carousel */
                  <>
                <div className="relative max-w-md mx-auto">
                    <div key={currentOutfitIndex} className="animate-fade-in">
                        <OutfitCard
                          outfit={displayedOutfits[currentOutfitIndex]}
                          originalImageBase64={imageBase64}
                          originalImageMimeType={imageFile?.type || null}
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
                          critique={critiques[displayedOutfits[currentOutfitIndex].name]}
                          onCritiqueClick={() => handleCritiqueClick(displayedOutfits[currentOutfitIndex])}
                          isCritiqueLoading={analyzingOutfit === displayedOutfits[currentOutfitIndex].name}
                          isPremium={true}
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
                {/* Hidden Trend unlock hint */}
                {hasBonusOutfit && displayedOutfits[currentOutfitIndex]?.style !== 'Future Forward' && (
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
                  </>
                )}

                {/* Seasonal Collections Button */}
                <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center animate-fade-in">
                    <button 
                        onClick={() => setShowSeasonalLanding(true)}
                        className="group relative overflow-hidden py-4 px-8 bg-gradient-to-r from-gold-500/10 to-amber-500/10 backdrop-blur-md border border-gold-500/30 rounded-2xl hover:border-gold-500/50 hover:shadow-lg hover:shadow-gold-500/10 transition-all duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <div className="relative flex items-center gap-3">
                            <span className="text-2xl">✦</span>
                            <div className="text-left">
                                <h3 className="text-lg font-serif font-bold text-gold-500">Seasonal Collections</h3>
                                <p className="text-sm text-gray-400">Valentine's • Spring • Summer...</p>
                            </div>
                        </div>
                    </button>

                    <button
                        onClick={() => handleGetCinemaCouture('dracula')}
                        className="group relative overflow-hidden py-4 px-8 bg-black/40 backdrop-blur-md border border-red-900/50 rounded-2xl hover:border-red-600/50 hover:shadow-lg hover:shadow-red-900/20 transition-all duration-500"
                    >
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <div className="relative flex items-center gap-3">
                            <span className="text-2xl">🩸</span>
                            <div className="text-left">
                                <h3 className="text-lg font-serif font-bold text-red-100">Cinema Couture</h3>
                                <p className="text-sm text-red-400 uppercase tracking-widest text-[10px]">Masterclass: Vampire 1992</p>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Fashion Through The Ages — Cinema Couture Eras */}
                <div className="mt-8 max-w-2xl mx-auto animate-fade-in">
                    <div className="text-center mb-4">
                        <p className="text-xs uppercase tracking-[0.3em] text-gold-500 font-medium">Fashion Through The Ages</p>
                        <h3 className="text-lg font-serif font-bold text-gray-200 mt-1">1800 — 2028</h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                        {([
                            { key: 'regency' as CinemaKey, icon: '🏛️', label: 'Regency', year: '1800s' },
                            { key: 'victorian' as CinemaKey, icon: '🖤', label: 'Victorian', year: '1837' },
                            { key: 'artdeco' as CinemaKey, icon: '💎', label: 'Art Deco', year: '1920s' },
                            { key: 'hollywood' as CinemaKey, icon: '🎬', label: 'Old Hollywood', year: '1930s' },
                            { key: 'newlook' as CinemaKey, icon: '👗', label: "The New Look", year: '1947' },
                            { key: 'mod60s' as CinemaKey, icon: '🌀', label: 'Mod & Space Age', year: '1960s' },
                            { key: 'disco70s' as CinemaKey, icon: '🪩', label: 'Disco', year: '1970s' },
                            { key: 'powersuit80s' as CinemaKey, icon: '💪', label: 'Power Dressing', year: '1980s' },
                            { key: 'grunge90s' as CinemaKey, icon: '🔗', label: 'Grunge', year: '1990s' },
                            { key: 'y2k' as CinemaKey, icon: '🦋', label: 'Y2K', year: '2000s' },
                            { key: 'minimalist2010s' as CinemaKey, icon: '🤍', label: 'Quiet Luxury', year: '2010s' },
                            { key: 'futurism2020s' as CinemaKey, icon: '🔮', label: 'Neo-Futurism', year: '2020s' },
                        ]).map(era => (
                            <button
                                key={era.key}
                                onClick={() => handleGetCinemaCouture(era.key)}
                                disabled={seasonalLoading}
                                className="group relative overflow-hidden py-3 px-3 bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl hover:border-gold-500/40 hover:bg-black/50 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed text-left"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{era.icon}</span>
                                    <div>
                                        <p className="text-xs font-bold text-gray-200 leading-tight">{era.label}</p>
                                        <p className="text-[10px] text-gray-500">{era.year}</p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Seasonal / Cinema loading spinner */}
                {seasonalLoading && <LoadingSpinner />}


                <div className="text-center mt-10 max-w-2xl mx-auto p-4 bg-gray-500/5 dark:bg-gray-800/20 rounded-lg">
                    <p className="font-semibold mb-1 text-xs text-gray-500 dark:text-gray-400">{suggestionsData.suggestions.safety_notes}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                    Trend data sourced from: {(suggestionsData.suggestions.trend_sources || []).join(', ')}.
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Curated From Top Fashion Houses</h4>
                        <div className="flex flex-wrap justify-center gap-2">
                            {['Aurélie', 'Rosso V', 'Tessuto', 'Jacques Soleil', 'Estructura', 'Blanc Noir', 'Atelier Select', 'Luxe Edit'].map((store) => (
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
                            // Deep LLM Props
                            critique={critiques[selectedOutfit.name]}
                            onCritiqueClick={() => handleCritiqueClick(selectedOutfit)}
                            isCritiqueLoading={analyzingOutfit === selectedOutfit.name}
                            isPremium={isPremiumUser()}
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
                                            gender={null}
                                            isSelectable={false}
                                            visualizedImage={visualizedImages[outfit.name] || null}
                                            onVisualizeComplete={handleVisualizeComplete}
                                            onImageClick={setFullscreenImage}
                                            onSaveToggle={() => handleSaveToggle(outfit)}
                                            isSaved={savedLooks.some(l => l.outfit.name === outfit.name)}
                                            canVisualize={canVisualize()}
                                            onPremiumRequired={() => setIsPremiumModalOpen(true)}
                                            // Deep LLM Props
                                            critique={critiques[outfit.name]}
                                            onCritiqueClick={() => handleCritiqueClick(outfit)}
                                            isCritiqueLoading={analyzingOutfit === outfit.name}
                                            isPremium={isPremiumUser()}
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
                styleDNA={styleDNA}
            />
        )}
        {isPremiumModalOpen && (
            <PremiumModal
                runsUsed={getRunCount()}
                onClose={() => setIsPremiumModalOpen(false)}
                onUnlock={() => {
                    // For demo: unlock premium (in production, this would go through Stripe)
                    setPremiumStatus(true);
                    setIsPremiumModalOpen(false);
                }}
            />
        )}
        {comicReliefMessage && (
            <ComicReliefToast 
                message={comicReliefMessage} 
                onClose={() => setComicReliefMessage(null)} 
            />
        )}
    </div>
    )}

    {/* Fullscreen image modal — global, works from any view */}
    {fullscreenImage && <ImageModal src={fullscreenImage} onClose={() => setFullscreenImage(null)} />}

    {/* Visualization progress — global patience indicator */}
    <VizProgressBar total={vizTotal} done={vizDone} />
    </>
  );
};

export default App;