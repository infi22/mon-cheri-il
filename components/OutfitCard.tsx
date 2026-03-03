import React, { useState, useEffect, useRef } from 'react';
import { Outfit, Critique } from '../types';
import { editImage } from '../services/geminiService';
import GlossyLipsIcon from './GlossyLipsIcon';

interface OutfitCardProps {
  outfit: Outfit;
  originalImageBase64: string | null;
  originalImageMimeType: string | null;
  gender: 'boy' | 'girl' | null;
  onSelect?: (outfit: Outfit) => void;
  isSelectable?: boolean;
  onGetVariations?: () => void;
  isPrimarySelection?: boolean;
  isVariationLoading?: boolean;
  variationError?: string | null;
  visualizedImage: string | null;
  onVisualizeComplete: (outfitName: string, imageUrl: string) => void;
  onImageClick: (imageUrl: string) => void;
  onSaveToggle: () => void;
  isSaved: boolean;
  isGlitching?: boolean;
  canVisualize?: boolean;
  onPremiumRequired?: () => void;
  // Critique Props
  critique?: Critique | null;
  onCritiqueClick?: () => void;
  isCritiqueLoading?: boolean;
  isPremium?: boolean;
}

const STYLE_META = {
  'Luxury Edition': { icon: '💎', title: 'Luxury Edition' },
  'Contemporary Classic': { icon: '🏛️', title: 'Contemporary Classic' },
  'Trend Accent': { icon: '🔥', title: 'Trend Accent' },
  'Future Forward': { icon: '🚀', title: 'Future Forward' },
  'Halloween Couture': { icon: '🎃', title: 'Halloween Couture' },
  'Winter Éclat': { icon: '❄️', title: 'Winter Éclat' },
  "Valentine's Romance": { icon: '💕', title: "Valentine's Romance" },
  'Spring Bloom': { icon: '🌸', title: 'Spring Bloom' },
  'Summer Radiance': { icon: '☀️', title: 'Summer Radiance' },
  'NYE Glamour': { icon: '🥂', title: 'NYE Glamour' },
  'Expression Couture': { icon: '🎭', title: 'Expression Couture' },
};

const trendsetterSynonyms = [
  'Runway Ready',
  'Avant-Garde',
  'Couture Vision',
  'Editorial Look',
  'Style Edit',
  'Future Classic'
];

const ItemIcon: React.FC<{category: string}> = ({ category }) => {
    const icons: {[key:string]: string} = {
        top: '👕',
        bottom: '👖',
        shoes: '👟',
        accessory: '🧢'
    }
    return <span className="mr-2">{icons[category] || '▫️'}</span>
}

const buildShoppingUrl = (item: { name: string; color: string; category: string }): string => {
    const query = `${item.name} ${item.color}`.trim();
    return `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(query)}`;
};

const loadingMessages = [
    "Consulting the archives...",
    "Sketching couture concepts...",
    "Draping the digital mannequin...",
    "Tailoring your virtual look...",
    "Dialing the fashion houses...",
    "Polishing the pixels...",
    "Finalizing the fitting...",
    "Unleashing our inner editor...",
    "Beaming down a new look...",
    "Weaving some code couture...",
    "Rendering the runway...",
    "Warming up the AI's sketchbook...",
];

