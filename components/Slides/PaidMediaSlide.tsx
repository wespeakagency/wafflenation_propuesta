import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { TrendingUp, Users, Target, MousePointer2 } from 'lucide-react';

export const PaidMediaSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-neutral-900 transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          
           {/* Visual Graph/Funnel */}
           <div className={`relative order-2 lg:order-1 transition-all duration-700 delay-300 ${isActive ? 'translate-x-0 opacity-100' : 'md:-translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="text-white font-bold uppercase tracking-wider">Estructura de Campañas</h3>
                    <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">Active</div>
                 </div>

                 {/* Funnel Visualization */}
                 <div className="space-y-4">
                    {/* Top Level */}
                    <div className="w-full bg-gradient-to-r from-blue-600 to-blue-400 p-4 rounded-xl relative overflow-hidden group">
                        <div className="relative z-10 flex justify-between items-center text-white">
                            <span className="font-bold flex items-center gap-2"><Users size={16}/> Segmentación</span>
                            <span className="text-xs opacity-80">Interlomas + 3km • Intereses Foodie/Kosher</span>
                        </div>
                    </div>
                    
                    {/* Arrow */}
                    <div className="flex justify-center -my-2 opacity-50"><ArrowDown /></div>

                    {/* Mid Level */}
                    <div className="w-[85%] mx-auto bg-gradient-to-r from-purple-600 to-purple-400 p-4 rounded-xl relative overflow-hidden">
                        <div className="relative z-10 flex justify-between items-center text-white">
                            <span className="font-bold flex items-center gap-2"><MousePointer2 size={16}/> Tráfico</span>
                            <span className="text-xs opacity-80">Clicks a Web & Perfil IG</span>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center -my-2 opacity-50"><ArrowDown /></div>

                    {/* Bottom Level */}
                    <div className="w-[70%] mx-auto bg-gradient-to-r from-waffle-500 to-yellow-400 p-4 rounded-xl relative overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                        <div className="relative z-10 flex justify-between items-center text-brand-dark">
                            <span className="font-black flex items-center gap-2"><Target size={16}/> Conversión</span>
                            <span className="text-xs font-bold">Visita a Tienda / Cupón</span>
                        </div>
                    </div>
                 </div>
              </div>
           </div>

          {/* Right: Explanation */}
          <div className={`order-1 lg:order-2 transition-all duration-700 ${isActive ? 'translate-x-0 opacity-100' : 'md:translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
            <div className="flex items-center gap-2 mb-4 text-blue-500 font-bold uppercase tracking-wider text-sm">
              <TrendingUp size={16} /> Pilar 2: El Motor de Crecimiento
            </div>
            <Heading className="text-4xl lg:text-5xl">PAID MEDIA STRATEGY</Heading>
            <Text className="text-gray-400 mb-8">
              No esperamos a que lleguen. Vamos por ellos. Implementamos campañas pagadas en Meta Ads (Facebook/Instagram) con objetivos precisos.
            </Text>

            <div className="grid grid-cols-1 gap-6">
                <div className="p-4 rounded-xl bg-white/5 border-l-4 border-blue-500">
                    <h4 className="text-white font-bold text-lg mb-1">1. Segmentación Hiper-Local</h4>
                    <p className="text-sm text-gray-400">Geocercas en Interlomas y zonas aledañas. Filtros por intereses (Comida, Kosher, Lifestyle) y horarios de comida/cena.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border-l-4 border-waffle-500">
                    <h4 className="text-white font-bold text-lg mb-1">2. Objetivos de Campaña</h4>
                    <ul className="text-sm text-gray-400 space-y-1 mt-2">
                        <li className="flex items-center gap-2">🔹 <strong>Tráfico:</strong> Llevar gente al menú digital.</li>
                        <li className="flex items-center gap-2">🔸 <strong>Conversión:</strong> Descarga de cupón en Wallet.</li>
                    </ul>
                </div>
            </div>
          </div>

        </div>
      </SlideContainer>
    </div>
  );
};

const ArrowDown = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
    </svg>
);