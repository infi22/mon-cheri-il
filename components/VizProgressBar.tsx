import React, { useState, useEffect } from 'react';

interface VizProgressBarProps {
  total: number;
  done: number;
}

const patienceMessages = [
  "Stitching your look together...",
  "The atelier is working overtime...",
  "Couture takes patience, darling...",
  "Tailoring each detail to perfection...",
  "Worth the wait — trust the process...",
  "Your stylist is in the fitting room...",
  "Final touches from the runway...",
  "Pressing the silk, one moment...",
  "The designer is having a moment...",
  "Almost runway-ready...",
];

const VizProgressBar: React.FC<VizProgressBarProps> = ({ total, done }) => {
  const [message, setMessage] = useState('');
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setMessage(patienceMessages[Math.floor(Math.random() * patienceMessages.length)]);
    const interval = setInterval(() => {
      setMessage(prev => {
        let next: string;
        do {
          next = patienceMessages[Math.floor(Math.random() * patienceMessages.length)];
        } while (patienceMessages.length > 1 && next === prev);
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Elapsed timer — resets when total changes (new batch)
  useEffect(() => {
    setElapsed(0);
    const timer = setInterval(() => setElapsed(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [total]);

  if (total === 0) return null;

  const progress = Math.round((done / total) * 100);

  return (
    <div className="fixed bottom-8 right-8 z-[100] animate-fade-in-up">
      <div className="flash-glass bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-2xl flex items-center gap-4 min-w-[320px] max-w-[400px]">
        {/* Spinning indicator */}
        <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
          <svg className="animate-spin w-full h-full text-gold-500/20" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gold-500 font-mono">
            {done}/{total}
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          {/* Patience message */}
          <p className="text-xs font-semibold text-white tracking-wide truncate mb-1.5">{message}</p>

          {/* Progress bar */}
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden w-full">
            <div
              className="h-full bg-gradient-to-r from-gold-400 to-amber-600 rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(251,191,36,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between mt-1.5">
             <span className="text-[9px] uppercase tracking-wider text-white/40 font-medium">
               {done < total ? 'Processing' : 'Finalizing'}
             </span>
             <span className="text-[9px] font-mono text-gold-500/80">
               {elapsed >= 60 ? `${Math.floor(elapsed / 60)}:${(elapsed % 60).toString().padStart(2, '0')}` : `${elapsed}s`}
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VizProgressBar;
