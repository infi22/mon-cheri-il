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
  
  // Time-based achievements
  'night-owl': {
    title: 'Midnight Vogue',
    message: 'Creativity strikes at midnight. You\'re designing while the world sleeps.',
    icon: '🌙',
    tier: 'silver',
  },
  'early-bird': {
    title: 'Dawn Patrol',
    message: 'Style starts with the sun. You\'re ahead of the trends.',
    icon: '🌅',
    tier: 'silver',
  },
  'weekend-warrior': {
    title: 'Weekend Edit',
    message: 'Saturday and Sunday are for style. You never take a day off.',
    icon: '🥂',
    tier: 'bronze',
  },
};

// Get current progress
export const getStyleProgress = (): StyleProgress => {
  const defaults: StyleProgress = {
    looksGenerated: 0,
    looksSaved: 0,
    outfitsVisualized: 0,
    trendsUnlocked: 0,
    seasonsExplored: 0,
  };
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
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
  
  // Time-based checks
  const hour = new Date().getHours();
  const day = new Date().getDay();
  
  if (hour >= 22 || hour < 4) tryUnlockAchievement('night-owl');
  if (hour >= 5 && hour < 8) tryUnlockAchievement('early-bird');
  if (day === 0 || day === 6) tryUnlockAchievement('weekend-warrior');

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

// === Dashboard Data Export ===

export interface AchievementDisplayItem {
  id: string;
  title: string;
  message: string;
  icon: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlocked: boolean;
}

export const getAllAchievementData = (): AchievementDisplayItem[] => {
  const unlockedIds = getUnlockedAchievements();
  return Object.entries(ACHIEVEMENT_CATALOG).map(([id, def]) => ({
    id,
    ...def,
    unlocked: unlockedIds.includes(id),
  }));
};
