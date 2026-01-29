import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';

export const ClosingSlide: React.FC<SlideProps> = ({ isActive }) => {
  
  const handleApprove = () => {
    const phone = "525558788452";
    const text = encodeURIComponent("¡Hola! Me encantó la propuesta para Waffle Nation. Quiero aprobar el presupuesto y comenzar. 🧇🚀");
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-waffle-500 flex items-center justify-center transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
       
       <div className="absolute inset-0 waffle-pattern opacity-10"></div>
       <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl py-20 md:py-0">
        <div className={`transition-all duration-1000 delay-300 ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-10 md:opacity-0 translate-y-0 opacity-100'}`}>
          <p className="text-lg md:text-xl font-bold text-white mb-6 uppercase tracking-[0.2em]">Ready to Launch?</p>
          <Heading className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-none text-brand-dark">
            LET'S MAKE<br/>IT TASTY.
          </Heading>
          
          <div className="w-32 h-2 bg-brand-dark mx-auto mb-12 rounded-full"></div>

          <button 
            onClick={handleApprove}
            className="bg-brand-dark text-white px-12 py-5 rounded-full font-black text-xl hover:bg-black transition-all hover:scale-105 shadow-2xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center gap-3 mx-auto"
          >
            APROBAR PRESUPUESTO
          </button>
          
          <div className="mt-24 text-brand-dark/50 text-sm font-black tracking-widest uppercase flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-brand-dark rounded-full"></span>
            WeSpeak Agency
            <span className="w-2 h-2 bg-brand-dark rounded-full"></span>
            2025
          </div>
        </div>
      </div>
    </div>
  );
};