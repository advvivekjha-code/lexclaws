import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data';

export default function FloatingAssistant() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5 font-sans">
      {/* WHATSAPP FAB ONLY */}
      <a
        href={BRAND_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="group cursor-pointer p-4 rounded-full bg-[#00A86B] hover:bg-[#00965E] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105"
        aria-label="Connect on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
        
        {/* Tooltip */}
        <span className="absolute right-14 bg-slate-900 text-white font-sans text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none border border-slate-800">
          WhatsApp Counsel
        </span>
      </a>
    </div>
  );
}
