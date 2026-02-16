import React from 'react';
import { SavedLook, StyleDNA } from '../types';

interface SavedLooksModalProps {
  looks: SavedLook[];
  onClose: () => void;
  onRemove: (outfitName: string) => void;
  onImageClick: (imageUrl: string) => void;
  styleDNA?: StyleDNA | null;
}

const StyleDNABar: React.FC<{ label: string, value: number, color: string }> = ({ label, value, color }) => (
  <div className="flex items-center gap-2 text-xs mb-1">
    <span className="w-24 text-gray-500 dark:text-gray-400 font-semibold">{label}</span>
    <div className="flex-grow h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-1000`} 
        style={{ width: `${value}%` }} 
      />
    </div>
    <span className="text-gray-400 w-8 text-right">{value}</span>
  </div>
);

const SavedLooksModal: React.FC<SavedLooksModalProps> = ({ looks, onClose, onRemove, onImageClick, styleDNA }) => {
  return (
    <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
        onClick={onClose}
        style={{ animationDuration: '0.2s' }}
    >
        <div 
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] max-h-[800px] flex flex-col"
            onClick={(e) => e.stopPropagation()}
        >
            <header className="p-6 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h2 className="text-2xl font-bold font-serif text-gray-800 dark:text-gray-100">Saved Looks</h2>
                  {styleDNA && (
                    <p className="text-xs text-gold-500 font-semibold uppercase tracking-widest mt-1">
                      Style DNA Initiated
                    </p>
                  )}
                </div>
                <button
                    onClick={onClose}
                    className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    aria-label="Close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </header>
            
            <div className="flex-grow overflow-y-auto">
              {/* STYLE DNA HEADER */}
              {styleDNA && (
                <div className="p-6 bg-gray-50 dark:bg-gray-900/30 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold font-serif text-gray-800 dark:text-gray-200 mb-2">
                        Your Style Profile
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-4">
                        "{styleDNA.profile_summary}"
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {styleDNA.brand_affinities.map(brand => (
                          <span key={brand} className="px-2 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded text-xs font-semibold text-gray-700 dark:text-gray-300">
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 max-w-sm">
                      <StyleDNABar label="Avant-Garde" value={styleDNA.trait_scores.avant_garde} color="bg-purple-500" />
                      <StyleDNABar label="Minimalism" value={styleDNA.trait_scores.minimalism} color="bg-blue-500" />
                      <StyleDNABar label="Romance" value={styleDNA.trait_scores.romance} color="bg-pink-500" />
                      <StyleDNABar label="Dark Value" value={styleDNA.trait_scores.dark_fashion} color="bg-gray-800 dark:bg-gray-400" />
                    </div>
                  </div>
                </div>
              )}

              <div className="p-6">
                {looks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                        <h3 className="text-xl font-semibold">No Saved Looks Yet</h3>
                        <p className="max-w-xs mt-1">Click the star icon on any outfit card to save it for later.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {looks.map(({ outfit, visualizedImageUrl }) => (
                            <div key={outfit.name} className="bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-md overflow-hidden group animate-fade-in">
                                <div 
                                    className="relative aspect-square w-full bg-gray-200 dark:bg-gray-700 cursor-pointer"
                                    onClick={() => visualizedImageUrl && onImageClick(visualizedImageUrl)}
                                >
                                    {visualizedImageUrl ? (
                                        <img src={visualizedImageUrl} alt={`Visualization of ${outfit.name}`} className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-gray-400">
                                            <span className="text-3xl">📸</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-gray-800 dark:text-gray-100 truncate" title={outfit.name}>"{outfit.name}"</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{outfit.style}</p>
                                    <button
                                        onClick={() => onRemove(outfit.name)}
                                        className="mt-3 w-full text-center py-2 px-3 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-bold rounded-full hover:bg-red-500/10 transition-colors"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
              </div>
            </div>
        </div>
    </div>
  );
};

export default SavedLooksModal;