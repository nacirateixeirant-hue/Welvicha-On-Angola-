
import React, { useState, useEffect } from 'react';
import { BACKGROUND_GALLERY } from '../constants';
import { ViewType } from '../types';

interface DynamicBackgroundProps {
  currentView: ViewType;
  isDarkMode: boolean;
  isVisible: boolean;
}

const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ currentView, isDarkMode, isVisible }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(-1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setPrevIndex(currentIndex);
      setCurrentIndex((prev) => (prev + 1) % BACKGROUND_GALLERY.length);
      
      setTimeout(() => setIsTransitioning(false), 2000);
    }, 8000);

    return () => clearInterval(interval);
  }, [currentIndex, isVisible]);

  if (!isVisible) return null;

  const bgOpacity = isDarkMode ? 'opacity-[0.25]' : 'opacity-[0.15]';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      {/* Camada Anterior */}
      {prevIndex !== -1 && (
        <img 
          key={`prev-${prevIndex}`}
          src={BACKGROUND_GALLERY[prevIndex]} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${isTransitioning ? 'opacity-0' : bgOpacity} grayscale blur-[3px] scale-110`}
          style={{ filter: isDarkMode ? 'grayscale(80%) blur(3px)' : 'grayscale(80%) blur(3px) invert(0.8)' }}
          alt="Prev Background"
        />
      )}
      
      {/* Camada Atual */}
      <img 
        key={`curr-${currentIndex}`}
        src={BACKGROUND_GALLERY[currentIndex]} 
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${isTransitioning ? bgOpacity : bgOpacity} grayscale blur-[3px] scale-110 animate-in fade-in duration-[2000ms]`}
        style={{ filter: isDarkMode ? 'grayscale(80%) blur(3px)' : 'grayscale(80%) blur(3px) invert(0.8)' }}
        alt="Current Background"
      />

      {/* Camada de Gradiente para profundidade */}
      <div className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-b from-[#0a0514]/60 via-transparent to-[#0a0514]/80' : 'bg-white/60'}`} />
    </div>
  );
};

export default DynamicBackground;
