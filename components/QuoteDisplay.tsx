import React, { useState, useEffect, useCallback } from 'react';
import { getFashionQuote, FashionWisdom } from '../services/geminiService';

const vibeConfig = {
  philosophical: {
    icon: '◈',
    accent: 'text-gray-400',
    border: 'border-white/5',
  },
  chaotic: {
    icon: '⚡',
    accent: 'text-amber-400/80',
    border: 'border-amber-500/10',
  },
  poetic: {
    icon: '✧',
    accent: 'text-violet-300/80',
    border: 'border-violet-400/10',
  },
  savage: {
    icon: '✦',
    accent: 'text-rose-400/70',
    border: 'border-rose-500/10',
  },
  mystical: {
    icon: '◉',
    accent: 'text-emerald-300/80',
    border: 'border-emerald-400/10',
  },
};

const QuoteDisplay: React.FC = () => {
  const [wisdom, setWisdom] = useState<FashionWisdom | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchQuote = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setIsRefreshing(true);
      else setLoading(true);
      const result = await getFashionQuote();
      setWisdom(result);
    } catch {
      setWisdom({
        quote: 'Every mirror is a runway if you walk away from it slowly enough.',
        attribution: 'Le Mot, MonChéri Atelier',
        vibe: 'philosophical',
      });
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => { fetchQuote(); }, [fetchQuote]);

  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto my-6 px-4">
        <div className="text-center py-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500/60 animate-pulse">Le Mot is composing...</p>
        </div>
      </div>
    );
  }

  if (!wisdom) return null;

  const config = vibeConfig[wisdom.vibe] || vibeConfig.philosophical;

  return (
    <div className="w-full max-w-md mx-auto my-6 px-4 animate-fade-in">
      {/* Minimal floating quote */}
      <div className="relative text-center">
        {/* Opening quote mark */}
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-3xl text-gold-500/30 font-serif select-none">"</span>
        
        {/* Quote text */}
        <p className="text-lg md:text-xl font-serif italic text-white/90 leading-relaxed px-6 pt-4">
          {wisdom.quote}
        </p>
        
        {/* Attribution line */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className={`text-sm ${config.accent}`}>{config.icon}</span>
          <p className="text-xs font-medium text-white/40 uppercase tracking-widest">
            {wisdom.attribution}
          </p>
        </div>
        
        {/* Refresh button - subtle */}
        <button
          onClick={() => fetchQuote(true)}
          disabled={isRefreshing}
          className="mt-3 text-[10px] uppercase tracking-[0.15em] text-white/25 hover:text-gold-500/60 transition-all disabled:opacity-30 flex items-center gap-1.5 mx-auto"
          aria-label="New quote"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          {isRefreshing ? 'composing...' : 'refresh'}
        </button>
      </div>
    </div>
  );
};

export default QuoteDisplay;
