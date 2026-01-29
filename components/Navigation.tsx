import React from 'react';
import { NavButton } from './UI';

interface NavigationProps {
  total: number;
  current: number;
  onNext: () => void;
  onPrev: () => void;
  onDotClick: (index: number) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ total, current, onNext, onPrev, onDotClick }) => {
  // Determine if we are on a light background slide to change control colors
  // Assuming slides 1 (Context) and 4 (Campaign) are light
  const isLightSlide = current === 1 || current === 4;

  return (
    <>
      {/* Side Dots */}
      <div className="absolute right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-4 hidden md:flex">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => onDotClick(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === i 
                ? 'bg-waffle-500 scale-125' 
                : isLightSlide ? 'bg-gray-300 hover:bg-gray-400' : 'bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Bottom Controls (Mobile/Desktop) */}
      <div className="absolute bottom-6 left-0 right-0 z-50 flex justify-between px-8 md:justify-end md:px-16 gap-4">
        <NavButton direction="prev" onClick={onPrev} dark={isLightSlide} />
        <NavButton direction="next" onClick={onNext} dark={isLightSlide} />
      </div>

      {/* Progress Bar (Top) */}
      <div className="absolute top-0 left-0 h-1 bg-waffle-500 transition-all duration-500 z-50" style={{ width: `${((current + 1) / total) * 100}%` }}></div>
    </>
  );
};