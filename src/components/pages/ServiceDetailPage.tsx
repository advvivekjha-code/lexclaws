import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, RichService, BRAND_INFO } from '../../data';
import {
  ChevronDown,
  ShieldAlert,
  Users,
  GlobeLock,
  Briefcase,
  FileText,
  Award,
  Scale,
  FileCode,
  Cpu,
  Coins,
  BookOpen,
  FileCheck,
  Car,
  ArrowLeft,
  Phone,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import ContactPopups from '../ContactPopups';
import { useSeo } from '../../hooks/useSeo';

// Fast Lucide Icon Resolver
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldAlert,
  Users,
  GlobeLock,
  Briefcase,
  FileText,
  Award,
  Scale,
  FileCode,
  Cpu,
  Coins,
  BookOpen,
  FileCheck,
  Car
};

export default function ServiceDetailPage() {
  // Phones start with every section closed; wide screens show them all.
  const [wide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  const [service, setService] = useState<RichService | null>(null);
  const [popupState, setPopupState] = useState<{ isOpen: boolean; type: 'call' | 'whatsapp' | null; contextName: string }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  // Track the URL hash change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash; // e.g. "#/services/trademark"
      const segments = hash.split('/');
      const serviceId = segments[segments.length - 1];
      
      const foundService = SERVICES_DATA.find(s => s.id === serviceId);
      if (foundService) {
        setService(foundService);
      } else {
        setService(null);
      }
    };

    handleHashChange(); // on mount
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useSeo({
    title: service ? `${service.title} | Lex Claws` : 'Service Not Found | Lex Claws',
    description: service?.description || 'Legal services from Lex Claws.',
  });

  if (!service) {
    return (
      <div className="pt-20 pb-10 lg:pt-40 lg:pb-28 bg-[#FCFAF6] min-h-screen flex flex-col items-center justify-center text-center px-4">
        <AlertCircle className="w-14 h-14 text-amber-600 mb-4 animate-pulse" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Service not found</h2>
        <p className="text-sm text-slate-500 font-sans max-w-sm mt-1 mb-6">
          This page does not exist or has moved.
        </p>
        <button
          onClick={() => { window.location.hash = '#/services'; }}
          className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold py-3 px-5 rounded-lg transition-colors"
        >
          View All Services
        </button>
      </div>
    );
  }

  const IconComponent = iconMap[service.icon] || Scale;

  const openPopup = (type: 'call' | 'whatsapp') => {
    setPopupState({
      isOpen: true,
      type,
      contextName: service.title
    });
  };

  return (
    <div className="pt-20 pb-10 lg:pt-40 lg:pb-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 lg:space-y-10">
        
        {/* Back Link */}
        <div>
          <button
            onClick={() => { window.location.hash = '#/services'; }}
            className="cursor-pointer group flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#826639] font-semibold transition-colors "
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>All services</span>
          </button>
        </div>

        {/* Service Title Card Block */}
        <div className="lg:bg-white lg:border border-slate-150 rounded-3xl lg:p-10 lg:shadow-sm space-y-4 lg:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex gap-4.5 items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#F5F1E6] flex items-center justify-center shrink-0">
                <IconComponent className="w-7 h-7 text-[#826639]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  {service.badge}
                </span>
                <h1 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight">
                  {service.title}
                </h1>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="hidden lg:flex gap-2 shrink-0">
              <button
                onClick={() => openPopup('call')}
                className="cursor-pointer bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl py-2.5 px-4 flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-slate-700 hover:text-slate-950 transition-colors w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 text-[#826639]" />
                <span>Call us</span>
              </button>

              <button
                onClick={() => openPopup('whatsapp')}
                className="cursor-pointer bg-[#2F6B55] hover:bg-[#265745] rounded-xl py-2.5 px-4 flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white transition-all shadow-sm w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 " />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 lg:border-t border-slate-100 lg:pt-6">
            <p className="text-base font-semibold text-[#826639]">
              {service.tagline}
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>

        {/* Dynamic Detail Content Panels */}
        <div className="space-y-2.5 lg:space-y-8">
          {service.sections.map((sec, sIdx) => (
            <details
              key={`${service.id}-${sIdx}`}
              open={wide}
              className="group bg-white border border-slate-150 rounded-2xl lg:rounded-3xl px-4 sm:px-6 lg:p-9 lg:shadow-sm"
            >
              <summary className="flex items-center gap-3 py-4 lg:pt-0 lg:pb-3 lg:border-b border-slate-100 cursor-pointer lg:pointer-events-none list-none [&::-webkit-details-marker]:hidden">
                <h2 className="flex-1 font-serif font-bold text-base lg:text-2xl leading-snug text-slate-900">{sec.title}</h2>
                <ChevronDown aria-hidden="true" className="lg:hidden w-5 h-5 shrink-0 text-[#826639] transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <div className="pb-5 lg:pb-0 lg:pt-4">

              {/* Text Blocks */}
              {sec.type === 'text' && sec.content && (
                <p className="text-sm text-slate-600 leading-relaxed sm:leading-relaxed font-sans font-normal tracking-wide">
                  {sec.content as string}
                </p>
              )}

              {/* Lists Blocks */}
              {sec.type === 'list' && Array.isArray(sec.content) && (
                <ul className="space-y-3 pl-1">
                  {(sec.content as string[]).map((li, lIdx) => (
                    <li key={lIdx} className="flex gap-3 items-start text-sm text-slate-650 leading-relaxed sm:leading-relaxed font-sans font-normal tracking-wide">
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Steps Blocks */}
              {sec.type === 'steps' && Array.isArray(sec.content) && (
                <div className="space-y-4 pt-1">
                  {(sec.content as string[]).map((step, stIdx) => {
                    const [stepTitle, stepText] = step.split(' — ');
                    return (
                      <div key={stIdx} className="flex gap-4.5 items-start">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F5F1E6] border border-[#b5945b]/30 flex items-center justify-center text-xs font-bold text-[#826639] shrink-0 mt-0.5">
                          {stIdx + 1}
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="font-serif font-bold text-sm sm:text-base text-slate-900">{stepTitle}</h4>
                          {stepText && (
                            <p className="text-sm text-slate-600 font-sans font-normal leading-relaxed sm:leading-relaxed tracking-wide">{stepText}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tabular Data Grid Block */}
              {sec.type === 'table' && sec.tableData && (
                <div className="overflow-x-auto rounded-2xl border border-slate-150">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white text-xs">
                        {sec.tableData.headers.map((th, hIdx) => (
                          <th key={hIdx} className="py-3 px-4 font-bold border-r border-slate-800 last:border-0">{th}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.tableData.rows.map((row, rIdx) => (
                        <tr 
                          key={rIdx} 
                          className={`hover:bg-slate-50/50 transition-colors ${
                            rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]/30'
                          }`}
                        >
                          {row.map((td, dIdx) => (
                            <td key={dIdx} className="py-3 px-4 border-t border-slate-150 border-r border-slate-150 last:border-r-0 text-slate-650 leading-relaxed sm:leading-relaxed font-sans font-normal tracking-wide">{td}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              </div>
            </details>
          ))}
        </div>

        <p className="text-sm text-slate-500">
          Fees, forms and dates change. This page was last reviewed in December 2026, so please confirm the current position before you file.
        </p>

        {/* Footer help card */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif font-bold text-lg">Need help with {service.title}?</h4>
            <p className="text-sm text-slate-300 font-sans">Ask us about documents, fees and timelines.</p>
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => openPopup('call')}
              className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white rounded-xl py-3 px-4 text-xs font-bold font-sans transition-all flex items-center justify-center gap-1.5 w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-[#b5945b]" />
              <span>Call us</span>
            </button>
            
            <button
              onClick={() => openPopup('whatsapp')}
              className="cursor-pointer bg-[#2F6B55] hover:bg-[#265745] text-white rounded-xl py-3 px-4 text-xs font-bold font-sans transition-all flex items-center justify-center gap-1.5 w-full sm:w-auto shadow-md"
            >
              <MessageCircle className="w-4 h-4 " />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

      </div>

      {/* Render Dynamic Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </div>
  );
}
