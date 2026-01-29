import React, { useState, useEffect, useCallback } from 'react';
import { IntroSlide } from './components/Slides/IntroSlide';
import { ContextSlide } from './components/Slides/ContextSlide';
import { TargetSlide } from './components/Slides/TargetSlide';
import { ManifestoSlide } from './components/Slides/ManifestoSlide';
import { PillarsSlide } from './components/Slides/PillarsSlide';
import { StrategySlide } from './components/Slides/StrategySlide';
import { SocialCMSlide } from './components/Slides/SocialCMSlide';
import { PaidMediaSlide } from './components/Slides/PaidMediaSlide';
import { TechDataSlide } from './components/Slides/TechDataSlide';
import { CampaignSlide } from './components/Slides/CampaignSlide';
import { LoyaltySlide } from './components/Slides/LoyaltySlide';
import { BudgetSlide } from './components/Slides/BudgetSlide'; 
import { ClosingSlide } from './components/Slides/ClosingSlide';
import { Navigation } from './components/Navigation';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    IntroSlide,
    ContextSlide,
    TargetSlide,
    ManifestoSlide,
    PillarsSlide,
    StrategySlide,   
    SocialCMSlide,   
    PaidMediaSlide,  
    TechDataSlide,   
    LoyaltySlide,
    CampaignSlide,
    BudgetSlide, 
    ClosingSlide
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSlide();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-full min-h-[100dvh] md:h-screen md:overflow-hidden bg-brand-dark text-brand-light font-sans selection:bg-waffle-500 selection:text-white">
      
      {/* Branding Header - Sticky on mobile to avoid overlap issues */}
      <div className={`fixed top-6 left-6 z-50 font-black tracking-widest uppercase text-xs md:text-sm transition-colors duration-300 mix-blend-difference text-white opacity-80 pointer-events-none`}>
        WeSpeak <span className="mx-2 text-waffle-500">x</span> Waffle Nation
      </div>

      {/* Slides Wrapper - Removed h-full on mobile to allow natural flow */}
      <div className="w-full relative flex flex-col md:block md:h-full">
        {slides.map((SlideComponent, index) => (
          <SlideComponent 
            key={index} 
            isActive={currentSlide === index} 
            onNext={nextSlide} 
            onPrev={prevSlide}
          />
        ))}
      </div>

      {/* Navigation Controls - Hidden on Mobile */}
      <div className="hidden md:block">
        <Navigation 
          total={slides.length} 
          current={currentSlide} 
          onNext={nextSlide} 
          onPrev={prevSlide}
          onDotClick={setCurrentSlide}
        />
      </div>
    </div>
  );
};

export default App;