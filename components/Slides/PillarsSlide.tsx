import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Aperture, Heart, BookOpen, Hash } from 'lucide-react';

export const PillarsSlide: React.FC<SlideProps> = ({ isActive }) => {
  const pillars = [
    {
      title: "VISUAL CRAVING",
      icon: <Aperture size={28} />,
      desc: "Food Porn de alto nivel. Close-ups de texturas, toppings cayendo, el humo saliendo.",
      tag: "#WaffleLover"
    },
    {
      title: "INSIDE THE NATION",
      icon: <Heart size={28} />,
      desc: "Humanizar la marca. Caras felices, staff preparando, clientes disfrutando. La 'vibra' de la isla.",
      tag: "#WaffleCitizens"
    },
    {
      title: "WAFFLE WISDOM",
      icon: <BookOpen size={28} />,
      desc: "Educativo sutil. Por qué nuestros ingredientes son mejores. Qué significa nuestra certificación.",
      tag: "#CalidadWaffle"
    }
  ];

  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-brand-light transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          
          <div className={`transition-all duration-700 ${isActive ? 'translate-x-0 opacity-100' : 'md:-translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
            <div className="flex items-center gap-2 mb-4 text-brand-accent font-bold uppercase tracking-wider text-sm">
              <Hash size={16} /> Content Strategy
            </div>
            <Heading dark>PILARES DE CONTENIDO</Heading>
            <Text dark className="mb-8">
              No publicamos por publicar. Cada pieza de contenido tiene un propósito específico dentro de la narrativa de la Nación.
            </Text>
            
            {/* Visual Representation of Grid */}
            <div className="grid grid-cols-3 gap-2 aspect-square w-full max-w-[300px] opacity-80">
                {[1,2,3,4,5,6,7,8,9].map((i) => (
                    <div key={i} className={`bg-gray-200 rounded-lg animate-pulse`} style={{animationDelay: `${i*100}ms`}}></div>
                ))}
            </div>
          </div>

          <div className={`space-y-6 transition-all duration-700 delay-200 ${isActive ? 'translate-x-0 opacity-100' : 'md:translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
            {pillars.map((pillar, idx) => (
              <div key={idx} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-waffle-500 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-light rounded-xl text-brand-dark group-hover:bg-waffle-500 group-hover:text-white transition-colors">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-brand-dark mb-1 uppercase">{pillar.title}</h3>
                    <p className="text-gray-500 text-sm mb-2">{pillar.desc}</p>
                    <span className="text-xs font-bold text-brand-accent">{pillar.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </SlideContainer>
    </div>
  );
};