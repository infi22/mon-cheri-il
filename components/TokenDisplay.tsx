import React, { useState, useEffect } from 'react';
import { TokenEvent } from '../services/tokenService';

interface TokenDisplayProps {
  balance: number;
  recentEvent: TokenEvent | null;
  onAnimationComplete?: () => void;
}

const TokenDisplay: React.FC<TokenDisplayProps> = ({ balance, recentEvent, onAnimationComplete }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [displayedBalance, setDisplayedBalance] = useState(balance);

  useEffect(() => {
    if (recentEvent) {
      setIsAnimating(true);
      
      // Animate the balance counting up
      const startBalance = displayedBalance;
      const endBalance = balance;
      const duration = 600;
      const startTime = Date.now();
      
      const animateCount = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(startBalance + (endBalance - startBalance) * easeOut);
        setDisplayedBalance(currentValue);
        
        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setTimeout(() => {
            setIsAnimating(false);
            onAnimationComplete?.();
          }, 500);
        }
      };
      
      requestAnimationFrame(animateCount);
    }
  }, [recentEvent, balance]);

  useEffect(() => {
    // Only update displayed balance directly when there's no animation
    if (!isAnimating) {
      setDisplayedBalance(balance);
    }
  }, [balance, isAnimating]);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Token Badge */}
      <div 
        className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-gold-500/20 border border-gold-500/30 cursor-default transition-all duration-300 ${
          isAnimating ? 'scale-110 shadow-lg shadow-gold-500/30' : 'hover:bg-gold-500/20'
        }`}
      >
        <span className={`text-sm sm:text-lg ${isAnimating ? 'animate-bounce' : ''}`}>🪙</span>
        <span className={`font-bold text-gold-500 tabular-nums text-sm sm:text-base ${isAnimating ? 'text-gold-400' : ''}`}>
          {displayedBalance}
        </span>
        
        {/* Floating +amount indicator */}
        {isAnimating && recentEvent && (
          <span className="absolute -top-2 -right-1 text-xs font-bold text-emerald-500 animate-float-up">
            +{recentEvent.amount}
          </span>
        )}
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute top-full right-0 mt-2 w-56 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 animate-fade-in">
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200 dark:border-gray-700">
            <span className="text-xl">🪙</span>
            <div>
              <p className="font-bold text-gray-800 dark:text-gray-100">MonChéri Tokens</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Earn tokens as you style!</p>
            </div>
          </div>
          <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Generate looks</span>
              <span className="text-gold-500 font-semibold">+10</span>
            </div>
            <div className="flex justify-between">
              <span>Save a look</span>
              <span className="text-gold-500 font-semibold">+5</span>
            </div>
            <div className="flex justify-between">
              <span>Visualize outfit</span>
              <span className="text-gold-500 font-semibold">+3</span>
            </div>
            <div className="flex justify-between">
              <span>Rate a look</span>
              <span className="text-gold-500 font-semibold">+2</span>
            </div>
            <div className="flex justify-between">
              <span>Share look</span>
              <span className="text-gold-500 font-semibold">+5</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenDisplay;
