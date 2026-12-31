import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data';

// Phones and tablets get a call/WhatsApp bar within thumb reach; larger screens
// get a single floating WhatsApp button.
export default function FloatingAssistant() {
  return (
    <>
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-slate-200 bg-white/95 backdrop-blur px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a href={`tel:${BRAND_INFO.phone}`} className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-base font-semibold text-slate-800">
          <Phone aria-hidden="true" className="w-5 h-5 text-[#826639]" />
          Call
        </a>
        <a href={BRAND_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#2F6B55] py-3 text-base font-semibold text-white">
          <MessageCircle aria-hidden="true" className="w-5 h-5" />
          WhatsApp
        </a>
      </div>

      <a
        href={BRAND_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 w-14 h-14 items-center justify-center rounded-full bg-[#2F6B55] hover:bg-[#265745] text-white shadow-xl transition-transform duration-300 hover:scale-105"
      >
        <MessageCircle aria-hidden="true" className="w-6 h-6" />
      </a>
    </>
  );
}
