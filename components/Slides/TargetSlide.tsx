import React, { useState } from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Users, User, Star, Coffee } from 'lucide-react';

export const TargetSlide: React.FC<SlideProps> = ({ isActive }) => {
  const [activePersona, setActivePersona] = useState(0);

  const personas = [
    {
      title: "The Community Mom",
      icon: <Users size={32} />,
      desc: "Busca opciones Kosher confiables para sus hijos post-colegio. Valora la certificación y la limpieza.",
      hook: "La merienda segura y deliciosa."
    },
    {
      title: "The Social Foodie",
      icon: <Star size={32} />,
      desc: "Gen Z / Millennial. Busca el waffle 'instagrammable'. No le importa si es Kosher o no, solo que se vea y sepa increíble.",
      hook: "El Waffle más aesthetic de Interlomas."
    },
    {
      title: "The Rush Worker",
      icon: <Coffee size={32} />,
      desc: "Trabaja en la zona. Tiene 15 minutos. Quiere algo rico, rápido y energético.",
      hook: "Energía inmediata, sabor premium."
    }
  ];

  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-neutral-900 transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="w-full text-center mb-10">
          <Text className="text-waffle-500 text-sm font-bold uppercase tracking-widest mb-2">A quién le hablamos</Text>
          <Heading className="text-4xl md:text-5xl">CIUDADANOS DE LA NACIÓN</Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
          {personas.map((persona, idx) => (
            <div 
              key={idx}
              onClick={() => setActivePersona(idx)}
              className={`cursor-pointer group relative p-8 rounded-3xl border transition-all duration-500 overflow-hidden ${
                activePersona === idx 
                  ? 'bg-waffle-500 border-waffle-500 scale-105 shadow-[0_0_30px_rgba(245,158,11,0.3)]' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className={`mb-6 p-4 rounded-2xl inline-block transition-colors ${activePersona === idx ? 'bg-black/20 text-black' : 'bg-white/10 text-waffle-500'}`}>
                {persona.icon}
              </div>
              
              <h3 className={`text-2xl font-bold mb-4 ${activePersona === idx ? 'text-brand-dark' : 'text-white'}`}>
                {persona.title}
              </h3>
              
              <p className={`text-sm leading-relaxed mb-6 ${activePersona === idx ? 'text-brand-dark/80 font-medium' : 'text-gray-400'}`}>
                {persona.desc}
              </p>

              <div className={`pt-4 border-t ${activePersona === idx ? 'border-brand-dark/10' : 'border-white/10'}`}>
                <p className={`text-xs font-bold uppercase tracking-wider ${activePersona === idx ? 'text-brand-dark' : 'text-waffle-500'}`}>
                  Gancho de Venta:
                </p>
                <p className={`text-sm italic mt-1 ${activePersona === idx ? 'text-brand-dark' : 'text-white'}`}>
                  "{persona.hook}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </SlideContainer>
    </div>
  );
};