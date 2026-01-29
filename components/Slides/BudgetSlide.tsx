import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Check, Info, Calendar, DollarSign, Star } from 'lucide-react';

export const BudgetSlide: React.FC<SlideProps> = ({ isActive }) => {
  const deliverables = [
    "Estrategia Digital Integral & Consultoría",
    "Producción de Contenido (Foto/Video) & Diseño Gráfico",
    "Community Management (Lunes a Domingo)",
    "Gestión de Campañas Ads (Meta Business Suite)",
    "Mantenimiento Web One Page & Hosting",
    "Sistema Loyalty Wallet (Setup & Gestión)",
    "Reporte Mensual de Resultados"
  ];

  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-stone-100 transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="flex flex-col items-center w-full max-w-6xl">
          
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-dark text-white rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              <DollarSign size={14} /> Propuesta Económica
            </div>
            <Heading dark className="mb-2">TU INVERSIÓN MENSUAL</Heading>
            <Text dark className="text-sm text-gray-500">
              Un fee único que cubre todo el equipo y tecnología necesarios para operar Waffle Nation.
            </Text>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">
            
            {/* Left Column: The Value Stack */}
            <div className={`md:col-span-7 bg-white p-8 rounded-3xl shadow-sm border border-gray-200 transition-all duration-700 delay-200 ${isActive ? 'translate-x-0 opacity-100' : 'md:-translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
              <h3 className="text-xl font-black text-brand-dark mb-6 flex items-center gap-2">
                <Star className="text-waffle-500 fill-waffle-500" size={20} />
                PLAN FULL SERVICE
              </h3>
              
              <ul className="space-y-4">
                {deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700 font-medium">
                    <div className="mt-1 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-start gap-3">
                 <Info className="text-gray-400 shrink-0" size={20} />
                 <p className="text-xs text-gray-400 font-medium leading-relaxed">
                    *La inversión en pauta publicitaria (Ads) se paga directamente a la plataforma (Facebook/Instagram) con la tarjeta del cliente para total transparencia fiscal.
                 </p>
              </div>
            </div>

            {/* Right Column: The Price Card */}
            <div className={`md:col-span-5 flex flex-col gap-4 transition-all duration-700 delay-400 ${isActive ? 'translate-x-0 opacity-100' : 'md:translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
              
              <div className="flex-1 bg-brand-dark text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col justify-center items-center text-center">
                <div className="absolute inset-0 waffle-pattern opacity-10"></div>
                
                <p className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-4">Iguala Mensual</p>
                <div className="flex items-start justify-center gap-1 mb-2">
                    <span className="text-3xl font-bold mt-2">$</span>
                    <span className="text-7xl font-black text-waffle-500">17</span>
                    <div className="flex flex-col items-start mt-2">
                        <span className="text-3xl font-bold">,000</span>
                        <span className="text-xs text-gray-400 font-bold uppercase">MXN + IVA</span>
                    </div>
                </div>
                
                <div className="w-full h-px bg-white/10 my-6"></div>

                <div className="flex items-center gap-2 text-waffle-100 bg-white/10 px-4 py-2 rounded-lg">
                  <Calendar size={18} />
                  <span className="font-bold text-sm">Contrato a 6 Meses</span>
                </div>
              </div>

              {/* ROI Note */}
              <div className="bg-waffle-100 p-6 rounded-2xl border border-waffle-200">
                <p className="text-waffle-800 text-sm font-bold text-center">
                  "El costo de no estar en la mente del consumidor es mucho más alto."
                </p>
              </div>

            </div>

          </div>
        </div>
      </SlideContainer>
    </div>
  );
};