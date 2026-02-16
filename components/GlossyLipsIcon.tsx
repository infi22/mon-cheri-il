import React from 'react';

interface GlossyLipsIconProps {
  className?: string;
}

const GlossyLipsIcon: React.FC<GlossyLipsIconProps> = ({ className }) => {
  return (
    <span 
      className={`inline-block ${className}`}
      style={{
        color: '#FF69B4', // Hot Pink
        textShadow: 'none',
      }}
    >
      <span className="sr-only">MonChéri Elite Fashion Logo</span>
      🫦
    </span>
  );
};

export default GlossyLipsIcon;