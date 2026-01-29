import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export const SlideContainer: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`w-full min-h-[100dvh] md:min-h-0 md:h-full flex flex-col justify-center items-center px-6 py-24 md:py-0 md:px-16 max-w-7xl mx-auto relative z-10 shrink-0 ${className}`}>
    {children}
  </div>
);

export const NavButton: React.FC<{ onClick: () => void; direction: 'prev' | 'next'; dark?: boolean }> = ({ onClick, direction, dark }) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95 border border-2 backdrop-blur-sm ${
      dark 
        ? 'border-brand-dark/20 text-brand-dark hover:bg-brand-dark hover:text-white' 
        : 'border-white/30 text-white hover:bg-white hover:text-brand-dark'
    }`}
  >
    {direction === 'prev' ? <ArrowLeft size={24} strokeWidth={3} /> : <ArrowRight size={24} strokeWidth={3} />}
  </button>
);

export const Heading: React.FC<{ children: React.ReactNode; dark?: boolean; className?: string }> = ({ children, dark, className = '' }) => (
  <h1 className={`text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight tracking-tight ${dark ? 'text-brand-dark' : 'text-brand-light'} ${className}`}>
    {children}
  </h1>
);

export const Text: React.FC<{ children: React.ReactNode; dark?: boolean; className?: string }> = ({ children, dark, className = '' }) => (
  <p className={`text-lg md:text-xl font-medium leading-relaxed mb-4 max-w-2xl ${dark ? 'text-gray-600' : 'text-gray-300'} ${className}`}>
    {children}
  </p>
);

export const Card: React.FC<{ title: string; desc: string; icon?: React.ReactNode }> = ({ title, desc, icon }) => (
  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:transform hover:-translate-y-1">
    {icon && <div className="text-waffle-500 mb-4">{icon}</div>}
    <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
    <p className="text-gray-400 text-sm font-medium">{desc}</p>
  </div>
);