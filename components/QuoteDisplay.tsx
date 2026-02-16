import React, { useState, useEffect, useCallback } from 'react';

type FashionWisdom = {
  quote: string;
  attribution: string;
  vibe: 'philosophical' | 'chaotic' | 'poetic' | 'savage' | 'mystical';
};

const fashionQuotes: FashionWisdom[] = [
  { quote: 'Every mirror is a runway if you walk away from it slowly enough.', attribution: 'Le Mot, MonChéri Atelier', vibe: 'philosophical' },
  { quote: 'Style is the only language that doesn\'t need translation — just audacity.', attribution: 'Le Mot, MonChéri Atelier', vibe: 'chaotic' },
  { quote: 'The best outfit is the one that makes strangers wonder what you\'re celebrating.', attribution: 'Le Mot, MonChéri Atelier', vibe: 'poetic' },
  { quote: 'Fashion fades, but the memory of a perfect silhouette is eternal.', attribution: 'Le Mot, MonChéri Atelier', vibe: 'mystical' },
  { quote: 'Dress like you\'re already the person you\'re becoming.', attribution: 'Le Mot, MonChéri Atelier', vibe: 'savage' },
  { quote: 'Elegance is when the inside is as beautiful as the outside.', attribution: 'Coco Chanel', vibe: 'philosophical' },
  { quote: 'In a world full of trends, I want to remain a classic.', attribution: 'Iman', vibe: 'poetic' },
  { quote: 'What you wear is how you present yourself to the world. Fashion is instant language.', attribution: 'Miuccia Prada', vibe: 'chaotic' },
  { quote: 'Clothes mean nothing until someone lives in them.', attribution: 'Marc Jacobs', vibe: 'mystical' },
  { quote: 'The joy of dressing is an art.', attribution: 'John Galliano', vibe: 'savage' },
];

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
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchQuote = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsRefreshing(true);
    // Pick a random quote from the local collection
    const randomIndex = Math.floor(Math.random() * fashionQuotes.length);
    setWisdom(fashionQuotes[randomIndex]);
    setTimeout(() => setIsRefreshing(false), 300);
  }, []);

  useEffect(() => { fetchQuote(); }, [fetchQuote]);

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
