import React, { useState } from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Instagram, MessageCircle, TrendingUp, Layout, Database, Heart } from 'lucide-react';

export const StrategySlide: React.FC<SlideProps> = ({ isActive }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const tactics = [
    {
      id: 1,
      title: "Content & Social",
      subtitle: "La Vitrina",
      icon: <Instagram size={24} />,
      details: "Producción visual de alto impacto (Reels/Fotos) que genera antojo inmediato.",
      color: "from-pink-600 to-rose-500"
    },
    {
      id: 2,
      title: "Community Mgmt",
      subtitle: "La Voz",
      icon: <MessageCircle size={24} />,
      details: "Gestión activa de respuestas, interacción y reputación. No dejamos ni un comentario en visto.",
      color: "from-purple-600 to-indigo-500"
    },
    {
      id: 3,
      title: "Paid Media",
      subtitle: "El Motor",
      icon: <TrendingUp size={24} />,
      details: "Estrategia de compra de medios segmentada para Tráfico y Conversión.",
      color: "from-blue-600 to-cyan-500"
    },
    {
      id: 4,
      title: "Web One Page",
      subtitle: "El Aterrizaje",
      icon: <Layout size={24} />,
      details: "Sitio web optimizado para móviles con menú digital y ubicación.",
      color: "from-teal-500 to-emerald-500"
    },
    {
      id: 5,
      title: "Smart Data",
      subtitle: "La Captura",
      icon: <Database size={24} />,
      details: "Captación de leads a través de WiFi Social en la isla.",
      color: "from-amber-500 to-orange-500"
    },
    {
      id: 6,
      title: "Loyalty Wallet",
      subtitle: "La Retención",
      icon: <Heart size={24} />,
      details: "Programa de lealtad digital directo en Apple/Google Wallet.",
      color: "from-red-600 to-red-500"
    }
  ];

  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-brand-dark transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="w-full h-full flex flex-col justify-center">
          <div className="mb-8 text-center">
            <Text className="text-waffle-500 font-bold uppercase tracking-widest text-sm mb-2">Visión General</Text>
            <Heading className="mb-2">EL ECOSISTEMA 360°</Heading>
            <Text className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
              Una maquinaria integrada donde cada pieza tiene una función específica para atraer, convertir y retener.
            </Text>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto w-full">
            {tactics.map((tactic, idx) => (
              <div 
                key={tactic.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative rounded-2xl overflow-hidden transition-all duration-300 cursor-default bg-white/5 border border-white/10 hover:bg-white/10 hover:border-waffle-500/50 hover:-translate-y-1 h-[180px]`}
              >
                {/* Top Color Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tactic.color}`}></div>
                
                <div className="p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-3">
                    <div className={`p-2 rounded-lg bg-white/5 text-gray-200 group-hover:text-white transition-colors`}>
                      {tactic.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-waffle-500 transition-colors">
                      {tactic.subtitle}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{tactic.title}</h3>
                  
                  <p className="text-gray-400 text-xs leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {tactic.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center hidden md:block">
            <p className="text-xs text-gray-500 uppercase tracking-widest animate-pulse">A continuación: El detalle de cada pilar</p>
          </div>
        </div>
      </SlideContainer>
    </div>
  );
};