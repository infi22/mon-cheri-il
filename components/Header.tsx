import React, { useState, useEffect } from 'react';
import GlossyLipsIcon from './GlossyLipsIcon';

interface HeaderProps {
  onShowSavedClick: () => void;
  onShowDashboardClick: () => void;
  onLogoClick: () => void;
  savedLooksCount?: number;
  tokenBalance?: number;
  isPremium?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onShowSavedClick, onShowDashboardClick, onLogoClick, savedLooksCount, tokenBalance, isPremium }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2 bg-black/80 backdrop-blur-md border-b border-white/5' : 'py-4 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo — lips icon + clean serif wordmark */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={onLogoClick}
        >
          <GlossyLipsIcon className="text-xl opacity-70" />
          <h1 className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white">
            מון שרי
          </h1>
        </div>

        {/* Right nav group */}
        <div className="flex items-center gap-4 sm:gap-6">

          {/* Token display — compact, header-native */}
          {tokenBalance !== undefined && tokenBalance > 0 && (
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-gold-500/70">
              <span className="text-[10px]">🪙</span>
              <span className="font-bold tabular-nums">{tokenBalance}</span>
            </div>
          )}

          {/* My Style — primary dashboard entry */}
          <button
            onClick={onShowDashboardClick}
            className={`flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-300 group ${isPremium ? 'animate-flash-pulse text-amber-400' : ''}`}
            aria-label="Open style dashboard"
          >
            {isPremium && (
              <span className="text-gold-500 text-[10px] group-hover:animate-pulse">♛</span>
            )}
            הסגנון שלי
          </button>

          {/* Saved Looks — secondary, kept for legacy coexistence */}
          <button
            onClick={onShowSavedClick}
            className="text-[10px] uppercase tracking-[0.2em] text-white/25 hover:text-white/50 transition-colors duration-300"
            aria-label="Show saved looks"
          >
            {savedLooksCount !== undefined && savedLooksCount > 0
              ? `שמורים (${savedLooksCount})`
              : 'שמורים'
            }
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
