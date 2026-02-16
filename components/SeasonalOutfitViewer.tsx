import React, { useState } from 'react';
import { Outfit, SeasonId } from '../types';
import OutfitCard from './OutfitCard';

interface SeasonalOutfitViewerProps {
  season: SeasonId;
  outfits: Outfit[];
  originalImageBase64: string | null;
  originalImageMimeType: string | null;
  visualizedImages: Record<string, string>;
  onVisualizeComplete: (outfitName: string, imageUrl: string) => void;
  onImageClick: (url: string) => void;
  onSaveToggle: (outfit: Outfit) => void;
  savedLooks: string[];
  onBack: () => void;
  canVisualize: boolean;
  onPremiumRequired: () => void;
}

const SEASON_META: Record<string, { name: string; icon: string; gradient: string; accent: string }> = {
  valentine: { name: "Valentine's Romance", icon: '♥', gradient: 'from-rose-900/40 to-pink-900/20', accent: 'text-rose-400' },
  spring: { name: 'Spring Bloom', icon: '✿', gradient: 'from-emerald-900/40 to-teal-900/20', accent: 'text-emerald-400' },
  summer: { name: 'Summer Radiance', icon: '☼', gradient: 'from-amber-900/40 to-orange-900/20', accent: 'text-amber-400' },
  halloween: { name: 'Halloween Couture', icon: '◐', gradient: 'from-orange-900/40 to-purple-900/20', accent: 'text-orange-400' },
  winter: { name: 'Winter Éclat', icon: '❆', gradient: 'from-sky-900/40 to-blue-900/20', accent: 'text-sky-400' },
  nye: { name: 'NYE Glamour', icon: '✦', gradient: 'from-yellow-900/30 to-amber-900/20', accent: 'text-gold-500' },
  wedding: { name: 'Wedding Couture', icon: '💍', gradient: 'from-rose-900/40 to-pink-900/20', accent: 'text-rose-300' },
  bachelor: { name: 'Bachelor Bash', icon: '🥂', gradient: 'from-fuchsia-900/40 to-purple-900/20', accent: 'text-fuchsia-300' },
  cincodemayo: { name: 'Cinco Fiesta', icon: '🪅', gradient: 'from-green-900/40 to-red-900/20', accent: 'text-green-400' },
  july4th: { name: 'Stars & Stripes Luxe', icon: '🎆', gradient: 'from-blue-900/40 to-red-900/20', accent: 'text-red-400' },
  prom: { name: 'Prom Royalty', icon: '👑', gradient: 'from-violet-900/40 to-indigo-900/20', accent: 'text-violet-400' },
  birthday: { name: 'Birthday Icon', icon: '🎂', gradient: 'from-fuchsia-900/40 to-pink-900/20', accent: 'text-fuchsia-400' },
  graduation: { name: 'Magna Cum Drip', icon: '🎓', gradient: 'from-blue-900/40 to-slate-900/20', accent: 'text-blue-400' },
  babyshower: { name: 'Bloom & Bump', icon: '🍼', gradient: 'from-sky-900/40 to-pink-900/20', accent: 'text-sky-300' },
  festival: { name: 'Festival Fever', icon: '🎪', gradient: 'from-yellow-900/40 to-red-900/20', accent: 'text-yellow-400' },
  dracula: { name: 'Immortal Romance', icon: '🧛🏻‍♀️', gradient: 'from-red-950 to-black', accent: 'text-red-600' },
  regency: { name: 'Empire Elegance', icon: '🏛️', gradient: 'from-amber-900/30 to-cream-900/20', accent: 'text-amber-300' },
  victorian: { name: 'Dark Romanticism', icon: '🖤', gradient: 'from-gray-950 to-purple-950', accent: 'text-purple-400' },
  artdeco: { name: 'Gatsby Grandeur', icon: '💎', gradient: 'from-yellow-900/40 to-black', accent: 'text-yellow-400' },
  hollywood: { name: 'Silver Screen Siren', icon: '🎬', gradient: 'from-gray-900/60 to-black', accent: 'text-gray-300' },
  newlook: { name: 'Post-War Opulence', icon: '👗', gradient: 'from-rose-900/30 to-cream-900/20', accent: 'text-rose-300' },
  mod60s: { name: 'Youthquake Revolution', icon: '🌀', gradient: 'from-cyan-900/40 to-pink-900/20', accent: 'text-cyan-400' },
  disco70s: { name: 'Nightlife Decadence', icon: '🪩', gradient: 'from-purple-900/40 to-pink-900/20', accent: 'text-purple-300' },
  powersuit80s: { name: 'Shoulder Pad Supremacy', icon: '💪', gradient: 'from-fuchsia-900/40 to-blue-900/20', accent: 'text-fuchsia-400' },
  grunge90s: { name: 'Anti-Fashion Rebellion', icon: '🔗', gradient: 'from-stone-900/50 to-black', accent: 'text-stone-400' },
  y2k: { name: 'Millennium Excess', icon: '🦋', gradient: 'from-pink-900/40 to-blue-900/20', accent: 'text-pink-400' },
  minimalist2010s: { name: 'Quiet Luxury', icon: '🤍', gradient: 'from-stone-900/30 to-neutral-900/20', accent: 'text-stone-300' },
  futurism2020s: { name: "Tomorrow's Couture", icon: '🔮', gradient: 'from-indigo-950 to-violet-950', accent: 'text-violet-400' },
};

