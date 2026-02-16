import React, { useEffect, useState } from 'react';

interface ToastProps {
  text: string;
  onDismiss: () => void;
}

const Toast: React.FC<ToastProps> = ({ text, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (text) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Add a delay for the fade-out animation to complete before calling dismiss
        setTimeout(onDismiss, 300);
      }, 5000); // Dismiss after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [text, onDismiss]);

  if (!text) return null;

  return (
    <div
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm p-4 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700 text-center">
        <p className="font-bold text-gold-500">{text}</p>
      </div>
    </div>
  );
};

export default Toast;
