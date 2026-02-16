import React, { useEffect, useState } from 'react';

interface CommentaryBoxProps {
  narratorLine: string;
  sourceLine: string;
  onDismiss: () => void;
}

const CommentaryBox: React.FC<CommentaryBoxProps> = ({ narratorLine, sourceLine, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (narratorLine || sourceLine) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Add a delay for the fade-out animation to complete before calling dismiss
        setTimeout(onDismiss, 300); 
      }, 5000); // Dismiss after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [narratorLine, sourceLine, onDismiss]);

  if (!narratorLine && !sourceLine) return null;

  return (
    <div 
      className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm p-4 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700 text-center">
        {narratorLine && <p className="text-sm italic text-gray-600 dark:text-gray-300">"{narratorLine}"</p>}
        {sourceLine && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{sourceLine}</p>}
      </div>
    </div>
  );
};

export default CommentaryBox;
