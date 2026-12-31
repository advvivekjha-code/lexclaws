import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, RichService, BRAND_INFO } from '../../data';
import {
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
      <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen flex flex-col items-center justify-center text-center px-4">
        <AlertCircle className="w-14 h-14 text-amber-600 mb-4 animate-pulse" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Practice Area Not Found</h2>
        <p className="text-sm text-slate-500 font-sans max-w-sm mt-1 mb-6 font-light">
          The requested service page does not exist or has been relocated within our registry.
        </p>
        <button
          onClick={() => { window.location.hash = '#/services'; }}
          className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-lg transition-colors"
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
    <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Back Link */}
        <div>
          <button
            onClick={() => { window.location.hash = '#/services'; }}
            className="cursor-pointer group flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#826639] font-semibold transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Services</span>
          </button>
        </div>

        {/* Service Title Card Block */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex gap-4.5 items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#F5F1E6] flex items-center justify-center shrink-0">
                <IconComponent className="w-7 h-7 text-[#826639]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono tracking-widest font-semibold text-slate-400 bg-slate-100 uppercase px-2.5 py-0.5 rounded-full">
                  {service.badge}
                </span>
                <h1 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight">
                  {service.title}
                </h1>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <button
                onClick={() => openPopup('call')}
                className="cursor-pointer bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl py-2.5 px-4 flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-slate-700 hover:text-slate-950 transition-colors w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 text-[#826639]" />
                <span>Call Registry</span>
              </button>

              <button
                onClick={() => openPopup('whatsapp')}
                className="cursor-pointer bg-[#00A86B] hover:bg-[#00965E] rounded-xl py-2.5 px-4 flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white transition-all shadow-sm w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
                <span>WhatsApp Intake</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-6">
            <p className="text-sm font-mono font-bold uppercase tracking-wider text-[#826639]">
              {service.tagline}
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide">
              {service.description}
            </p>
          </div>
        </div>

        {/* Dynamic Detail Content Panels */}
        <div className="space-y-8">
          {service.sections.map((sec, sIdx) => (
            <div
              key={sIdx}
              className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-8 md:p-9 shadow-sm space-y-4"
            >
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
                <span className="w-1.5 h-6 bg-[#b5945b] rounded-full" />
                {sec.title}
              </h3>

              {/* Text Blocks */}
              {sec.type === 'text' && sec.content && (
                <p className="text-sm text-slate-600 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide">
                  {sec.content as string}
                </p>
              )}

              {/* Lists Blocks */}
              {sec.type === 'list' && Array.isArray(sec.content) && (
                <ul className="space-y-3 pl-1">
                  {(sec.content as string[]).map((li, lIdx) => (
                    <li key={lIdx} className="flex gap-3 items-start text-sm text-slate-650 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide">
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
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F5F1E6] border border-[#b5945b]/30 flex items-center justify-center font-mono text-xs font-bold text-[#826639] shrink-0 mt-0.5">
                          {stIdx + 1}
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="font-serif font-bold text-sm sm:text-base text-slate-900">{stepTitle}</h4>
                          {stepText && (
                            <p className="text-sm text-slate-600 font-sans font-normal leading-relaxed sm:leading-loose tracking-wide">{stepText}</p>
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
                      <tr className="bg-slate-900 text-white font-mono uppercase tracking-wider text-[10px]">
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
                            <td key={dIdx} className="py-3 px-4 border-t border-slate-150 border-r border-slate-150 last:border-r-0 text-slate-650 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide">{td}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer help card */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif font-bold text-lg">Ready to file your {service.title}?</h4>
            <p className="text-xs text-slate-400 font-sans font-light">Get custom consultation from our senior attorneys directly on WhatsApp or voice call.</p>
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => openPopup('call')}
              className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white rounded-xl py-3 px-4 text-xs font-bold uppercase tracking-wider font-sans transition-all flex items-center justify-center gap-1.5 w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-[#b5945b]" />
              <span>Direct Call</span>
            </button>
            
            <button
              onClick={() => openPopup('whatsapp')}
              className="cursor-pointer bg-[#00A86B] hover:bg-[#00965E] text-white rounded-xl py-3 px-4 text-xs font-bold uppercase tracking-wider font-sans transition-all flex items-center justify-center gap-1.5 w-full sm:w-auto shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
              <span>WhatsApp Connect</span>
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
