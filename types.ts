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

export type SeasonId = 'halloween' | 'winter' | 'valentine' | 'spring' | 'summer' | 'nye' | 'wedding' | 'bachelor' | 'prom' | 'birthday' | 'graduation' | 'babyshower' | 'festival' | 'purim' | 'yomhaatzmaut' | 'roshhashana' | 'sukkot' | 'shabbat' | 'batmitzvah' | 'dracula' | 'regency' | 'victorian' | 'artdeco' | 'hollywood' | 'newlook' | 'mod60s' | 'disco70s' | 'powersuit80s' | 'grunge90s' | 'y2k' | 'minimalist2010s' | 'futurism2020s';

export interface Outfit {
  name: string;
  style: string; // Dynamic — Luxury Edition, Wedding Couture, Festival Fever, etc.
  items: OutfitItem[];
  reason: string;
  badge?: string; // e.g. "Silhouette Sculptor — crafts new shapes from classic ideas"
  search_terms: string[];
}

export interface FacialAnalysis {
  score: number; // 0-10 intensity/tantrum level
  emotion: string; // e.g. "grumpy", "crying", "pissed off", "ecstatic"
  gender_presentation: "masculine" | "feminine" | "androgynous"; // NEW: Detected presentation
  comic_relief: string | null; // The funny message when expression score is high
}

export interface OutfitResponse {
  outfits: Outfit[];
  trend_sources: string[];
  safety_notes: string;
  facialAnalysis?: FacialAnalysis;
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

// === DEEP LLM FEATURES ===

export interface StyleDNA {
  profile_summary: string; // "User favors architectural silhouettes..."
  trait_scores: {
    avant_garde: number; // 0-100
    minimalism: number;
    romance: number;
    dark_fashion: number;
  };
  brand_affinities: string[]; // ["La Ligne", "Viktor Drape"]
  last_updated: number;
}

export interface Critique {
  text: string; // The full critique
  blur_index: number; // Character index where the blur starts for free users
  historical_reference?: string; // "1947 New Look"
  color_theory?: string; // "Complementary contrast..."
}

// Extend Outfit to include critique (optional for backward compatibility)
export interface OutfitWithCritique extends Outfit {
  critique?: Critique;
}