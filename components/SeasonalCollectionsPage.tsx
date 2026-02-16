import React from 'react';
import { SeasonId } from '../types';

interface SeasonalCollectionsPageProps {
  onSelectSeason: (season: SeasonId) => void;
  onSelectCinemaEra?: (era: string) => void;
  onBack: () => void;
  isLoading: boolean;
  isPremium: boolean;
  onPremiumRequired: () => void;
}

interface CollectionItem {
  id: SeasonId;
  name: string;
  subtitle: string;
  icon: string;
  gradient: string;
  border: string;
  hoverBorder: string;
  iconColor: string;
  textColor: string;
  premium?: boolean;
  premiumLabel?: string;
}

const SeasonalCollectionsPage: React.FC<SeasonalCollectionsPageProps> = ({
  onSelectSeason,
  onSelectCinemaEra,
  onBack,
  isLoading,
  isPremium,
  onPremiumRequired,
}) => {
  const seasons: CollectionItem[] = [
    { id: 'valentine', name: "Valentine's Romance", subtitle: 'Love in every stitch', icon: '♥', gradient: 'from-rose-950/60 to-pink-950/40', border: 'border-rose-500/30', hoverBorder: 'hover:border-rose-400/60', iconColor: 'text-rose-400', textColor: 'text-rose-100' },
    { id: 'spring', name: 'Spring Bloom', subtitle: 'Fresh awakening', icon: '✿', gradient: 'from-emerald-950/60 to-teal-950/40', border: 'border-emerald-500/30', hoverBorder: 'hover:border-emerald-400/60', iconColor: 'text-emerald-400', textColor: 'text-emerald-100' },
    { id: 'summer', name: 'Summer Radiance', subtitle: 'Golden hour glow', icon: '☼', gradient: 'from-amber-950/60 to-orange-950/40', border: 'border-amber-500/30', hoverBorder: 'hover:border-amber-400/60', iconColor: 'text-amber-400', textColor: 'text-amber-100' },
    { id: 'halloween', name: 'Halloween Couture', subtitle: 'Elegantly dark', icon: '◐', gradient: 'from-orange-950/60 to-purple-950/40', border: 'border-orange-500/30', hoverBorder: 'hover:border-orange-400/60', iconColor: 'text-orange-400', textColor: 'text-orange-100' },
    { id: 'winter', name: 'Winter Éclat', subtitle: 'Frost-kissed luxury', icon: '❆', gradient: 'from-sky-950/60 to-blue-950/40', border: 'border-sky-500/30', hoverBorder: 'hover:border-sky-400/60', iconColor: 'text-sky-400', textColor: 'text-sky-100' },
    { id: 'nye', name: 'NYE Glamour', subtitle: 'Champagne dreams', icon: '✦', gradient: 'from-gold-500/20 to-amber-900/40', border: 'border-gold-500/40', hoverBorder: 'hover:border-gold-500/70', iconColor: 'text-gold-500', textColor: 'text-gold-500' },
  ];

  const events: CollectionItem[] = [
    { id: 'birthday', name: 'Birthday Icon', subtitle: 'Main character energy', icon: '🎂', gradient: 'from-fuchsia-950/60 to-pink-950/40', border: 'border-fuchsia-500/30', hoverBorder: 'hover:border-fuchsia-400/60', iconColor: 'text-fuchsia-400', textColor: 'text-fuchsia-100' },
    { id: 'prom', name: 'Prom Royalty', subtitle: 'Your red carpet moment', icon: '👑', gradient: 'from-violet-950/60 to-indigo-950/40', border: 'border-violet-500/30', hoverBorder: 'hover:border-violet-400/60', iconColor: 'text-violet-400', textColor: 'text-violet-100' },
    { id: 'graduation', name: 'Magna Cum Drip', subtitle: 'Dressed to succeed', icon: '🎓', gradient: 'from-blue-950/60 to-slate-950/40', border: 'border-blue-500/30', hoverBorder: 'hover:border-blue-400/60', iconColor: 'text-blue-400', textColor: 'text-blue-100' },
    { id: 'festival', name: 'Festival Fever', subtitle: 'Coachella meets couture', icon: '🎪', gradient: 'from-yellow-950/60 to-red-950/40', border: 'border-yellow-500/30', hoverBorder: 'hover:border-yellow-400/60', iconColor: 'text-yellow-400', textColor: 'text-yellow-100' },
    { id: 'cincodemayo', name: 'Cinco Fiesta', subtitle: 'Viva la moda', icon: '🪅', gradient: 'from-green-950/60 to-red-950/40', border: 'border-green-500/30', hoverBorder: 'hover:border-green-400/60', iconColor: 'text-green-400', textColor: 'text-green-100' },
    { id: 'july4th', name: 'Stars & Stripes', subtitle: 'Patriotic luxe', icon: '🎆', gradient: 'from-blue-950/60 to-red-950/40', border: 'border-red-500/30', hoverBorder: 'hover:border-red-400/60', iconColor: 'text-red-400', textColor: 'text-red-100' },
    { id: 'babyshower', name: 'Bloom & Bump', subtitle: 'Elegant celebration', icon: '🍼', gradient: 'from-sky-950/50 to-pink-950/40', border: 'border-sky-400/30', hoverBorder: 'hover:border-sky-300/60', iconColor: 'text-sky-300', textColor: 'text-sky-100' },
  ];

  const premiumEvents: { id: SeasonId; name: string; subtitle: string; icon: string; description: string; designers: string[]; looks: string }[] = [
    {
      id: 'wedding',
      name: 'Wedding Couture',
      subtitle: 'The Ceremony • The Reception • The After-Party',
      icon: '💍',
      description: 'Three breathtaking looks for the most important day. From Vera Blanche bridal to Maison Laurent after-dark.',
      designers: ['Vera Blanche', 'Élie Soiré', 'Oscar de la Fleur', 'Rosso V', 'Marchessa'],
      looks: '3 looks',
    },
    {
      id: 'bachelor',
      name: 'Bachelor Bash',
      subtitle: 'The Pre-Game • The Night Out • The Day After',
      icon: '🥂',
      description: 'Three high-fashion party looks for the last hurrah. Casa Medusa night-out energy meets brunch recovery chic.',
      designers: ['Arden Steele', 'Casa Medusa', 'Balmaire', 'Maison Laurent'],
      looks: '3 looks',
    },
  ];

  const renderGrid = (items: CollectionItem[], startDelay: number = 0) => (
    <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl w-full">
      {items.map((item, index) => (
        <button
          key={item.id}
          onClick={() => {
            if (item.premium && !isPremium) { onPremiumRequired(); return; }
            onSelectSeason(item.id);
          }}
          disabled={isLoading}
          className={`
            group relative overflow-hidden
            p-5 rounded-2xl
            bg-gradient-to-br ${item.gradient}
            backdrop-blur-md
            border ${item.border} ${item.hoverBorder}
            transition-all duration-500 ease-out
            hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/30
            disabled:opacity-50 disabled:cursor-not-allowed
            animate-fade-in
          `}
          style={{ animationDelay: `${startDelay + index * 80}ms` }}
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className={`text-3xl mb-2 ${item.iconColor} group-hover:scale-110 transition-transform duration-300`}>
              {item.icon}
            </span>
            <h3 className={`font-serif text-base font-bold ${item.textColor} mb-0.5 leading-tight`}>
              {item.name}
            </h3>
            <p className="text-gray-400 text-xs">
              {item.subtitle}
            </p>
          </div>
          <div className={`absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl ${item.gradient} opacity-50 rounded-bl-3xl`} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 overflow-y-auto">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl animate-gentle-drift" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-gentle-drift" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-10">
        <p className="text-gold-500 text-sm font-semibold tracking-[0.3em] uppercase mb-2">
          Curated by MonChéri
        </p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-3">
          Collections & Events
        </h1>
        <p className="text-gray-400 text-base max-w-md mx-auto">
          Every occasion deserves its own fashion moment. Choose yours.
        </p>
      </div>

      {/* Section: Seasonal */}
      <div className="relative z-10 w-full max-w-4xl mb-10">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.25em] mb-4 pl-1">Seasonal</h2>
        {renderGrid(seasons, 0)}
      </div>

      {/* Section: Special Events */}
      <div className="relative z-10 w-full max-w-4xl mb-10">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.25em] mb-4 pl-1">Special Events</h2>
        {renderGrid(events, 500)}
      </div>

      {/* Section: Premium Collections */}
      <div className="relative z-10 w-full max-w-4xl mb-8">
        <h2 className="text-xs font-bold text-gold-500/70 uppercase tracking-[0.25em] mb-4 pl-1 flex items-center gap-2">
          <span>✦</span> Premium Collections
        </h2>
        <div className="space-y-4">
          {premiumEvents.map((event, index) => (
            <button
              key={event.id}
              onClick={() => isPremium ? onSelectSeason(event.id) : onPremiumRequired()}
              disabled={isLoading}
              className="group relative overflow-hidden w-full p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-rose-950/40 via-pink-950/30 to-amber-950/40 backdrop-blur-md border border-rose-400/20 hover:border-rose-300/40 transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl hover:shadow-rose-500/10 disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in text-left"
              style={{ animationDelay: `${1000 + index * 150}ms` }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>

              {/* Premium badge */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/30">
                <span className="text-xs">✦</span>
                <span className="text-[10px] font-bold text-gold-500 uppercase tracking-wider">{event.looks}</span>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <span className="text-4xl sm:text-5xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">{event.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-rose-100 mb-1">{event.name}</h3>
                  <p className="text-rose-200/60 text-sm mb-2">{event.subtitle}</p>
                  <p className="text-gray-400 text-xs leading-relaxed">{event.description}</p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-300/50 group-hover:text-rose-300 group-hover:translate-x-1 transition-all flex-shrink-0 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              <div className="relative z-10 mt-4 pt-3 border-t border-white/5 flex flex-wrap justify-center sm:justify-start gap-2">
                {event.designers.map(d => (
                  <span key={d} className="text-[10px] text-rose-300/40 uppercase tracking-wider">{d}</span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Section: Fashion Through The Ages */}
      {onSelectCinemaEra && (
        <div className="relative z-10 w-full max-w-4xl mb-10">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.25em] mb-1 pl-1">Fashion Through The Ages</h2>
          <p className="text-[10px] text-gray-600 pl-1 mb-4">1800 — 2028 • Cinema Couture</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { key: 'regency', icon: '🏛️', name: 'Regency Era', subtitle: '1800s', gradient: 'from-amber-950/60 to-stone-950/40', border: 'border-amber-500/30', hoverBorder: 'hover:border-amber-400/60', iconColor: 'text-amber-300', textColor: 'text-amber-100' },
              { key: 'victorian', icon: '🖤', name: 'Victorian Gothic', subtitle: '1837-1901', gradient: 'from-gray-950/60 to-purple-950/40', border: 'border-purple-500/30', hoverBorder: 'hover:border-purple-400/60', iconColor: 'text-purple-400', textColor: 'text-purple-100' },
              { key: 'artdeco', icon: '💎', name: 'Art Deco', subtitle: '1920s', gradient: 'from-yellow-950/60 to-black', border: 'border-yellow-500/30', hoverBorder: 'hover:border-yellow-400/60', iconColor: 'text-yellow-400', textColor: 'text-yellow-100' },
              { key: 'hollywood', icon: '🎬', name: 'Old Hollywood', subtitle: '1930s-40s', gradient: 'from-gray-900/60 to-black', border: 'border-gray-400/30', hoverBorder: 'hover:border-gray-300/60', iconColor: 'text-gray-300', textColor: 'text-gray-100' },
              { key: 'newlook', icon: '👗', name: "The New Look", subtitle: '1947-57', gradient: 'from-rose-950/60 to-stone-950/40', border: 'border-rose-400/30', hoverBorder: 'hover:border-rose-300/60', iconColor: 'text-rose-300', textColor: 'text-rose-100' },
              { key: 'mod60s', icon: '🌀', name: 'Mod & Space Age', subtitle: '1960s', gradient: 'from-cyan-950/60 to-pink-950/40', border: 'border-cyan-500/30', hoverBorder: 'hover:border-cyan-400/60', iconColor: 'text-cyan-400', textColor: 'text-cyan-100' },
              { key: 'disco70s', icon: '🪩', name: 'Disco', subtitle: '1970s', gradient: 'from-purple-950/60 to-pink-950/40', border: 'border-purple-400/30', hoverBorder: 'hover:border-purple-300/60', iconColor: 'text-purple-300', textColor: 'text-purple-100' },
              { key: 'powersuit80s', icon: '💪', name: 'Power Dressing', subtitle: '1980s', gradient: 'from-fuchsia-950/60 to-blue-950/40', border: 'border-fuchsia-500/30', hoverBorder: 'hover:border-fuchsia-400/60', iconColor: 'text-fuchsia-400', textColor: 'text-fuchsia-100' },
              { key: 'grunge90s', icon: '🔗', name: 'Grunge', subtitle: '1990s', gradient: 'from-stone-950/60 to-black', border: 'border-stone-500/30', hoverBorder: 'hover:border-stone-400/60', iconColor: 'text-stone-400', textColor: 'text-stone-100' },
              { key: 'y2k', icon: '🦋', name: 'Y2K', subtitle: '2000s', gradient: 'from-pink-950/60 to-blue-950/40', border: 'border-pink-500/30', hoverBorder: 'hover:border-pink-400/60', iconColor: 'text-pink-400', textColor: 'text-pink-100' },
              { key: 'minimalist2010s', icon: '🤍', name: 'Quiet Luxury', subtitle: '2010s', gradient: 'from-stone-950/50 to-neutral-950/40', border: 'border-stone-400/30', hoverBorder: 'hover:border-stone-300/60', iconColor: 'text-stone-300', textColor: 'text-stone-100' },
              { key: 'futurism2020s', icon: '🔮', name: 'Neo-Futurism', subtitle: '2020-2028', gradient: 'from-indigo-950/60 to-violet-950/40', border: 'border-violet-500/30', hoverBorder: 'hover:border-violet-400/60', iconColor: 'text-violet-400', textColor: 'text-violet-100' },
            ].map((era, index) => (
              <button
                key={era.key}
                onClick={() => {
                  if (!isPremium) { onPremiumRequired(); return; }
                  onSelectCinemaEra(era.key);
                }}
                disabled={isLoading}
                className={`
                  group relative overflow-hidden
                  p-5 rounded-2xl
                  bg-gradient-to-br ${era.gradient}
                  backdrop-blur-md
                  border ${era.border} ${era.hoverBorder}
                  transition-all duration-500 ease-out
                  hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/30
                  disabled:opacity-50 disabled:cursor-not-allowed
                  animate-fade-in
                `}
                style={{ animationDelay: `${1200 + index * 80}ms` }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <span className={`text-3xl mb-2 ${era.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                    {era.icon}
                  </span>
                  <h3 className={`font-serif text-base font-bold ${era.textColor} mb-0.5 leading-tight`}>
                    {era.name}
                  </h3>
                  <p className="text-gray-400 text-xs">
                    {era.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading indicator */}
      {isLoading && (
        <div className="mt-4 flex items-center gap-3 text-gray-400">
          <div className="w-5 h-5 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
          <span className="text-sm">Curating your look...</span>
        </div>
      )}

      {/* Back button */}
      <button
        onClick={onBack}
        className="mt-8 px-6 py-3 rounded-full border border-white/10 text-gray-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300 flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Styling
      </button>

      <p className="mt-6 text-center text-xs text-gray-500 max-w-sm">
        Collections curated by MonChéri Atelier from Aurélie, Rosso V, Estructura, and over 50 designer houses.
      </p>
    </div>
  );
};

export default SeasonalCollectionsPage;
