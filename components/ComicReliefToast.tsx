import React, { useEffect } from 'react';

interface ComicReliefToastProps {
  message: string;
  onClose: () => void;
}

const ComicReliefToast: React.FC<ComicReliefToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 8000); // Show for 8 seconds
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-bounce-in w-[90%] max-w-md">
      <div className="bg-white dark:bg-gray-800 border-l-4 border-red-500 rounded-r-lg shadow-xl p-4 flex items-start gap-3 backdrop-blur-md bg-opacity-95">
        <div className="text-2xl">🚨</div>
        <div className="flex-1">
          <h4 className="font-bold text-red-600 dark:text-red-400 uppercase tracking-wider text-xs mb-1">
            Expression Alert: Level 10
          </h4>
          <p className="text-gray-800 dark:text-gray-200 text-sm font-medium italic">
            "{message}"
          </p>
        </div>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 font-bold text-xl leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ComicReliefToast;
