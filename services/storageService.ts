import { SavedLook, StyleDNA } from '../types';

// Dev mode: bypasses all premium/run/viz limits
// Controlled by Vite env — 'true' on port 3000 (dev), 'false' on port 3001 (user mode)
const DEV_MODE = import.meta.env.VITE_DEV_MODE === 'true';

const SAVED_LOOKS_KEY = 'moncheri-saved-looks';
const RUN_COUNT_KEY = 'moncheri-run-count';
const STYLE_DNA_KEY = 'moncheri-style-dna';
const STYLE_DNA_LAST_COUNT_KEY = 'moncheri-style-dna-last-count';

// === Style DNA Persistence ===

export const getStyleDNA = (): StyleDNA | null => {
  try {
    const dna = localStorage.getItem(STYLE_DNA_KEY);
    return dna ? JSON.parse(dna) : null;
  } catch {
    return null;
  }
};

export const saveStyleDNA = (dna: StyleDNA) => {
  localStorage.setItem(STYLE_DNA_KEY, JSON.stringify(dna));
  // Update the count reference so we know when to next update
  const currentCount = getSavedLooks().length;
  localStorage.setItem(STYLE_DNA_LAST_COUNT_KEY, currentCount.toString());
};

export const shouldRegenerateDNA = (): boolean => {
  const currentCount = getSavedLooks().length;
  const lastCount = parseInt(localStorage.getItem(STYLE_DNA_LAST_COUNT_KEY) || '0', 10) || 0;
  
  // First run: if we have > 3 looks but no DNA, generate it
  if (currentCount >= 3 && !localStorage.getItem(STYLE_DNA_KEY)) return true;

  // Subsequent runs: Regenerate every 5 new looks
  return (currentCount - lastCount) >= 5;
};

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

// === User Mode Init ===
// On port 3001 (VITE_DEV_MODE=false), ensure a clean free-user experience.
// Uses sessionStorage flag so the full reset only happens once per browser session
// (opening/reopening the tab). Within a session, run count accumulates normally.
const SESSION_INIT_KEY = 'moncheri-session-init';

export const ensureFreeUserState = () => {
    if (DEV_MODE) return; // No-op in dev

    // Only reset once per browser session
    if (!sessionStorage.getItem(SESSION_INIT_KEY)) {
        localStorage.removeItem(PREMIUM_KEY);
        localStorage.removeItem(RUN_COUNT_KEY);
        localStorage.removeItem(FREE_VIZ_KEY);
        sessionStorage.setItem(SESSION_INIT_KEY, '1');
        console.log(
          '%c[MonChéri Paywall] New session — reset to 0/3 free runs',
          'color: #f59e0b; font-weight: bold;'
        );
    } else {
        console.log(
          `%c[MonChéri Paywall] Session active — runs: ${getRunCount()}/${FREE_RUNS_LIMIT}`,
          'color: #f59e0b; font-weight: bold;'
        );
    }
};