import React from 'react';
import { SavedLook, StyleDNA } from '../types';
import { getStyleProgress } from '../services/achievementService';
import { getAllAchievementData } from '../services/achievementService';
import type { TokenEvent } from '../services/tokenService';

// ─── Types ─────────────────────────────────────────────

interface PremiumDashboardProps {
  savedLooks: SavedLook[];
  styleDNA: StyleDNA | null;
  isPremium: boolean;
  onClose: () => void;
  onRemoveLook: (outfitName: string) => void;
  onImageClick: (imageUrl: string) => void;
  onPremiumRequired: () => void;
  tokenBalance: number;
  tokenHistory: TokenEvent[];
}

// ─── Section: Stats Strip ──────────────────────────────

const DashboardStats: React.FC<{
  looksGenerated: number;
  savedCount: number;
  outfitsVisualized: number;
  tokenBalance: number;
}> = ({ looksGenerated, savedCount, outfitsVisualized, tokenBalance }) => {
  const stats = [
    { label: 'MonChéri Styles', value: looksGenerated, icon: '✦', color: 'text-blue-400' },
    { label: 'Looks Saved', value: savedCount, icon: '♡', color: 'text-rose-400' },
    { label: 'Visualized', value: outfitsVisualized, icon: '🪞', color: 'text-purple-400' },
    { label: 'MonChéri Tokens', value: tokenBalance, icon: '🪙', color: 'text-amber-400' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="flash-glass rounded-2xl p-4 text-center animate-fade-in-up"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className={`text-2xl mb-1 ${stat.color}`}>{stat.icon}</div>
          <div className="text-3xl font-display font-bold text-white tabular-nums">{stat.value}</div>
          <div className="text-[10px] uppercase tracking-widest text-white/30 mt-1 font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

// ─── Section: Style DNA ────────────────────────────────

const DashboardStyleDNA: React.FC<{
  styleDNA: StyleDNA | null;
  isPremium: boolean;
  onPremiumRequired: () => void;
  savedCount: number;
}> = ({ styleDNA, isPremium, onPremiumRequired, savedCount }) => {
  const isLocked = !isPremium;
  const isAvailable = isPremium && styleDNA !== null;

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-white/5" />
        <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 font-medium">Style DNA</p>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="relative">
        <div className={`flash-glass rounded-3xl p-6 sm:p-8 ${isLocked ? 'blur-sm pointer-events-none select-none' : ''} ${isAvailable ? 'animate-flash-pulse' : ''}`}>
          {isAvailable ? (
            <div className="flex flex-col md:flex-row gap-8">
              {/* Left: profile summary + brand affinities */}
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-[0.35em] text-amber-400/70 mb-3 font-medium">Your Style Profile</p>
                <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-3 leading-snug italic">
                  "{styleDNA.profile_summary}"
                </h3>
                <p className="text-xs text-white/40 mb-4">
                  Last evolved: {new Date(styleDNA.last_updated).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(styleDNA.brand_affinities || []).map(brand => (
                    <span key={brand}
                      className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/70 font-medium"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: trait score bars */}
              <div className="flex-1 max-w-xs">
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 mb-4 font-medium">Aesthetic Spectrum</p>
                {[
                  { label: 'Avant-Garde', value: styleDNA.trait_scores.avant_garde, barClass: 'bg-purple-500', glow: 'shadow-purple-500/40' },
                  { label: 'Minimalism', value: styleDNA.trait_scores.minimalism, barClass: 'bg-blue-500', glow: 'shadow-blue-500/40' },
                  { label: 'Romance', value: styleDNA.trait_scores.romance, barClass: 'bg-rose-400', glow: 'shadow-rose-400/40' },
                  { label: 'Dark Fashion', value: styleDNA.trait_scores.dark_fashion, barClass: 'bg-gray-400', glow: 'shadow-gray-400/20' },
                ].map(trait => (
                  <div key={trait.label} className="mb-3">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-white/50 font-medium">{trait.label}</span>
                      <span className="text-xs text-white/30 tabular-nums">{trait.value}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${trait.barClass} rounded-full shadow-lg ${trait.glow} transition-all duration-1000`}
                        style={{ width: `${trait.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">🧬</div>
              <h3 className="text-lg font-display font-bold text-white/60 mb-2">Style DNA Forming</h3>
              <p className="text-sm text-white/30">
                {savedCount < 3
                  ? `Save ${3 - savedCount} more look${3 - savedCount !== 1 ? 's' : ''} to unlock your Style DNA profile.`
                  : 'Your Style DNA is being analyzed...'
                }
              </p>
              <div className="flex justify-center gap-2 mt-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={`h-2 w-2 rounded-full transition-all ${i < savedCount ? 'bg-amber-400' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Lock overlay — free users */}
        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-black/20">
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-400/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="text-sm font-display font-bold text-white/80 mb-1">Style DNA</p>
              <p className="text-xs text-white/40 mb-4">Unlock your AI-generated style profile</p>
              <button
                onClick={onPremiumRequired}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest hover:border-amber-400/60 transition-all"
              >
                Upgrade to Elite
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// ─── Section: Achievements ─────────────────────────────

const DashboardAchievements: React.FC<{
  isPremium: boolean;
  onPremiumRequired: () => void;
}> = ({ isPremium, onPremiumRequired }) => {
  const achievements = getAllAchievementData();
  const unlocked = achievements.filter(a => a.unlocked);
  const locked = achievements.filter(a => !a.unlocked);
  const isLocked = !isPremium;

  const tierBorderMap: Record<string, string> = {
    bronze: 'border-amber-600/30 bg-amber-600/5',
    silver: 'border-slate-400/30 bg-slate-400/5',
    gold: 'border-yellow-400/30 bg-yellow-400/5',
    platinum: 'border-violet-400/30 bg-violet-500/5',
  };

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-white/5" />
        <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 font-medium">
          Achievements — {unlocked.length}/{achievements.length}
        </p>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="relative">
        <div className={`${isLocked ? 'blur-sm pointer-events-none select-none' : ''}`}>
          {unlocked.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
              {unlocked.map((a, i) => (
                <div
                  key={a.id}
                  className={`flash-glass rounded-2xl p-4 text-center border ${tierBorderMap[a.tier] || ''} animate-fade-in-up`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="text-3xl mb-2">{a.icon}</div>
                  <p className="text-xs font-bold text-white/80 leading-tight">{a.title}</p>
                  <p className="text-[10px] text-white/30 mt-1 leading-snug">{a.message}</p>
                </div>
              ))}
            </div>
          )}

          {locked.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {locked.map(a => (
                <div key={a.id} className="flash-glass rounded-xl p-3 text-center opacity-30">
                  <div className="text-2xl mb-1 grayscale">?</div>
                  <p className="text-[9px] text-white/20 font-medium">Locked</p>
                </div>
              ))}
            </div>
          )}

          {unlocked.length === 0 && locked.length === 0 && (
            <div className="text-center py-12 flash-glass rounded-3xl">
              <div className="text-4xl mb-3 opacity-30">🏆</div>
              <p className="text-sm text-white/30">Start generating looks to earn achievements</p>
            </div>
          )}
        </div>

        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-center p-4">
              <p className="text-sm font-display font-bold text-white/80 mb-1">Achievement Gallery</p>
              <p className="text-xs text-white/40 mb-4">Track your style journey</p>
              <button onClick={onPremiumRequired}
                className="px-5 py-2 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest hover:border-amber-400/60 transition-all">
                Upgrade
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// ─── Section: Saved Looks ──────────────────────────────

const DashboardSavedLooks: React.FC<{
  looks: SavedLook[];
  onRemove: (name: string) => void;
  onImageClick: (url: string) => void;
  isPremium: boolean;
  onPremiumRequired: () => void;
}> = ({ looks, onRemove, onImageClick, isPremium, onPremiumRequired }) => {

  const getRating = (outfitName: string): number => {
    const key = `moncheri-rating:${outfitName.replace(/\s+/g, '-')}`;
    const val = localStorage.getItem(key);
    if (!val) return 0;
    const parsed = parseInt(val, 10);
    return isNaN(parsed) ? 0 : parsed;
  };

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '150ms' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-white/5" />
        <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 font-medium">
          Saved Looks {looks.length > 0 && `— ${looks.length}`}
        </p>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      {looks.length === 0 ? (
        <div className="flash-glass rounded-3xl p-12 text-center">
          <div className="text-5xl mb-4 opacity-30">📸</div>
          <p className="text-base font-display font-bold text-white/50 mb-2">No Saved Looks Yet</p>
          <p className="text-sm text-white/30">
            Tap the bookmark icon on any outfit to build your collection.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {looks.map(({ outfit, visualizedImageUrl, timestamp }, i) => {
            const rating = getRating(outfit.name);
            return (
              <div
                key={outfit.name}
                className="group flash-glass rounded-2xl overflow-hidden animate-fade-in-up hover:border-white/15 transition-all duration-300"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {/* Image */}
                <div
                  className="relative aspect-[3/4] bg-white/3 cursor-pointer overflow-hidden"
                  onClick={() => visualizedImageUrl && onImageClick(visualizedImageUrl)}
                >
                  {visualizedImageUrl ? (
                    <img
                      src={visualizedImageUrl}
                      alt={outfit.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-4xl opacity-20">👗</span>
                    </div>
                  )}
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[9px] uppercase tracking-widest text-white/60 font-medium">
                      {outfit.style}
                    </span>
                  </div>
                </div>

                {/* Info strip */}
                <div className="p-3">
                  <h4 className="text-xs font-bold text-white/80 truncate leading-tight mb-1" title={outfit.name}>
                    {outfit.name}
                  </h4>

                  {/* Star rating — read-only */}
                  <div className="flex gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star} className={`text-[10px] ${star <= rating ? 'text-amber-400' : 'text-white/15'}`}>
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-[9px] text-white/20 mb-2">
                    {new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>

                  <button
                    onClick={() => onRemove(outfit.name)}
                    className="w-full text-center py-1.5 px-2 rounded-lg border border-red-500/15 text-red-500/50 text-[9px] font-bold uppercase tracking-widest hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 transition-all duration-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Soft upsell for free users with saves */}
      {!isPremium && looks.length > 0 && (
        <div className="mt-4 p-4 rounded-2xl bg-amber-400/5 border border-amber-400/10 flex items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            Upgrade to unlock AI Style DNA analysis of your saved looks.
          </p>
          <button
            onClick={onPremiumRequired}
            className="shrink-0 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-bold uppercase tracking-widest hover:border-amber-400/60 transition-all"
          >
            Upgrade
          </button>
        </div>
      )}
    </section>
  );
};

// ─── Section: Token Balance ────────────────────────────

const DashboardTokens: React.FC<{
  balance: number;
  history: TokenEvent[];
}> = ({ balance, history }) => {
  const MILESTONES = [25, 50, 100, 250, 500];
  const nextMilestone = MILESTONES.find(m => m > balance) || 500;
  const prevMilestone = [...MILESTONES].reverse().find(m => m <= balance) || 0;
  const progress = nextMilestone > prevMilestone
    ? ((balance - prevMilestone) / (nextMilestone - prevMilestone)) * 100
    : 100;

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-white/5" />
        <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 font-medium">MonChéri Tokens</p>
        <div className="h-px flex-1 bg-white/5" />
      </div>

      <div className="flash-glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start">

          {/* Balance + milestone progress */}
          <div className="flex-1">
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-5xl font-display font-bold text-amber-400 tabular-nums">{balance}</span>
              <span className="text-sm text-white/30 font-medium">MonChéri Tokens</span>
              <div className="group relative ml-2">
                 <span className="text-xs text-white/20 cursor-help border-b border-white/20">?</span>
                 <div className="absolute left-0 bottom-full mb-2 w-48 p-3 bg-black/90 border border-white/10 rounded-xl text-[10px] text-white/70 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                   MonChéri Tokens are your currency for exclusive style unlocks and premium features. Earn them by engaging with the app!
                 </div>
              </div>
            </div>

            <div className="mb-2">
              <div className="flex justify-between mb-1.5">
                <span className="text-[10px] text-white/30">{prevMilestone}</span>
                <span className="text-[10px] text-amber-400/70 font-bold">Next: {nextMilestone}</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
            </div>

            {/* How to earn */}
            <div className="mt-4 grid grid-cols-2 gap-1.5">
              {[
                { label: 'Generate looks', amount: '+10' },
                { label: 'Save a look', amount: '+5' },
                { label: 'Visualize', amount: '+3' },
                { label: 'Rate look', amount: '+2' },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center py-1 px-2 rounded-lg bg-white/3">
                  <span className="text-[10px] text-white/30">{item.label}</span>
                  <span className="text-[10px] text-amber-400 font-bold">{item.amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          {history.length > 0 && (
            <div className="flex-1 max-w-xs w-full">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-medium mb-3">Recent Activity</p>
              <div className="space-y-1.5">
                {history.slice(0, 6).map((event, i) => (
                  <div key={`${event.timestamp}-${i}`} className="flex items-center justify-between py-1.5 px-3 rounded-xl bg-white/3">
                    <span className="text-[10px] text-white/40 truncate mr-2">{event.description}</span>
                    <span className="text-[10px] text-emerald-400 font-bold shrink-0">+{event.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// ─── Main Dashboard Component ──────────────────────────

const PremiumDashboard: React.FC<PremiumDashboardProps> = ({
  savedLooks,
  styleDNA,
  isPremium,
  onClose,
  onRemoveLook,
  onImageClick,
  onPremiumRequired,
  tokenBalance,
  tokenHistory,
}) => {
  const progress = getStyleProgress();

  return (
    <div className="fixed inset-0 z-40 bg-[#050505] overflow-y-auto animate-fade-in">
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-[16%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-[16%] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-3/4 left-1/2 w-[300px] h-[300px] bg-amber-500/3 rounded-full blur-3xl" />
      </div>

      {/* Sticky header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-medium mb-0.5">MonChéri</p>
            <h1 className="text-xl font-display font-bold text-white tracking-tight">My Style</h1>
          </div>

          <div className="flex items-center gap-4">
            {isPremium ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20">
                <span className="text-amber-400 text-sm">♛</span>
                <span className="text-[11px] uppercase tracking-widest text-amber-400 font-bold">Elite</span>
              </div>
            ) : (
              <button
                onClick={onPremiumRequired}
                className="text-[11px] uppercase tracking-widest text-white/40 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/30 px-3 py-1.5 rounded-full"
              >
                Upgrade
              </button>
            )}

            <button
              onClick={onClose}
              className="h-9 w-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all"
              aria-label="Close dashboard"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pb-20 pt-8 space-y-8">
        <DashboardStats
          looksGenerated={progress.looksGenerated}
          savedCount={savedLooks.length}
          outfitsVisualized={progress.outfitsVisualized}
          tokenBalance={tokenBalance}
        />

        <DashboardStyleDNA
          styleDNA={styleDNA}
          isPremium={isPremium}
          onPremiumRequired={onPremiumRequired}
          savedCount={savedLooks.length}
        />

        <DashboardAchievements
          isPremium={isPremium}
          onPremiumRequired={onPremiumRequired}
        />

        <DashboardSavedLooks
          looks={savedLooks}
          onRemove={onRemoveLook}
          onImageClick={onImageClick}
          isPremium={isPremium}
          onPremiumRequired={onPremiumRequired}
        />

        <DashboardTokens
          balance={tokenBalance}
          history={tokenHistory}
        />
      </div>
    </div>
  );
};

export default PremiumDashboard;
