import React from 'react';
import { SlideProps } from '../../types';
import { SlideContainer, Heading, Text } from '../UI';
import { MessageCircle, Heart, Send, CheckCircle } from 'lucide-react';

export const SocialCMSlide: React.FC<SlideProps> = ({ isActive }) => {
  return (
    <div className={`relative w-full min-h-screen md:absolute md:inset-0 bg-white transition-opacity duration-1000 ${isActive ? 'md:opacity-100 md:z-10' : 'md:opacity-0 md:z-0'}`}>
      <SlideContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          
          {/* Left: Explanation */}
          <div className={`transition-all duration-700 ${isActive ? 'translate-x-0 opacity-100' : 'md:-translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
            <div className="flex items-center gap-2 mb-4 text-pink-600 font-bold uppercase tracking-wider text-sm">
              <MessageCircle size={16} /> Pilar 1: La Voz Digital
            </div>
            <Heading dark className="text-4xl lg:text-5xl">COMMUNITY MANAGEMENT</Heading>
            <Text dark className="text-gray-600 mb-6">
              No es solo publicar fotos bonitas. Es gestionar la reputación de la marca y crear una relación real con los clientes.
            </Text>

            <div className="space-y-6">
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0 font-bold">1</div>
                    <div>
                        <h4 className="font-bold text-gray-900">Publicación Constante</h4>
                        <p className="text-sm text-gray-500">Ejecución del calendario de contenidos (Reels, Stories, Posts) en los mejores horarios.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 font-bold">2</div>
                    <div>
                        <h4 className="font-bold text-gray-900">Respuesta Activa (SLA)</h4>
                        <p className="text-sm text-gray-500">Respondemos dudas, comentarios y DMs. Convertimos preguntas en visitas.</p>
                    </div>
                </div>
                 <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold">3</div>
                    <div>
                        <h4 className="font-bold text-gray-900">Humanización</h4>
                        <p className="text-sm text-gray-500">Interactuamos con otras cuentas locales e influencers para hacer ruido.</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Right: Visual Mockup of Interaction */}
          <div className={`relative transition-all duration-700 delay-300 ${isActive ? 'translate-x-0 opacity-100' : 'md:translate-x-10 md:opacity-0 translate-x-0 opacity-100'}`}>
             <div className="w-[320px] mx-auto bg-gray-50 rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
                {/* Header */}
                <div className="bg-white p-4 border-b flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-waffle-500"></div>
                    <span className="font-bold text-sm text-gray-800">wafflenation.mx</span>
                </div>
                {/* Content Area */}
                <div className="p-4 space-y-4 h-[300px] overflow-hidden relative">
                    {/* User Comment */}
                    <div className="flex gap-3 items-start animate-float" style={{animationDuration: '4s'}}>
                        <div className="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-xs text-gray-600">
                            <p>¡Se ven deliciosos! 🤤 ¿Tienen certificación Kosher?</p>
                        </div>
                    </div>

                    {/* Brand Reply */}
                    <div className="flex gap-3 items-start justify-end animate-float" style={{animationDuration: '4s', animationDelay: '1s'}}>
                         <div className="bg-waffle-100 p-3 rounded-2xl rounded-tr-none text-xs text-gray-800">
                            <p>¡Hola! Claro que sí ✨ Contamos con certificación KMD. ¡Te esperamos en nuestra isla para probarlos! 🧇</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-waffle-500 shrink-0 flex items-center justify-center text-white text-[10px]">WN</div>
                    </div>
                    
                    {/* User Reply */}
                    <div className="flex gap-3 items-start animate-float" style={{animationDuration: '4s', animationDelay: '2s'}}>
                        <div className="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-xs text-gray-600">
                             <p>Perfecto, voy hoy mismo con mis amigas. 😍</p>
                        </div>
                    </div>

                    {/* Notification Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 bg-gray-900 text-white p-3 rounded-xl flex items-center gap-3 shadow-lg transform translate-y-2 opacity-90">
                        <CheckCircle size={16} className="text-green-400" />
                        <span className="text-xs font-bold">Cliente potencial atendido</span>
                    </div>
                </div>
                
                {/* Footer Inputs */}
                <div className="bg-white p-3 border-t flex justify-between text-gray-400">
                    <Heart size={20} />
                    <MessageCircle size={20} />
                    <Send size={20} />
                </div>
             </div>
             
             {/* Decorative Elements */}
             <div className="absolute -z-10 top-10 right-0 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50"></div>
             <div className="absolute -z-10 bottom-10 left-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
          </div>

        </div>
      </SlideContainer>
    </div>
  );
};