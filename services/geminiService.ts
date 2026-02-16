import { OutfitResponse, GroundingChunk, Outfit, SavedLook, Theme, themes, SeasonId, StyleDNA, Critique } from '../types';
import { getTrendBrief, getCurrentSeason } from './trendService';
import { getStyleDNA } from './storageService'; // We might need this, or pass it in

// Function to get the backend URL
// In development, Vite proxy handles /api -> localhost:3005
// In production, we use the VITE_API_URL environment variable + /api path
const API_BASE = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api` 
  : '/api';

export interface SuggestionsResult {
  suggestions: OutfitResponse;
  sources: GroundingChunk[];
}

export type CinemaKey = 'dracula' | 'regency' | 'victorian' | 'artdeco' | 'hollywood' | 'newlook' | 'mod60s' | 'disco70s' | 'powersuit80s' | 'grunge90s' | 'y2k' | 'minimalist2010s' | 'futurism2020s';

// Define helper types for event logic (kept client-side as it doesn't use API key)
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

// --- API PROXY METHODS ---

export const getOutfitSuggestions = async (
  imageBase64: string, 
  imageMimeType: string, 
  runCount: number,
  styleDNA?: StyleDNA | null
): Promise<SuggestionsResult> => {
  const response = await fetch(`${API_BASE}/generate-outfit-suggestions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, imageMimeType, runCount, styleDNA }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

export const getOutfitVariations = async (
  imageBase64: string, 
  imageMimeType: string, 
  selectedOutfit: Outfit,
  modificationPrompt?: string
): Promise<Outfit[]> => {
  const response = await fetch(`${API_BASE}/generate-outfit-variations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, imageMimeType, originalOutfit: selectedOutfit, modificationPrompt }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

export const editImage = async (
  imageBase64: string, 
  mimeType: string, 
  prompt: string,
  maskImageBase64?: string
): Promise<string> => {
  const response = await fetch(`${API_BASE}/edit-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, imageMimeType: mimeType, prompt, maskImageBase64 }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  const data = await response.json();
  return data.result;
};

export const getOutfitCritique = async (
  outfit: Outfit, 
  imageBase64: string, 
  imageMimeType: string
): Promise<{ text: string; blur_index: number; historical_reference?: string; color_theory?: string }> => {
  const response = await fetch(`${API_BASE}/critique-outfit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ outfit, imageBase64, imageMimeType }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

export const getTrendOutfits = async (
  imageBase64: string, 
  imageMimeType: string, 
  trendId: string
): Promise<Outfit[]> => {
  const response = await fetch(`${API_BASE}/trend-outfits`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, imageMimeType, trendId }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

export const getSeasonalOutfits = async (
  imageBase64: string, 
  imageMimeType: string, 
  seasonId: SeasonId
): Promise<Outfit[]> => {
  const response = await fetch(`${API_BASE}/seasonal-outfits`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, imageMimeType, seasonId }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

export const generateStyleDNA = async (savedLooks: SavedLook[]): Promise<StyleDNA> => {
  const response = await fetch(`${API_BASE}/style-dna`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      // API expects savedLooks directly or params? server logic expects `savedLooks` arg in function signature?
      // Wait, server/index.ts calls: generateStyleDNA(imageBase64, imageMimeType) ? 
      // No... server/index.ts: app.post('/api/style-dna', ... { imageBase64, imageMimeType })
      // BUT geminiService.ts: generateStyleDNA(savedLooks: SavedLook[])
      // Mismatch in server/index.ts! I need to fix server/index.ts to accept savedLooks.
      // I will fix client call here to send savedLooks, and I'll need to FIX server/index.ts next tool call.
      savedLooks 
    }),
  });

  // HACK: Handling the server logic mismatch.
  // I need to update server/index.ts to pass `req.body.savedLooks` to `generateStyleDNA`.
  // Here I send `savedLooks`.
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

export const getCinemaCouture = async (
  movieKey: CinemaKey,
  imageBase64: string,
  imageMimeType: string
): Promise<Outfit[]> => {
  const response = await fetch(`${API_BASE}/cinema-couture`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ movieKey, imageBase64, imageMimeType }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Server error: ${response.status}`);
  }

  return response.json();
};

// --- CLIENT-SIDE EVENTS (No API Key needed) ---

export const getEvent = (input: MoncheriEventInput): MoncheriEventResult => {
  // Simple deterministic rule-based logic for now
  // This avoids a server roundtrip for UI feedback
  
  let animation_hint: MoncheriEventResult['animation_hint'] = 'none';
  let banner_title = "";
  let banner_subtitle = "";
  let toast_text = "";
  
  if (input.type === 'progress_check' && input.action_count === 3) {
      toast_text = "The algorithm is... studying you. 👁️";
      animation_hint = 'toast_pop';
  } else if (input.type === 'save' && input.look_index % 5 === 0) {
      banner_title = "TASTE VERIFIED";
      banner_subtitle = "You're collecting masterpieces.";
      animation_hint = 'banner_reveal';
  }

  return {
    toast_text,
    banner_title,
    banner_subtitle,
    narrator_line: "",
    source_line: "System",
    animation_hint
  };
};