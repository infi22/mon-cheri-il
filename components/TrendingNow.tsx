import React, { useEffect, useRef } from 'react';
import { getCurrentTrends, TRENDING_COLORS_2025_2026, getCurrentSeason, TrendInfo } from '../services/trendService';

interface TrendingNowProps {
  isPremium: boolean;
  onTrendSelect?: (trend: TrendInfo) => void;
  isLoading?: boolean;
}

// Mood-based accent colors for each trend card
const trendAccents: Record<string, { gradient: string; glow: string; border: string; icon: string }> = {
  'Bubble Silhouettes':   { gradient: 'from-sky-500/20 to-violet-500/10',      glow: 'bg-sky-500/10',    border: 'border-sky-400/20',    icon: '🫧' },
  'Romantic Ruffles':     { gradient: 'from-rose-500/20 to-pink-500/10',       glow: 'bg-rose-500/10',   border: 'border-rose-400/20',   icon: '🌸' },
  'Gothic Romance':       { gradient: 'from-purple-900/30 to-red-900/15',      glow: 'bg-purple-500/10', border: 'border-purple-400/20', icon: '🖤' },
  'Elevated Athleisure':  { gradient: 'from-emerald-500/15 to-teal-500/10',    glow: 'bg-emerald-500/8', border: 'border-emerald-400/20',icon: '🏛' },
  'Quiet Luxury':         { gradient: 'from-amber-800/20 to-stone-800/15',     glow: 'bg-amber-500/8',   border: 'border-gold-500/20',   icon: '🤍' },
  'Power Tailoring':      { gradient: 'from-red-900/25 to-stone-900/15',       glow: 'bg-red-500/8',     border: 'border-red-400/20',    icon: '🔱' },
  'Sheer Layers':         { gradient: 'from-blue-500/15 to-indigo-500/10',     glow: 'bg-blue-500/8',    border: 'border-blue-300/20',   icon: '🦋' },
  'Leopard Everything':   { gradient: 'from-amber-700/25 to-orange-900/15',    glow: 'bg-amber-500/10',  border: 'border-amber-400/20',  icon: '🐆' },
  'Low-Rise Revival':     { gradient: 'from-fuchsia-500/15 to-pink-500/10',    glow: 'bg-fuchsia-500/8', border: 'border-fuchsia-400/20',icon: '⚡' },
  'Coquette Core':        { gradient: 'from-pink-400/20 to-rose-300/10',       glow: 'bg-pink-500/10',   border: 'border-pink-300/25',   icon: '🎀' },
  'Safari Chic':          { gradient: 'from-yellow-800/20 to-green-900/10',    glow: 'bg-yellow-600/8',  border: 'border-yellow-500/20', icon: '🌿' },
  'Velvet Luxe':          { gradient: 'from-violet-900/30 to-rose-900/15',     glow: 'bg-violet-500/10', border: 'border-violet-400/20', icon: '👑' },
};

const defaultAccent = { gradient: 'from-white/10 to-white/5', glow: 'bg-white/5', border: 'border-white/10', icon: '✦' };