const OutfitCard: React.FC<OutfitCardProps> = ({ 
  outfit, 
  originalImageBase64,
  originalImageMimeType,
  gender, 
  onSelect, 
  isSelectable, 
  onGetVariations, 
  isPrimarySelection, 
  visualizedImage, 
  onVisualizeComplete, 
  onImageClick, 
  onSaveToggle, 
  isSaved, 
  isVariationLoading, 
  variationError, 
  isGlitching, 
  canVisualize: canVizProp = true, 
  onPremiumRequired,
  // New Props
  critique,
  onCritiqueClick,
  isCritiqueLoading,
  isPremium
}) => {
  const meta = STYLE_META[outfit.style] || STYLE_META['Contemporary Classic'];
  const [isVisualizing, setIsVisualizing] = useState<boolean>(false);
  const [visualizeError, setVisualizeError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState<string>(loadingMessages[0]);
  const loadingIntervalRef = useRef<number | null>(null);
  const [trendsetterTerm, setTrendsetterTerm] = useState<string>('');
  const [isSelectedAnimating, setIsSelectedAnimating] = useState(false);

  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
  const storageKey = `moncheri-rating:${outfit.name.replace(/\s+/g, '-')}`;

  useEffect(() => {
    setTrendsetterTerm(trendsetterSynonyms[Math.floor(Math.random() * trendsetterSynonyms.length)]);
    
    const savedRating = localStorage.getItem(storageKey);
    if (savedRating) {
        const parsed = parseInt(savedRating, 10);
        if (!isNaN(parsed)) setRating(parsed);
    }
  }, [outfit, storageKey]);

  useEffect(() => {
    if (isVisualizing) {
        // Set an initial random message
        setLoadingMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);

        loadingIntervalRef.current = window.setInterval(() => {
            setLoadingMessage(prevMessage => {
                let newMessage;
                do {
                    newMessage = loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
                } while (loadingMessages.length > 1 && newMessage === prevMessage);
                return newMessage;
            });
        }, 2500); // Change every 2.5 seconds
    } else {
        if (loadingIntervalRef.current) {
            clearInterval(loadingIntervalRef.current);
            loadingIntervalRef.current = null;
        }
    }

    return () => {
        if (loadingIntervalRef.current) {
            clearInterval(loadingIntervalRef.current);
        }
    };
  }, [isVisualizing]);

  const handleSetRating = (newRating: number) => {
    setRating(newRating);
    localStorage.setItem(storageKey, newRating.toString());
  };

  const handleVisualizeClick = async (e: React.MouseEvent) => {
    e.stopPropagation();

    // Gate visualization behind premium if free limit reached
    if (!canVizProp && !visualizedImage) {
      onPremiumRequired?.();
      return;
    }

    if (!originalImageBase64 || !originalImageMimeType) {
      setVisualizeError("Original image not found.");
      return;
    }

    setIsVisualizing(true);
    setVisualizeError(null);
  
    const isRevisualizing = !!visualizedImage;
    const itemsDescription = outfit.items.map(i => `${i.name} (${i.color})`).join(', ');
  
    const styleHint = outfit.style === 'Halloween Couture' ? 'Make it bold and dramatic — high-fashion Halloween costume.'
        : outfit.style === 'Winter Éclat' ? 'Elegant winter layering with luxurious outerwear and accessories.'
        : outfit.style === 'Future Forward' ? 'Futuristic and avant-garde — metallic fabrics, clean lines, tech-wear.'
        : outfit.style === "Valentine's Romance" ? 'Romantic reds, pinks, lace, and satin — dreamy date-night elegance.'
        : outfit.style === 'Spring Bloom' ? 'Fresh pastels, floral prints, and lightweight spring fabrics.'
        : outfit.style === 'Summer Radiance' ? 'Resort-luxe with bright colors, lightweight fabrics, Mediterranean vibes.'
        : outfit.style === 'NYE Glamour' ? 'Dazzling sequins, metallics, and show-stopping party glamour.'
        : `Stylish "${outfit.style}" fashion look.`;

    const prompt = `Edit this photo: REPLACE all the clothing on the ${gender || 'person'} with the following outfit. Their clothes must be completely changed.

NEW OUTFIT:
- Items: ${itemsDescription}
- Style direction: ${styleHint}
${isRevisualizing ? '\nThis is a fresh re-edit. Create a new interpretation of the outfit — vary the exact shades, textures, and details while keeping the same items.' : ''}

RULES: Change their clothes to this new outfit. Keep the same person (face, hair, body, pose) and same background. Make it look like a real photograph.`;
  
    try {
      const newImageBase64 = await editImage(originalImageBase64, originalImageMimeType, prompt);
      onVisualizeComplete(outfit.name, `data:${originalImageMimeType};base64,${newImageBase64}`);
    } catch (err: any) {
      setVisualizeError(err.message || 'Failed to generate image.');
    } finally {
      setIsVisualizing(false);
    }
  };

  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const cleanReason = outfit.reason.replace(/\s*\[MonChéri Badge:.*?\]\s*/g, '').trim();
    const shareText = `Check out this "${outfit.name}" look from MonChéri Elite!\n\n${outfit.items.map(item => `- ${item.name} (${item.color})`).join('\n')}\n\n${cleanReason}`;

    if (navigator.share) {
      try {
        const shareData: ShareData = {
          title: `MonChéri Elite Outfit: ${outfit.name}`,
          text: shareText,
        };

        if (visualizedImage) {
          const response = await fetch(visualizedImage);
          const blob = await response.blob();
          const file = new File([blob], 'moncheri-look.png', { type: blob.type });

          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            shareData.files = [file];
          }
        }
        
        await navigator.share(shareData);
      } catch (error) {
        console.log('Sharing failed or was cancelled', error);
      }
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2500);
      });
    }
  };
  
  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
  
    // Clicks on buttons or links should be handled by their own onClick handlers, which should stop propagation.
    // This check is a safeguard.
    if (target.closest('button, a')) {
      return;
    }
  
    // Check if the click was on the image container. If so, trigger the image action.
    if (target.closest('[data-action="view-image"]')) {
      const imageUrl = visualizedImage || (originalImageBase64 && originalImageMimeType ? `data:${originalImageMimeType};base64,${originalImageBase64}` : null);
      if (imageUrl && !isVisualizing) {
        onImageClick(imageUrl);
      }
      return; // Stop processing this click
    }
  
    // If we've reached here, it's a click on the card's "body".
    if (isSelectable && onSelect) {
      setIsSelectedAnimating(true);
      // Timeout ensures the animation is visible before the parent component re-renders
      setTimeout(() => {
        onSelect(outfit);
      }, 150);
    }
  };


  return (
    <div 
      onClick={handleCardClick}
      className={`group relative flash-glass !bg-black/20 rounded-xl overflow-hidden transition-all duration-700 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] flex flex-col ${isSelectable ? 'cursor-pointer' : ''} ${isSelectedAnimating ? 'scale-[1.01]' : ''} ${isGlitching ? 'animate-glitch' : ''}`}
    >
      {/* Editorial Image Container */}
      <div 
        data-action="view-image"
        className="relative aspect-square w-full bg-gray-900 flex items-center justify-center overflow-hidden cursor-pointer"
      >
        {visualizedImage ? (
          <>
            <img src={visualizedImage} alt={`Visualization of ${outfit.name}`} className={`absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 ${!canVizProp ? 'blur-[8px] scale-105' : ''}`} />
            {!canVizProp && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
                <span className="text-4xl mb-3 drop-shadow-lg">🔒</span>
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/90 font-bold mb-3">Elite Preview</p>
                <button
                  onClick={(e) => { e.stopPropagation(); onPremiumRequired?.(); }}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-gold-500 to-amber-600 text-black text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-amber-500/30"
                >
                  Unlock
                </button>
              </div>
            )}
          </>
        ) : originalImageBase64 ? (
          <img src={`data:${originalImageMimeType};base64,${originalImageBase64}`} alt="Your uploaded photo" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0" />
        ) : (
          <div className="text-center p-4 text-gray-500 font-light">
              <span className="text-4xl opacity-50">📸</span>
              <p className="text-xs mt-2 tracking-widest uppercase">No Preview</p>
          </div>
        )}
        
        {/* Hover Overlay - Minimalist */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center pointer-events-none">
             {/* Optional: Add a very subtle center icon or text here if needed, but keeping it clean is more "editorial" */}
        </div>

        {/* Loading State - Editorial */}
        {isVisualizing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/60 backdrop-blur-md z-10">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 border-[1px] border-white/10 rounded-full"></div>
              <div className="absolute inset-0 border-t-[1px] border-white/80 rounded-full animate-spin"></div>
            </div>
            <p className="text-xs font-serif italic text-white/80 animate-pulse tracking-wide">{loadingMessage}</p>
          </div>
        )}
        
        {/* Error State */}
        {visualizeError && !isVisualizing && (
           <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-black/80 backdrop-blur-sm z-10">
            <p className="font-serif italic text-red-300">Visualization Failed</p>
            <p className="mt-1 text-[10px] text-red-400/80 uppercase tracking-widest">{visualizeError}</p>
          </div>
        )}
        
        {/* Visualize Button - Floating Action */}
        <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <button 
                onClick={handleVisualizeClick}
                disabled={isVisualizing}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:scale-105"
            >
                {isVisualizing ? 'Wait' : (!canVizProp && !visualizedImage) ? 'Unlock' : visualizedImage ? 'Redo' : 'Visualize'}
            </button>
        </div>
      </div>

      {/* Editorial Content */}
      <div className="p-6 flex flex-col flex-grow relative">
        {/* Metadata Line */}
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-white/60">
                <span className="text-sm">{meta.icon}</span>
                <h3 className="text-xs font-bold uppercase tracking-widest-editorial opacity-80">{meta.title}</h3>
            </div>
             <button
                onClick={(e) => { e.stopPropagation(); onSaveToggle(); }}
                className={`text-lg transition-all duration-300 hover:scale-110 ${isSaved ? 'text-gold-500' : 'text-white/20 hover:text-white/60'}`}
            >
                {isSaved ? '★' : '☆'}
            </button>
        </div>

        {/* Title */}
        <h4 className="text-3xl font-serif text-white mb-2 leading-tight tracking-tight">{outfit.name}</h4>
        
        {/* Description */}
        <p className="text-sm font-light text-white/70 leading-relaxed mb-6 font-serif opacity-80">
          {outfit.reason.replace(/\s*\[MonChéri Badge:.*?\]\s*/g, '').trim()}
        </p>

        {/* Badge - Minimalist Tag */}
        {(() => {
          const badge = outfit.badge || outfit.reason.match(/\[MonChéri Badge:\s*(.+?)\]/)?.[1];
          return badge ? (
            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full w-fit">
              <span className="text-[10px] uppercase tracking-widest text-gold-400/90">{badge}</span>
            </div>
          ) : null;
        })()}
        
        {/* Shopping Links - Always Visible */}
        <div className="flex flex-wrap gap-2 mb-4">
            {outfit.items.map((item, index) => (
                <a
                    key={index}
                    href={item.link || buildShoppingUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-white/10 hover:border-gold-400/40 text-white/70 hover:text-gold-400 text-xs transition-colors"
                >
                    <span>{item.name}</span>
                    <span className="text-gold-400/60 text-[10px]">→</span>
                </a>
            ))}
        </div>

        {/* Collapsible Details */}
        <button
          onClick={(e) => { e.stopPropagation(); setIsDetailsExpanded(!isDetailsExpanded); }}
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors mb-4 w-fit"
        >
          <span>Outfit Details</span>
          <span className={`transition-transform duration-300 ${isDetailsExpanded ? 'rotate-180' : ''}`}>↓</span>
        </button>
        
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isDetailsExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <ul className="space-y-3 mb-6">
                {outfit.items.map((item, index) => (
                    <li key={index} className="flex flex-col text-sm">
                         <div className="flex justify-between items-baseline">
                             <span className="text-white/90 font-medium">{item.name}</span>
                             <div className="flex items-baseline gap-2">
                                 {item.price_estimate && <span className="text-white/40 text-xs">${item.price_estimate}</span>}
                                 <a
                                     href={item.link || buildShoppingUrl(item)}
                                     target="_blank"
                                     rel="noopener noreferrer"
                                     onClick={(e) => e.stopPropagation()}
                                     className="text-gold-400/70 hover:text-gold-400 text-[10px] uppercase tracking-widest font-bold transition-colors"
                                 >
                                     Shop →
                                 </a>
                             </div>
                         </div>
                         <div className="text-white/50 text-xs mt-0.5 font-light">
                             {item.designer && <span className="text-gold-400/80">{item.designer}</span>}
                             {item.designer && (item.color || item.size_hint) && ' — '}
                             <span>
                                {item.color}
                                {item.color && item.size_hint && ' · '}
                                {item.size_hint}
                             </span>
                          </div>
                    </li>
                ))}
            </ul>
        </div>

        {/* Footer Actions - Minimalist Control Strip */}
        <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center opacity-60 hover:opacity-100 transition-opacity duration-300">
             {/* Left: Rating */}
             <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        className={`text-lg leading-none transition-colors ${
                            (hoverRating || rating) >= star ? 'text-gold-500' : 'text-white/10 hover:text-white/30'
                        }`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={(e) => { e.stopPropagation(); handleSetRating(star); }}
                    >
                        ★
                    </button>
                ))}
            </div>

            {/* Right: Share Actions */}
            <div className="flex gap-3">
                 <button onClick={handleShareClick} className="text-white/40 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></svg>
                 </button>
            </div>
        </div>

        {/* Critique Trigger (Link style) */}
        <div className="mt-4 text-center">
             <button
                onClick={(e) => { e.stopPropagation(); onCritiqueClick?.(); }}
                disabled={isCritiqueLoading}
                className="text-[10px] uppercase tracking-widest text-white/30 hover:text-gold-400 transition-colors"
             >
                {isCritiqueLoading ? 'Consulting...' : 'View Curatorial Critique'}
             </button>
        </div>
        
         {/* Critique Popover - Inline for simplicity in this editorial layout */}
          {critique && (
            <div className="mt-2 text-xs font-serif text-white/60 bg-white/5 p-3 rounded border border-white/5 animate-fade-in">
               <span className="block text-gold-500/80 uppercase text-[9px] tracking-widest mb-1">Critique</span>
               {isPremium ? critique.text : (
                   <>
                     {(critique.text || '').slice(0, critique.blur_index ?? 0)}
                     <span className="blur-sm select-none opacity-50">{(critique.text || '').slice(critique.blur_index ?? 0)}</span>
                   </>
               )}
            </div>
          )}

      </div>
    </div>
  );
};

export default OutfitCard;
