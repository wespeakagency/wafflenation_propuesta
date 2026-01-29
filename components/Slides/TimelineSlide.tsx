import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Flag, Rocket, Repeat, TrendingUp } from 'lucide-react';

export const TimelineSlide: React.FC<SlideProps> = ({ isActive }) => {
  const steps = [
    {
      phase: "FASE 1: PRE-CALENTAMIENTO",
      time: "Semanas 1-2",
      icon: <Flag size={20} />,
      items: ["Teasers en redes sociales", "Influencer Seeding (Invitaciones VIP)", "Configuración de Google Maps & Wallet"]
    },
    {
      phase: "FASE 2: GRAND OPENING",
      time: "Semana 3",
      icon: <Rocket size={20} />,
      items: ["Evento de inauguración", "Promo de lanzamiento (2x1)", "Campaña de Ads agresiva (Radio de 3km)"]
    },
    {
      phase: "FASE 3: SUSTAIN",
      time: "Mes 2 en adelante",
      icon: <Repeat size={20} />,
      items: ["Contenido Evergreen", "Activación de Loyalty Program", "Email Marketing Mensual"]
    }
  ];

  return (
    <div className={`absolute inset-0 bg-stone-50 transition-opacity duration-1000 ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
      <SlideContainer>
        <div className="w-full max-w-5xl">
          <div className="mb-12 flex items-center gap-4">
             <div className="p-3 bg-brand-dark rounded-full text-white"><TrendingUp /></div>
             <div>
                <Heading dark className="text-4xl md:text-5xl mb-0">ROADMAP</Heading>
                <p className="text-gray-500 font-medium">Cronograma de implementación sugerido</p>
             </div>
          </div>

          <div className="relative border-l-4 border-gray-200 ml-4 md:ml-10 space-y-12 py-4">
            {steps.map((step, idx) => (
              <div key={idx} className={`relative pl-8 md:pl-12 transition-all duration-700 ${isActive ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`} style={{transitionDelay: `${idx * 200 + 300}ms`}}>
                {/* Timeline Dot */}
                <div className="absolute left-[-13px] top-0 w-6 h-6 rounded-full bg-brand-dark border-4 border-stone-50 z-10"></div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-waffle-500 transition-colors group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <h3 className="text-xl font-black text-brand-dark flex items-center gap-2">
                       <span className="text-waffle-500">{step.icon}</span> {step.phase}
                    </h3>
                    <span className="text-xs font-bold bg-gray-100 px-3 py-1 rounded-full text-gray-600">{step.time}</span>
                  </div>
                  
                  <ul className="space-y-2">
                    {step.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-waffle-500 transition-colors"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SlideContainer>
    </div>
  );
};