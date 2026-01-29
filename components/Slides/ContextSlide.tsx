import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { MapPin, Target, AlertCircle, Quote } from 'lucide-react';

export const ContextSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-brand-light transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Column: Context Text */}
          <div className={`lg:col-span-7 transition-all duration-700 delay-300 transform ${isActive ? 'translate-x-0 opacity-100' : 'md:-translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
            <div className="flex items-center gap-2 mb-6 text-waffle-700 font-bold uppercase tracking-wider text-sm">
              <AlertCircle size={16} /> Diagnóstico Inicial
            </div>
            <Heading dark className="text-5xl lg:text-6xl">EL DESAFÍO DE LA ISLA</Heading>
            
            <div className="space-y-6">
              <Text dark className="text-gray-600">
                Waffle Nation llega a Interlomas con un producto ganador: <span className="text-waffle-600 font-bold">Waffles Kosher de Alta Calidad</span>. Sin embargo, estar en una "isla" presenta retos únicos de visibilidad y percepción.
              </Text>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-brand-dark mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Dolor
                  </h3>
                  <p className="text-sm text-gray-500">
                    "Es comida rápida, no es un destino." <br/>
                    Necesitamos cambiar la percepción de 'paso' a 'destino'.
                  </p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-brand-dark mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Oportunidad
                  </h3>
                  <p className="text-sm text-gray-500">
                    El mercado Kosher busca novedad constante y lugares de confianza (Hechsher).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual/Quote */}
          <div className={`lg:col-span-5 relative transition-all duration-700 delay-500 transform ${isActive ? 'translate-x-0 opacity-100' : 'md:translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
            <div className="absolute inset-0 bg-waffle-500 rounded-[3rem] rotate-3 opacity-20"></div>
            <div className="relative bg-brand-dark p-10 rounded-[3rem] text-white shadow-2xl">
              <Quote className="text-waffle-500 mb-6" size={48} />
              <p className="text-xl md:text-2xl font-bold leading-relaxed mb-6">
                "No queremos ser solo una opción más en el mall. Queremos ser la <span className="text-waffle-500">Nación</span> donde todos se sienten bienvenidos."
              </p>
              <div className="flex items-center gap-3 opacity-60">
                <div className="h-px bg-white flex-1"></div>
                <span className="text-xs font-bold uppercase tracking-widest">Objetivo WeSpeak</span>
              </div>
            </div>
          </div>

        </div>
      </SlideContainer>
    </div>
  );
};