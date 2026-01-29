import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { Wallet, QrCode, ArrowDown } from 'lucide-react';

export const LoyaltySlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-brand-dark transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
       <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-waffle-900/40 via-transparent to-transparent"></div>

      <SlideContainer>
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24 w-full">
          
          {/* Text Content */}
          <div className="flex-1 order-2 md:order-1 relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 text-waffle-500 border border-waffle-500/30 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest bg-waffle-900/10">
              <Wallet size={14} />
              Sin Apps • Sin Plásticos
            </div>
            <Heading className="text-5xl lg:text-7xl">LOYALTY <br/>WALLET</Heading>
            <Text className="mb-8 text-gray-400">
              La tarjeta de cliente frecuente vive donde vive el cliente: en su teléfono. Integración nativa con Apple Wallet y Google Wallet.
            </Text>

            <div className="grid grid-cols-1 gap-6">
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 bg-waffle-500 rounded-lg flex items-center justify-center text-brand-dark shrink-0">
                  <QrCode size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">1. Escanea</h4>
                  <p className="text-gray-400 text-sm">QR único en cada ticket de compra.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                 <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-brand-dark shrink-0">
                  <Wallet size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">2. Guarda</h4>
                  <p className="text-gray-400 text-sm">Se añade automáticamente al Wallet.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone Mockup Visual */}
          <div className={`flex-1 order-1 md:order-2 flex justify-center transition-all duration-1000 delay-300 ${isActive ? 'translate-y-0 opacity-100' : 'md:translate-y-20 md:opacity-0 translate-y-0 opacity-100'}`}>
            <div className="relative w-[300px] h-[600px] bg-black border-8 border-gray-800 rounded-[3rem] shadow-[0_0_50px_rgba(245,158,11,0.2)] overflow-hidden">
              {/* Top Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>
              
              {/* Screen Content */}
              <div className="w-full h-full bg-gray-100 flex flex-col pt-12 px-4 items-center relative">
                 <div className="w-full bg-white shadow-lg rounded-xl p-4 mb-4 relative overflow-hidden z-10 animate-float">
                    <div className="h-32 bg-waffle-500 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 waffle-pattern opacity-20"></div>
                        <span className="text-brand-dark font-black text-2xl uppercase relative z-10">Waffle Nation</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">Nivel</p>
                            <p className="text-brand-dark font-bold">Waffle Citizen</p>
                        </div>
                        <QrCode size={32} className="text-brand-dark" />
                    </div>
                 </div>
                 
                 {/* Notification Simulation */}
                 <div className="absolute bottom-20 w-[90%] bg-white/80 backdrop-blur rounded-2xl p-4 shadow-xl border border-gray-200 animate-pulse">
                    <div className="flex gap-3">
                        <div className="w-10 h-10 bg-waffle-500 rounded-lg flex items-center justify-center font-bold text-brand-dark">W</div>
                        <div>
                            <p className="text-xs font-bold text-gray-800">Waffle Nation</p>
                            <p className="text-xs text-gray-600">¡Estás cerca! Ven por tu 5º waffle gratis hoy.</p>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </SlideContainer>
    </div>
  );
};