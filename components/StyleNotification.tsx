import React, { useEffect, useState } from 'react';

export interface StyleAchievement {
  id: string;
  title: string;
  message: string;
  icon: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

interface StyleNotificationProps {
  achievement: StyleAchievement | null;
  onDismiss: () => void;
}

const tierStyles = {
  bronze: {
    gradient: 'from-amber-700/90 to-amber-900/90',
    border: 'border-amber-500/50',
    glow: 'shadow-amber-500/30',
    badge: '🥉',
  },
  silver: {
    gradient: 'from-slate-400/90 to-slate-600/90',
    border: 'border-slate-300/50',
    glow: 'shadow-slate-400/30',
    badge: '🥈',
  },
  gold: {
    gradient: 'from-yellow-500/90 to-amber-600/90',
    border: 'border-yellow-400/50',
    glow: 'shadow-yellow-500/40',
    badge: '🥇',
  },
  platinum: {
    gradient: 'from-violet-500/90 to-purple-700/90',
    border: 'border-violet-400/50',
    glow: 'shadow-violet-500/40',
    badge: '💎',
  },
};

const StyleNotification: React.FC<StyleNotificationProps> = ({ achievement, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      setIsExiting(false);
      
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          setIsVisible(false);
          onDismiss();
        }, 500);
      }, 4000);
      
      return () => clearTimeout(timer);
    }
  }, [achievement, onDismiss]);

  if (!achievement || !isVisible) return null;

  const style = tierStyles[achievement.tier];

  return (
    <div
      className={`fixed top-4 right-4 z-50 max-w-sm transition-all duration-500 ease-out ${
        isExiting 
          ? 'opacity-0 translate-x-full' 
          : 'opacity-100 translate-x-0'
      }`}
    >
      <div 
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${style.gradient} backdrop-blur-xl border ${style.border} shadow-2xl ${style.glow}`}
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
        
        <div className="relative p-4">
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div className="flex-shrink-0 text-3xl animate-bounce-subtle">
              {achievement.icon}
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{style.badge}</span>
                <h4 className="font-bold text-white text-sm uppercase tracking-wide truncate">
                  {achievement.title}
                </h4>
              </div>
              <p className="text-white/90 text-sm leading-relaxed">
                {achievement.message}
              </p>
            </div>
          </div>
          
          {/* MonChéri branding */}
          <div className="mt-3 pt-2 border-t border-white/20 flex items-center justify-between">
            <span className="text-white/60 text-xs italic">MonChéri Achievement</span>
            <span className="text-white/80 text-xs">✨ Style unlocked</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleNotification;