const TrendingNow: React.FC<TrendingNowProps> = ({ isPremium, onTrendSelect, isLoading = false }) => {
  const season = getCurrentSeason();
  const trends = getCurrentTrends();
  const colors = TRENDING_COLORS_2025_2026.filter(c => c.season === season || c.season === 'all').slice(0, 6);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll effect (paused on hover)
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      if (scrollRef.current && !scrollRef.current.matches(':hover')) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 10;
        scrollRef.current.scrollTo({
          left: isAtEnd ? 0 : scrollLeft + 340,
          behavior: isAtEnd ? 'auto' : 'smooth'
        });
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isLoading]);

  return (
    <div className="w-full mt-12 mb-10 relative">

      {/* ── Section Header ── */}
      <div className="flex items-end justify-between px-6 mb-8 animate-fade-in-up">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse box-shadow-[0_0_10px_rgba(239,68,68,0.6)]"></span>
             <p className="text-[10px] font-luxury uppercase tracking-[0.3em] text-white/60">Live Trends</p>
          </div>
          <h3 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-editorial">
            Trending Now <span className="text-white/20 font-serif italic ml-2 text-2xl">{season}</span>
          </h3>
        </div>
        {isPremium && (
          <div className="hidden sm:flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
            <span className="text-[10px] font-luxury uppercase tracking-[0.25em] text-white/40 group-hover:text-white/80 transition-colors">
              AI Interactive
            </span>
             <div className="h-px w-8 bg-white/20 group-hover:w-12 transition-all duration-500" />
          </div>
        )}
      </div>

      {/* ── Horizontal Scroll ── */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-8 px-6 snap-x snap-mandatory scrollbar-hide items-stretch"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {trends.map((trend, idx) => {
          const accent = trendAccents[trend.name] || defaultAccent;

          return (
            <div 
              key={idx} 
              className="flex-shrink-0 w-[300px] sm:w-[340px] snap-center group/card animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div
                className={`relative h-full flex flex-col justify-between overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-md transition-all duration-500 group-hover/card:-translate-y-2 group-hover/card:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] cursor-pointer`}
                onClick={() => isPremium && onTrendSelect && !isLoading ? onTrendSelect(trend) : undefined}
              >
                {/* Dynamic Gradient Background (Subtle) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${accent.gradient} opacity-20 group-hover/card:opacity-30 transition-opacity duration-500`} />
                
                {/* Glass Glint Effect */}
                <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-0 group-hover/card:animate-shine" />

                <div className="relative p-6 flex flex-col h-full">
                  
                  {/* Top: Icon + Rank */}
                  <div className="flex items-start justify-between mb-auto">
                    <div className={`w-12 h-12 rounded-full ${accent.glow} flex items-center justify-center border ${accent.border} group-hover/card:scale-110 transition-transform duration-500`}>
                      <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{accent.icon}</span>
                    </div>
                    <span className="text-[10px] font-mono text-white/30 tracking-widest bg-white/5 px-2 py-1 rounded-sm border border-white/5">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Middle: Content */}
                  <div className="mt-8 mb-6">
                    <h4 className="text-2xl font-display text-white mb-3 leading-tight group-hover/card:text-transparent group-hover/card:bg-clip-text group-hover/card:bg-gradient-to-r group-hover/card:from-white group-hover/card:to-gray-400 transition-all duration-500">
                      {trend.name}
                    </h4>
                    <p className="text-sm text-white/50 font-light leading-relaxed line-clamp-3 group-hover/card:text-white/70 transition-colors">
                      {trend.description}
                    </p>
                  </div>

                  {/* Bottom: Action / Designers */}
                  <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                     <div className="flex -space-x-2">
                        {/* Placeholder designer avatars if available, otherwise just names */}
                        <div className="w-6 h-6 rounded-full bg-white/10 border border-black flex items-center justify-center text-[8px] text-white/60">A</div>
                        <div className="w-6 h-6 rounded-full bg-white/5 border border-black flex items-center justify-center text-[8px] text-white/60">B</div>
                     </div>
                     
                     {isPremium ? (
                       <div className="flex items-center gap-2 text-white/40 group-hover/card:text-white transition-colors">
                          <span className="text-[10px] uppercase tracking-wider font-medium">Explore</span>
                          <svg className="w-3 h-3 group-hover/card:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                       </div>
                     ) : (
                        <span className="text-[10px] uppercase tracking-wider text-white/20">Locked</span>
                     )}
                  </div>

                </div>
              </div>
            </div>
          );
        })}

        {/* ── Color Palette Card (Redesigned to Match) ── */}
        <div className="flex-shrink-0 w-[260px] snap-center animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <div className="h-full flex flex-col rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-sm p-6 relative overflow-hidden group/palette">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-[50px] pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-display text-white">Palette</h4>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                   <span className="text-sm">🎨</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 flex-1">
                {colors.map((color, i) => (
                  <div key={color.name} className="flex flex-col gap-2 group/color cursor-default">
                    <div 
                      className="h-10 w-full rounded-lg border border-white/10 shadow-sm transition-transform duration-300 group-hover/color:scale-105 group-hover/color:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-[9px] text-white/30 uppercase tracking-widest truncate">{color.name}</span>
                  </div>
                ))}
              </div>

               <div className="mt-6 pt-4 border-t border-white/5">
                  <p className="text-[10px] text-white/30 italic text-center">
                    "Colors of the season reflect a grounded optimism."
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-[--void-bg] via-[--void-bg]/80 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-[--void-bg] via-[--void-bg]/80 to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default TrendingNow;
