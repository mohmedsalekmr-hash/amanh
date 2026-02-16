import React from 'react';
import { UserRole } from '../types';
import { ShieldCheck, Store, User } from 'lucide-react';
import { Button } from '../components/Button';

interface WelcomeScreenProps {
  onSelectRole: (role: UserRole) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectRole }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-amanah-500 to-amanah-700 text-white relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
         <svg width="100%" height="100%">
            <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
         </svg>
      </div>

      <div className="z-10 flex flex-col items-center w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="bg-white/20 p-6 rounded-3xl backdrop-blur-lg inline-flex mb-4 shadow-2xl">
            <ShieldCheck size={64} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Amanah</h1>
          <p className="text-amanah-100 text-lg max-w-xs mx-auto leading-relaxed">
            Digital trust system. <br/> Fair. Clear. Safe.
          </p>
        </div>

        <div className="w-full space-y-4">
          <p className="text-center text-sm font-medium text-amanah-200 uppercase tracking-widest mb-6">Select Identity</p>
          
          <button 
            onClick={() => onSelectRole(UserRole.CUSTOMER)}
            className="w-full bg-white text-amanah-800 p-5 rounded-2xl flex items-center gap-4 hover:bg-amanah-50 transition-colors shadow-lg group"
          >
            <div className="bg-amanah-100 p-3 rounded-xl text-amanah-600 group-hover:scale-110 transition-transform">
              <User size={24} />
            </div>
            <div className="text-left">
              <span className="block font-bold text-lg">Customer</span>
              <span className="text-sm text-slate-500">I want to manage my debt</span>
            </div>
          </button>

          <button 
            onClick={() => onSelectRole(UserRole.SHOP_OWNER)}
            className="w-full bg-amanah-800/50 backdrop-blur-sm border border-amanah-400/30 text-white p-5 rounded-2xl flex items-center gap-4 hover:bg-amanah-800/70 transition-colors"
          >
            <div className="bg-white/10 p-3 rounded-xl text-white">
              <Store size={24} />
            </div>
            <div className="text-left">
              <span className="block font-bold text-lg">Shop Owner</span>
              <span className="text-sm text-amanah-200">I want to record transactions</span>
            </div>
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-xs text-amanah-200 opacity-60">
        v1.0.0 Prototype
      </div>
    </div>
  );
};