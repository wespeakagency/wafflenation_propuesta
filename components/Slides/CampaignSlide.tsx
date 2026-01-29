import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Calendar, Gift, Camera, Star } from 'lucide-react';

export const CampaignSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-stone-100 transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Campaign 1: Launch */}
          <div className={`bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-700 delay-200 ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-10 md:opacity-0 translate-y-0 opacity-100'}`}>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-brand-dark text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Lanzamiento</span>
            </div>
            <Heading dark className="text-3xl md:text-4xl mb-4">"La nación empieza aquí"</Heading>
            <Text dark className="text-base text-gray-500 mb-6">
              No es solo la apertura de una isla. Es el comienzo de la comunidad.
            </Text>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-xl flex items-start gap-4 hover:bg-gray-100 transition-colors">
                {/* Visual Placeholder instead of Image */}
                <div className="w-16 h-16 rounded-lg bg-waffle-100 flex items-center justify-center text-waffle-600 shrink-0 border border-waffle-200">
                    <Camera size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Piezas Clave</h4>
                  <p className="text-xs text-gray-500 mt-1">Close-ups provocativos, Gente real disfrutando. <br/>Copy: "Un waffle. Una nación."</p>
                </div>
              </div>

               <div className="bg-gray-50 p-4 rounded-xl flex items-start gap-4 hover:bg-gray-100 transition-colors">
                {/* Visual Placeholder */}
                <div className="w-16 h-16 rounded-lg bg-brand-dark/5 flex items-center justify-center text-brand-dark shrink-0 border border-brand-dark/10">
                    <Star size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Influencer Kit</h4>
                  <p className="text-xs text-gray-500 mt-1">Caja premium "Primer Ciudadano" con tarjeta de lealtad precargada.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Campaign 2: Valentines */}
          <div className={`bg-rose-50 p-8 rounded-3xl shadow-lg border border-rose-100 transition-all duration-700 delay-400 ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-10 md:opacity-0 translate-y-0 opacity-100'}`}>
             <div className="flex items-center gap-3 mb-6">
              <span className="bg-rose-500 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Calendar size={12} /> 14 Feb
              </span>
            </div>
            <Heading dark className="text-3xl md:text-4xl mb-4 text-rose-900">"Comparte la nación"</Heading>
            <Text dark className="text-base text-rose-700/70 mb-6">
              Concepto: El amor también se comparte. La Waffle Nation también.
            </Text>

            <ul className="space-y-3">
              <li className="flex items-center gap-3 bg-white/60 p-3 rounded-lg hover:bg-white/80 transition-colors">
                <div className="p-2 bg-rose-100 text-rose-500 rounded-full"><Gift size={16} /></div>
                <span className="text-sm font-medium text-rose-900">Cupón "Miembro x2" (2x1 limitado)</span>
              </li>
              <li className="flex items-center gap-3 bg-white/60 p-3 rounded-lg hover:bg-white/80 transition-colors">
                <div className="p-2 bg-rose-100 text-rose-500 rounded-full"><Gift size={16} /></div>
                <span className="text-sm font-medium text-rose-900">Waffle edition San Valentín</span>
              </li>
            </ul>

            {/* Decorative Element */}
             <div className="mt-8 flex justify-center opacity-20">
                <HeartPattern />
             </div>
          </div>

        </div>
      </SlideContainer>
    </div>
  );
};

const HeartPattern = () => (
    <div className="grid grid-cols-4 gap-4">
        {[1,2,3,4].map(i => (
             <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-rose-500 animate-pulse" style={{animationDelay: `${i*0.5}s`}}>
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
             </svg>
        ))}
    </div>
);