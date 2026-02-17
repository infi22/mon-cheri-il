import React, { useState, useEffect, useRef } from 'react';

interface LandingScreenProps {
  onStart: () => void;
  onDemo: () => void;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onStart, onDemo, onUpload }) => {
  // ... (rest of logic unchanged) ...
  const [isVisible, setIsVisible] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStartClick = () => {
    onStart(); 
    fileInputRef.current?.click();
  };

  const CheckIcon = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="10" 
      height="10" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="text-amber-400"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-transparent text-white overflow-hidden relative font-sans">
      <input
        type="file"
        ref={fileInputRef}
        onChange={onUpload}
        accept="image/*"
        className="hidden"
      />

      {/* 1) Background - Kept minimal to show flash-bg orbs from App.tsx */}
      
      {/* Main Content Container */}
      <div className={`relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* 2) Header */}
        <div className="text-center mb-8">
          {/* Lips icon */}
          <div className="text-4xl mb-3 filter drop-shadow-lg">👄</div>
          
          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-6xl tracking-tight bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent mb-2">
            MonChéri
          </h1>
          
          {/* Sub Label */}
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-indigo-100/60 font-medium">
            Elite AI Fashion
          </p>
        </div>

        {/* 3) Headline */}
        <h2 className="text-3xl md:text-5xl font-medium text-center leading-tight mb-4 max-w-3xl filter drop-shadow-lg">
          Turn Your Photo<br />
          <span className="text-white/90">Into a Runway Look.</span>
        </h2>

        {/* 4) Subheadline */}
        <p className="text-lg text-white/70 mb-10 text-center font-light max-w-xl drop-shadow-md">
          Upload a photo. Instantly experience your transformation.
        </p>

        {/* TRANSFORMATION BLOCK (LOCKED DESIGN) */}
        <div className="relative w-full max-w-4xl aspect-[4/3] md:aspect-[2/1] border border-amber-500/30 rounded-lg shadow-2xl overflow-hidden mb-12 group backdrop-blur-sm">
          
          {/* Desktop: Horizontal Split | Mobile: Vertical Split happens via CSS if needed */}
          <div className="flex flex-col md:flex-row h-full w-full">
            
            {/* Left Panel: BEFORE */}
            <div className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
              <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-white/80 font-bold">Before</span>
              </div>
              <img 
                src="/hero-before.png" 
                alt="Before Transformation" 
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* DIVIDER - kept gold per directive */}
            {/* Desktop: Vertical Line */}
            <div className="hidden md:flex w-[1px] bg-gradient-to-b from-transparent via-amber-400 to-transparent relative z-20 shadow-[0_0_10px_rgba(251,191,36,0.6)]">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#0a0a12] border border-amber-500/50 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.4)]">
                 <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
               </div>
            </div>
            
            {/* Mobile: Horizontal Line */}
            <div className="md:hidden h-[1px] w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent relative z-20 shadow-[0_0_10px_rgba(251,191,36,0.6)]">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#0a0a12] border border-amber-500/50 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.4)]">
                 <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
               </div>
            </div>

            {/* Right Panel: AFTER */}
            <div className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-hidden">
              <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-amber-500/20 backdrop-blur-md rounded-full border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                <span className="text-[10px] uppercase tracking-widest text-amber-200 font-bold">After</span>
              </div>
              <img 
                 src="/hero-after.png" 
                 alt="After Transformation" 
                 className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          
          {/* Frame Glow */}
          <div className="absolute inset-0 border border-amber-500/20 rounded-lg pointer-events-none" />
        </div>

        {/* CTA STACK */}
        <div className="flex flex-col items-center gap-4 w-full max-w-sm">
          
          {/* Primary Button */}
          <button 
            onClick={handleStartClick}
            className="w-full py-4 bg-white text-black rounded-full font-medium text-lg tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Start Your Transformation</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          </button>

          {/* Secondary Button */}
          <button 
            onClick={onDemo}
            className="w-full py-3 bg-transparent border border-white/20 text-white/70 hover:text-white hover:border-white/40 rounded-full font-light text-sm tracking-widest uppercase transition-all duration-300"
          >
            View Demo Looks
          </button>

          {/* Trust Strip */}
          <div className="flex items-center justify-center gap-4 mt-2 text-[10px] md:text-xs text-white/40 font-medium tracking-wide">
            <span className="flex items-center gap-1"><CheckIcon /> Instant results</span>
            <span className="flex items-center gap-1"><CheckIcon /> Free preview</span>
            <span className="flex items-center gap-1"><CheckIcon /> No signup required</span>
          </div>
          
        </div>

        {/* Legal Footer — required by Apple App Store & Google Play */}
        <div className="mt-16 mb-4 flex flex-wrap items-center justify-center gap-3 text-[10px] text-white/25 tracking-wide">
          <a href="/privacy-policy.html" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors">Privacy Policy</a>
          <span>·</span>
          <a href="/terms-of-service.html" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors">Terms of Service</a>
          <span>·</span>
          <a href="/eula.html" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors">EULA</a>
          <span>·</span>
          <a href="/support.html" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors">Support</a>
        </div>

      </div>
    </div>
  );
};

export default LandingScreen;