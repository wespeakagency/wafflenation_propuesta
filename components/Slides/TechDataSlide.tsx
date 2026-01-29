import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Layout, Wifi, Database, ArrowRight } from 'lucide-react';

export const TechDataSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-stone-100 transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="flex flex-col items-center text-center mb-10">
             <div className="flex items-center gap-2 mb-4 text-emerald-600 font-bold uppercase tracking-wider text-sm">
              <Database size={16} /> Pilar 3: Tecnología y Datos
            </div>
            <Heading dark className="text-4xl lg:text-5xl mb-4">WEB & SMART DATA</Heading>
            <Text dark className="max-w-3xl mx-auto">
                Convertimos el tráfico digital y físico en una base de datos propia.
            </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
            
            {/* Card 1: Web One Page */}
            <div className={`bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-700 delay-200 ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-10 md:opacity-0 translate-y-0 opacity-100'}`}>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                    <Layout size={24} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">WEB ONE PAGE</h3>
                <p className="text-gray-500 mb-6 font-medium">
                    Un sitio web ágil, diseñado para convertir visitas en antojo.
                </p>
                <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-gray-700 bg-gray-50 p-2 rounded-lg">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        Menú Digital Interactivo (Fotos HD)
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700 bg-gray-50 p-2 rounded-lg">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        Ubicación con botón "Llevame ahí" (Waze/Maps)
                    </li>
                    <li className="flex items-center gap-3 text-sm text-gray-700 bg-gray-50 p-2 rounded-lg">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        Botón directo a WhatsApp de pedidos
                    </li>
                </ul>
            </div>

            {/* Card 2: Wifi Social */}
            <div className={`bg-brand-dark p-8 rounded-3xl shadow-lg border border-gray-800 transition-all duration-700 delay-400 ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-10 md:opacity-0 translate-y-0 opacity-100'}`}>
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-waffle-500 mb-6">
                    <Wifi size={24} />
                </div>
                <h3 className="text-2xl font-black text-white mb-2">SMART DATA (WIFI)</h3>
                <p className="text-gray-400 mb-6 font-medium">
                    La isla ofrece internet gratis, nosotros obtenemos sus datos.
                </p>
                
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-4">
                    <div className="flex items-center justify-between text-white text-sm font-bold mb-2">
                        <span>Intercambio de Valor</span>
                        <ArrowRight size={16} className="text-waffle-500"/>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400">
                        <span>Cliente recibe WiFi</span>
                        <span>Nosotros recibimos Mail/Tel</span>
                    </div>
                </div>

                <p className="text-xs text-gray-500 italic mt-4">
                    *Fundamental para crear audiencias similares en Meta Ads y Email Marketing.
                </p>
            </div>

        </div>
      </SlideContainer>
    </div>
  );
};