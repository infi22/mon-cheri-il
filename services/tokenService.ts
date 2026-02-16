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
