import React from 'react';

interface BannerProps {
  title: string;
  subtitle: string;
  narratorLine: string;
  sourceLine: string;
  onClose: () => void;
}

const Banner: React.FC<BannerProps> = ({ title, subtitle, narratorLine, sourceLine, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      style={{ animationDuration: '0.3s' }}
      onClick={onClose}
    >
      <div className="bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 rounded-2xl shadow-2xl w-full max-w-md text-center p-8 border-2 border-amber-300" onClick={e => e.stopPropagation()}>
        <h2 className="text-4xl font-bold font-serif">{title}</h2>
        {subtitle && <p className="mt-2 text-lg text-amber-100">{subtitle}</p>}
        {narratorLine && <p className="mt-6 text-md italic text-amber-200">"{narratorLine}"</p>}
        {sourceLine && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-amber-300">{sourceLine}</p>}
        <button 
          onClick={onClose}
          className="mt-8 py-2 px-6 bg-gray-900/80 text-white font-bold rounded-full hover:bg-black transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Banner;
