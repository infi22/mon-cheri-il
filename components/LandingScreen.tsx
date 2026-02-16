import React, { useState, useEffect } from 'react';
import CameraCapture from './CameraCapture';
import GlossyLipsIcon from './GlossyLipsIcon';

interface LandingScreenProps {
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPhotoCapture: (file: File) => void;
}

const demoModels = [
  { path: '/demo/model.jpg', type: 'image/jpeg', name: 'demo-model.jpg' },
  { path: '/demo/man.png',   type: 'image/png',  name: 'demo-model-man.png' },
];
let demoIndex = Math.random() < 0.5 ? 0 : 1;

const chicSubtitles = [
  "Style is a way to say who you are without having to speak.",
  "Fashion fades, only style remains the same.",
  "Elegance is refusal.",
  "Dress like you're already famous.",
  "Trends coming and going. Style is forever."
];

const LandingScreen: React.FC<LandingScreenProps> = ({ onFileChange, onPhotoCapture }) => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [subtitle, setSubtitle] = useState('');
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  useEffect(() => {
    setSubtitle(chicSubtitles[Math.floor(Math.random() * chicSubtitles.length)]);
    document.documentElement.classList.add('dark');
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsCameraActive(false);
    onFileChange(e);
  };

  const handleCaptureAndClose = (file: File) => {
    onPhotoCapture(file);
    setIsCameraActive(false);
  };

  const handleTryDemo = async () => {
    setIsLoadingDemo(true);
    try {
      const pick = demoModels[demoIndex % demoModels.length];
      demoIndex++;
      const response = await fetch(pick.path);
      if (!response.ok) throw new Error('Demo image not found');
      const blob = await response.blob();
      const file = new File([blob], pick.name, { type: pick.type });
      onPhotoCapture(file);
    } catch (err) {
      console.error('Failed to load demo image:', err);
      alert('Demo image not available yet. Please upload your own photo.');
    } finally {
      setIsLoadingDemo(false);
    }
  };

  if (isCameraActive) {
    return (
        <div className="w-full max-w-lg mx-auto animate-fade-in">
            <CameraCapture onCapture={handleCaptureAndClose} onClose={() => setIsCameraActive(false)} />
        </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in relative overflow-hidden">
      {/* Soft ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-purple-900/15 to-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      {/* Secondary warm glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-b from-gold-500/5 to-transparent rounded-full blur-[100px] pointer-events-none"></div>

      {/* ── Hero Block ── */}
      <div className="flex flex-col items-center z-10">

        {/* Lips Icon */}
        <GlossyLipsIcon className="text-5xl sm:text-6xl md:text-7xl opacity-40 animate-fade-slide-in-down mb-6" />

        {/* Logo */}
        <h1 className="text-7xl sm:text-8xl md:text-[10rem] font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-white/85 to-white/30 tracking-tighter leading-[0.85] select-none animate-fade-slide-in-down" style={{ animationDelay: '50ms' }}>
          MonChéri
        </h1>

        {/* Elite Fashion — luxury spaced serif */}
        <p className="mt-3 sm:mt-4 font-luxury text-sm sm:text-base tracking-[0.35em] text-gold-500/70 uppercase select-none animate-fade-slide-in-up" style={{ animationDelay: '120ms' }}>
          Elite Fashion
        </p>

        {/* Gold divider */}
        <div className="mt-6 mb-5 h-px w-16 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent animate-fade-slide-in-up" style={{ animationDelay: '180ms' }}></div>

        {/* Quote */}
        <p className="text-sm sm:text-base font-serif italic text-white/35 tracking-wide max-w-xs text-center animate-fade-slide-in-up" style={{ animationDelay: '220ms' }}>
          "{subtitle}"
        </p>

        {/* ── Buttons ── */}
        <div className="flex flex-col items-center gap-3 mt-8 w-full max-w-xs animate-fade-slide-in-up" style={{ animationDelay: '300ms' }}>

          {/* Upload */}
          <label
            htmlFor="photo-upload-landing"
            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-gold-500/20 hover:border-gold-500/50 hover:bg-gold-500/5 transition-all duration-500 cursor-pointer backdrop-blur-sm group"
          >
            <span className="text-sm opacity-70 group-hover:opacity-100 transition-opacity">📸</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 group-hover:text-white/90 transition-colors">Upload Photo</span>
            <input id="photo-upload-landing" name="photo-upload-landing" type="file" className="sr-only" accept="image/*" onChange={handleFileSelect} />
          </label>

          {/* Demo */}
          <button
            onClick={handleTryDemo}
            disabled={isLoadingDemo}
            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-white/10 hover:border-gold-500/30 hover:bg-gold-500/5 transition-all duration-500 backdrop-blur-sm disabled:opacity-40 group"
          >
            <span className="text-sm opacity-50 group-hover:opacity-80 transition-opacity">✨</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40 group-hover:text-white/70 transition-colors">
              {isLoadingDemo ? 'Loading…' : 'Try Demo'}
            </span>
          </button>
        </div>
      </div>

      {/* Footer tagline – pinned to bottom via flex, NOT absolute */}
      <p className="mt-auto pt-10 pb-4 text-[10px] font-luxury uppercase tracking-[0.3em] text-white/10 select-none z-10">
        The Intelligence of Haute Couture
      </p>
    </div>
  );
};

export default LandingScreen;