import React, { useEffect, useRef } from 'react';
import { Phone, X, AlertCircle, MessageCircle, Clock, Calendar } from 'lucide-react';
import { BRAND_INFO } from '../data';

interface ContactPopupsProps {
  isOpen: boolean;
  type: 'call' | 'whatsapp' | null;
  contextName: string;
  customMessage?: string;
  onClose: () => void;
}

export default function ContactPopups({ isOpen, type, contextName, customMessage, onClose }: ContactPopupsProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // While open: lock page scroll, keep keyboard focus inside, close on Escape,
  // and hand focus back to the button that opened the dialog.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button');
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  if (!isOpen || !type) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const formattedContext = contextName.toUpperCase();
  const prePopulatedQuery = customMessage || `Hello Lex Claws Advocates, I am seeking legal representation regarding: 'Services Inquiry for: ${contextName}'. Please connect me to a senior advocate.`;

  const handleProceedWhatsApp = () => {
    const encodedText = encodeURIComponent(prePopulatedQuery);
    const whatsappUrl = `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={type === 'whatsapp' ? 'Contact us on WhatsApp' : 'Call us'}
      tabIndex={-1}
      onClick={handleOverlayClick}
      className="outline-none overflow-y-auto fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
    >
      {type === 'whatsapp' ? (
        /* WHATSAPP POPUP - Matches Mockup Exactly */
        <div 
          className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-150 shadow-2xl p-6 sm:p-8 md:p-9 text-slate-800 animate-scale-in"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon Header block */}
          <div className="flex flex-col items-center text-center mt-2">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 mb-6">
              <MessageCircle className="w-8 h-8 fill-emerald-500 text-emerald-500" style={{ stroke: 'none' }} />
            </div>

            <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900 tracking-tight leading-snug">
              WhatsApp Senior Counsel Desk
            </h3>
            
            <p className="mt-1.5 text-[10px] sm:text-xs font-mono font-semibold tracking-wider text-[#826639] uppercase">
              CONTEXT: SERVICES INQUIRY FOR: {formattedContext}
            </p>
          </div>

          {/* Intake query container */}
          <div className="mt-7">
            <p className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mb-2">
              PRE-POPULATED INTAKE QUERY
            </p>
            <div className="bg-[#FAF8F5] border border-slate-200/60 rounded-2xl p-4.5 text-sm text-slate-700 font-serif italic leading-relaxed">
              "{prePopulatedQuery}"
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              onClick={onClose}
              className="cursor-pointer border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-bold uppercase tracking-wider py-3.5 px-5 rounded-xl text-center transition-colors font-sans"
            >
              Cancel Action
            </button>
            <button
              onClick={handleProceedWhatsApp}
              className="cursor-pointer bg-[#00A86B] hover:bg-[#00965E] text-white text-xs font-bold uppercase tracking-wider py-3.5 px-5 rounded-xl text-center transition-all shadow-md hover:shadow-emerald-500/10 hover:shadow-lg font-sans"
            >
              PROCEED TO WHATSAPP
            </button>
          </div>
        </div>
      ) : (
        /* DIRECT CALL POPUP */
        <div 
          className="relative w-full max-w-md bg-white rounded-3xl border border-slate-150 shadow-2xl p-6 sm:p-8 text-slate-800 animate-scale-in"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Icon Header block */}
          <div className="flex flex-col items-center text-center mt-2">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#b5945b]/20 flex items-center justify-center text-[#826639] mb-5">
              <Phone className="w-7 h-7" />
            </div>

            <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
              Direct Legal Hotline
            </h3>
            
            <p className="mt-1 text-[10px] sm:text-xs font-mono tracking-wider text-slate-400 uppercase">
              LEX CLAWS LEGAL DISPATCH DESK
            </p>
          </div>

          {/* Center Call Details */}
          <div className="mt-6 text-center space-y-4">
            <div className="bg-[#FAF8F5] py-4 px-5 rounded-2xl border border-slate-150">
              <p className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mb-1">
                SENIOR DISPATCH DESK
              </p>
              <a 
                href={`tel:${BRAND_INFO.phone}`}
                className="font-serif font-bold text-2xl sm:text-3xl text-[#826639] hover:underline hover:text-slate-900 block"
              >
                {BRAND_INFO.phone}
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-sans">
              <Clock className="w-4 h-4 text-[#826639]" />
              <span>Working Hours: <strong className="text-slate-800">{BRAND_INFO.hours}</strong></span>
            </div>
            
            <p className="text-[11px] leading-relaxed text-slate-400 font-light px-4">
              Clicking the button or number above will open your device dialer directly to connect with our administrative coordinator.
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={onClose}
              className="cursor-pointer border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-bold uppercase tracking-wider py-3.5 px-5 rounded-xl text-center transition-colors font-sans"
            >
              Cancel Action
            </button>
            <a
              href={`tel:${BRAND_INFO.phone}`}
              onClick={onClose}
              className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-3.5 px-5 rounded-xl text-center transition-all shadow-md font-sans block"
            >
              PLACE VOICE CALL
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
