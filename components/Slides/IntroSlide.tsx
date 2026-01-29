import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { ArrowRight, Sparkles } from 'lucide-react';

export const IntroSlide: React.FC<SlideProps> = ({ onNext, isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 transition-opacity duration-1000 bg-brand-dark overflow-hidden ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      
      {/* Abstract Animated Background */}
      <div className="absolute inset-0 opacity-20">
         <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-waffle-500 rounded-full blur-[120px] animate-float"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-700 rounded-full blur-[100px] animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="absolute inset-0 z-0 opacity-10 waffle-pattern rotate-12 scale-150"></div>

      <SlideContainer>
        <div className="text-center">
          <div className={`transition-all duration-1000 transform ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-10 md:opacity-0 translate-y-0 opacity-100'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 border-2 border-waffle-500 text-waffle-500 rounded-full text-xs font-black tracking-[0.2em] mb-8 uppercase">
              <Sparkles size={14} />
              WeSpeak Presents
            </div>
            
            <Heading className="mb-8">
              BIENVENIDO A LA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-waffle-500 to-waffle-300 drop-shadow-sm">
                WAFFLE NATION
              </span>
            </Heading>
            
            <Text className="mx-auto text-gray-400">
              Estrategia integral de lanzamiento, posicionamiento y lealtad para la nueva experiencia gastronómica de Interlomas.
            </Text>
            
            {/* Show Button only on Desktop flow where next is needed */}
            <div className="mt-12 flex justify-center md:block hidden">
              <button 
                onClick={onNext}
                className="group relative px-10 py-5 bg-white text-brand-dark font-black text-lg rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  INICIAR EXPERIENCIA <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
                </span>
              </button>
            </div>
            
             {/* Mobile Scroll Hint */}
            <div className="mt-12 flex justify-center md:hidden animate-bounce text-gray-500">
                <ArrowRight size={24} className="rotate-90" />
            </div>

          </div>
        </div>
      </SlideContainer>
    </div>
  );
};