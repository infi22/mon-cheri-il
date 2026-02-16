import React, { useEffect } from 'react';

interface ImageModalProps {
  src: string;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ src, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    
    // Lock body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 animate-fade-in overflow-y-auto"
      onClick={onClose}
      style={{ animationDuration: '0.2s' }}
    >
      {/* Close button - fixed position */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 h-12 w-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors focus:outline-none z-10"
        aria-label="Close"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Scrollable image container */}
      <div 
        className="min-h-full flex items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={src} 
          alt="Full screen view" 
          className="max-w-full h-auto rounded-lg shadow-2xl cursor-default"
          style={{ maxHeight: 'none' }} // Allow image to be its natural height for scrolling
        />
      </div>
    </div>
  );
};

export default ImageModal;