const SeasonalOutfitViewer: React.FC<SeasonalOutfitViewerProps> = ({
  season,
  outfits,
  originalImageBase64,
  originalImageMimeType,
  visualizedImages,
  onVisualizeComplete,
  onImageClick,
  onSaveToggle,
  savedLooks,
  onBack,
  canVisualize,
  onPremiumRequired,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const meta = SEASON_META[season] ?? SEASON_META['summer'];

  if (outfits.length === 0) return null;

  return (
    <div className={`min-h-screen bg-gradient-to-b ${meta.gradient} relative`}>
      {/* Ambient background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-gentle-drift" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-gentle-drift" style={{ animationDelay: '3s' }} />
      </div>

      {/* Fixed Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium">Back</span>
          </button>
          
          <div className="flex items-center gap-3">
            <span className={`text-2xl ${meta.accent}`}>{meta.icon}</span>
            <div className="text-right">
              <p className="text-xs text-gray-400 uppercase tracking-wider">Seasonal Collection</p>
              <h1 className="text-lg font-serif font-bold text-white">{meta.name}</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 py-8 px-4">
        <div className="max-w-lg mx-auto">
          {/* Collection counter */}
          <div className="text-center mb-6">
            <p className="text-sm text-gray-400">
              Look <span className={`font-bold ${meta.accent}`}>{currentIndex + 1}</span> of {outfits.length}
            </p>
          </div>

          {/* Outfit Card */}
          <div className="relative">
            <div key={currentIndex} className="animate-fade-in">
              <OutfitCard
                outfit={outfits[currentIndex]}
                originalImageBase64={originalImageBase64}
                originalImageMimeType={originalImageMimeType}
                gender={null}
                onSelect={() => {}}
                isSelectable={false}
                visualizedImage={visualizedImages[outfits[currentIndex].name] || null}
                onVisualizeComplete={onVisualizeComplete}
                onImageClick={onImageClick}
                onSaveToggle={() => onSaveToggle(outfits[currentIndex])}
                isSaved={savedLooks.includes(outfits[currentIndex].name)}
                canVisualize={canVisualize}
                onPremiumRequired={onPremiumRequired}
              />
            </div>

            {/* Navigation Arrows */}
            {outfits.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className="absolute top-1/2 -left-2 md:-left-16 transform -translate-y-1/2 p-3 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-white hover:bg-black/60 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  aria-label="Previous outfit"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setCurrentIndex(prev => Math.min(outfits.length - 1, prev + 1))}
                  disabled={currentIndex === outfits.length - 1}
                  className="absolute top-1/2 -right-2 md:-right-16 transform -translate-y-1/2 p-3 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-white hover:bg-black/60 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  aria-label="Next outfit"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Outfit Selector Pills */}
          <div className="flex justify-center gap-3 mt-6">
            {outfits.map((outfit, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  currentIndex === index
                    ? 'bg-white/20 text-white border border-white/30'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                {outfit.name.length > 20 ? outfit.name.slice(0, 20) + '...' : outfit.name}
              </button>
            ))}
          </div>

          {/* Season-specific footer */}
          <div className="mt-10 text-center">
            <p className="text-xs text-gray-500">
              {meta.icon} Curated exclusively for {meta.name} by MonChéri Atelier
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeasonalOutfitViewer;
