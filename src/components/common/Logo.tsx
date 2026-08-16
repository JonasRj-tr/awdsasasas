import React, { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'hero' | 'splash';
  showText?: boolean;
  className?: string;
  variant?: 'horizontal' | 'vertical' | 'emblem-only';
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showText = false,
  className = '',
  variant = 'horizontal',
  animated = false
}) => {
  const [imgError, setImgError] = useState(false);

  // Dimensions for emblem
  const emblemSizes = {
    sm: 'w-9 h-9 sm:w-10 sm:h-10',
    md: 'w-12 h-12 sm:w-14 sm:h-14',
    lg: 'w-16 h-16 sm:w-20 sm:h-20',
    xl: 'w-24 h-24 sm:w-28 sm:h-28',
    '2xl': 'w-32 h-32 sm:w-36 sm:h-36',
    hero: 'w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60',
    splash: 'w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80'
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      {/* Official Arte e Torno Wooden Emblem */}
      <div
        className={`relative ${emblemSizes[size]} flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
          animated ? 'hover:scale-105' : ''
        }`}
      >
        {!imgError ? (
          <img
            src="https://i.postimg.cc/3wfV1f07/773166304-912604385241104-7434350122281898855-n.jpg"
            alt="Arte e Torno Artesanatos Marcos Jesus"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain drop-shadow-md rounded-full"
          />
        ) : (
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#8C6228] via-[#5C3D1E] to-[#3A220F] flex items-center justify-center border-2 border-[#D4AF37] shadow-lg text-[#F2D898] font-serif font-bold text-center p-1">
            <span className="text-xs tracking-widest">MJ</span>
          </div>
        )}
      </div>
    </div>
  );
};
