
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'small' | 'medium' | 'large' | 'huge';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'medium', showText = true }) => {
  const sizes = {
    small: 'h-6',
    medium: 'h-10',
    large: 'h-16',
    huge: 'h-24'
  };

  const iconSizes = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-16 h-16',
    huge: 'w-24 h-24'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className={`relative ${iconSizes[size]}`}>
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-violet-600/30 blur-lg rounded-full animate-pulse" />
        
        {/* SVG Icon */}
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-2xl"
        >
          <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Hexagon/Diamond Base */}
          <path 
            d="M50 5L90 27.5V72.5L50 95L10 72.5V27.5L50 5Z" 
            fill="url(#logo-gradient)" 
            className="opacity-20"
          />
          <path 
            d="M50 10L85 30V70L50 90L15 70V30L50 10Z" 
            stroke="url(#logo-gradient)" 
            strokeWidth="4"
            strokeLinejoin="round"
          />
          
          {/* Stylized 'W' */}
          <path 
            d="M30 35L42 65L50 45L58 65L70 35" 
            stroke="white" 
            strokeWidth="8" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            filter="url(#glow)"
          />
          
          {/* Play Symbol Dot */}
          <circle cx="50" cy="75" r="4" fill="#f59e0b" className="animate-pulse" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-modern font-black tracking-tighter text-white uppercase ${
            size === 'small' ? 'text-sm' : size === 'medium' ? 'text-xl' : size === 'large' ? 'text-3xl' : 'text-5xl'
          }`}>
            Welvicha
          </span>
          <span className={`font-black tracking-[0.4em] text-violet-500 uppercase italic ${
            size === 'small' ? 'text-[6px]' : size === 'medium' ? 'text-[8px]' : size === 'large' ? 'text-[12px]' : 'text-[16px]'
          }`}>
            On Premium
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
