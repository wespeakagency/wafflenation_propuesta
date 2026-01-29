import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading } from '../UI';

export const ManifestoSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-waffle-500 transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <div className="absolute inset-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
          <div className="absolute top-[-20%] left-[-20%] text-[400px] font-black text-black opacity-10 rotate-12 select-none">WAFFLE</div>
          <div className="absolute bottom-[-20%] right-[-10%] text-[400px] font-black text-black opacity-10 -rotate-12 select-none">NATION</div>
      </div>
      
      <SlideContainer>
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className={`transition-all duration-1000 transform ${isActive ? 'scale-100 opacity-100' : 'md:scale-90 md:opacity-0 scale-100 opacity-100'}`}>
            <p className="text-brand-dark font-black tracking-[0.3em] uppercase mb-6 text-sm md:text-base">Nuestra Filosofía</p>
            
            <Heading className="text-brand-dark text-5xl md:text-7xl lg:text-8xl mb-12 uppercase leading-[0.9]">
              NO VENDEMOS WAFFLES.<br/>
              <span className="text-white">CREAMOS PERTENENCIA.</span>
            </Heading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mt-16">
            <div className={`bg-brand-dark p-8 rounded-3xl shadow-xl transition-all duration-1000 delay-300 hover:transform hover:-translate-y-2 ${isActive ? 'opacity-100 translate-y-0' : 'md:opacity-0 md:translate-y-10 opacity-100 translate-y-0'}`}>
              <h3 className="text-2xl font-bold text-waffle-500 mb-4 uppercase">El Manifiesto</h3>
              <p className="text-gray-300 text-lg font-medium leading-relaxed">
                "Aquí no importa si vienes de la Yeshivá o de la oficina. Importa que te gusta comer bien. Si amas el waffle, <span className="text-white underline decoration-waffle-500">ya eres ciudadano</span>."
              </p>
            </div>
            
            <div className={`bg-white/20 backdrop-blur-md p-8 rounded-3xl border border-brand-dark/10 transition-all duration-1000 delay-500 hover:transform hover:-translate-y-2 ${isActive ? 'opacity-100 translate-y-0' : 'md:opacity-0 md:translate-y-10 opacity-100 translate-y-0'}`}>
              <h3 className="text-2xl font-bold text-brand-dark mb-4 uppercase">Tone of Voice</h3>
              <ul className="space-y-4 text-brand-dark font-medium">
                <li className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-brand-dark rounded-full"></span>
                  Inclusivo pero selecto.
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-brand-dark rounded-full"></span>
                  Confianza Kosher sin ser excluyente.
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-brand-dark rounded-full"></span>
                  Visualmente "Craveable" (Antojo puro).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SlideContainer>
    </div>
  );
};