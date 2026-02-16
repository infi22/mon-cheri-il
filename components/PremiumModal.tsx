import React, { useState } from 'react';

// Dev mode check - allows instant unlock without payment in development
// Controlled by Vite env — 'true' on port 3000 (dev), 'false' on port 3001 (user mode)
const IS_DEV_MODE = import.meta.env.VITE_DEV_MODE === 'true';

// Stripe configuration - replace with your actual Stripe link
const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/YOUR_PAYMENT_LINK';

interface PremiumModalProps {
  runsUsed: number;
  onClose: () => void;
  onUnlock: () => void;
}

const PremiumModal: React.FC<PremiumModalProps> = ({ runsUsed, onClose, onUnlock }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStripeCheckout = () => {
    setIsProcessing(true);
    // Redirect to Stripe Checkout
    window.location.href = STRIPE_PAYMENT_LINK;
  };

  const handleDevUnlock = () => {
    // Dev mode: instant unlock without payment
    onUnlock();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in backdrop-blur-md bg-black/60">
      <div className="relative w-full max-w-lg overflow-hidden flash-glass rounded-3xl animate-scale-in border border-white/10 shadow-[0_0_50px_rgba(79,172,254,0.1)]">
        
        {/* Animated Background Glow */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>

        <div className="relative p-8 text-center z-10">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Dev Mode Badge */}
          {IS_DEV_MODE && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-emerald-500/20 border border-emerald-500/50 rounded-full text-[10px] tracking-wider font-bold text-emerald-400 uppercase shadow-[0_0_10px_rgba(16,185,129,0.2)]">
              DEV MODE
            </div>
          )}

          {/* Icon */}
          <div className="mx-auto w-20 h-20 mb-6 rounded-full flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 blur-xl opacity-60 group-hover:opacity-80 transition-opacity"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-[--void-bg] to-gray-900 rounded-full flex items-center justify-center border border-white/10">
                <span className="text-4xl animate-bounce-subtle filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">✨</span>
            </div>
          </div>

          {/* Brand */}
          <p className="text-xs uppercase tracking-[0.4em] text-blue-300 mb-2 font-bold opacity-80">MonChéri Elite</p>

          {/* Title */}
          <h2 className="text-3xl font-display font-bold text-white mb-3 tracking-tight">
            Unlimited Style
          </h2>

          {/* Subtitle */}
          <p className="text-white/70 mb-8 leading-relaxed text-sm">
            {runsUsed >= 3 ? (
              <>You've used all <strong className="text-blue-300">{runsUsed}</strong> free style sessions.</>
            ) : (
              <>You've used <strong className="text-blue-300">{runsUsed}</strong> of <strong className="text-blue-300">3</strong> free style sessions.</>
            )}
            {' '}Upgrade for unlimited generations, seasonal drops, and AI visualizations.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-3 mb-8 text-left">
            {[
              { icon: '♾️', text: 'Infinite Generations' },
              { icon: '✨', text: 'AI Visualization' },
              { icon: '🎃', text: 'Seasonal Collections' },
              { icon: '💎', text: 'Wedding Couture' },
              { icon: '🎨', text: 'Style Variations' },
              { icon: '🚀', text: 'Priority Access' }
            ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <span className="text-lg filter drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]">{feature.icon}</span>
                    <span className="text-xs font-semibold text-white/80">{feature.text}</span>
                </div>
            ))}
          </div>

          {/* CTA Button - Stripe Checkout */}
          <button
            onClick={handleStripeCheckout}
            disabled={isProcessing}
            className="w-full py-4 px-6 btn-flash rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-[0_0_30px_rgba(79,172,254,0.4)] transition-all duration-300 hover:-translate-y-1"
          >
            {isProcessing ? 'Redirecting...' : 'Unlock Premium — $4.99/mo'}
          </button>

          {/* Dev Mode Unlock Button */}
          {IS_DEV_MODE && (
            <button
              onClick={handleDevUnlock}
              className="w-full mt-3 py-3 px-6 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 font-bold rounded-xl transition-all duration-300 text-sm hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              🔓 Dev Mode: Instant Unlock
            </button>
          )}

          {/* Secondary actions */}
          <div className="mt-6 flex justify-center gap-6 text-xs text-white/40 font-medium">
            <button className="hover:text-white transition-colors">
              Restore Purchase
            </button>
            <span className="opacity-20">|</span>
            <button onClick={onClose} className="hover:text-white transition-colors">
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;
