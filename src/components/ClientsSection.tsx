import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building, 
  ShieldCheck, 
  Zap, 
  Globe, 
  HeartHandshake, 
  Briefcase, 
  ChevronRight, 
  MessageSquare, 
  Scale, 
  Sparkles,
  Phone
} from 'lucide-react';
import ContactPopups from './ContactPopups';

interface ClientSegment {
  id: string;
  name: string;
  description: string;
  stat: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
}

const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    id: 'startups',
    name: 'Tech Startups & LLPs',
    description: 'Specialized corporate setups, shareholder agreements, seed capital compliance, and proprietary software copyright filings.',
    stat: '1,200+ Incorporated',
    icon: Zap,
    tags: ['MCA Filings', 'LLP Agreements', 'DIPP Recognition']
  },
  {
    id: 'ecommerce',
    name: 'eCommerce & Direct-to-Consumer Brands',
    description: 'Active brand monitoring registries, trademark registrations, fake seller takedowns, and digital payment legal audits.',
    stat: '4,500+ Marks Protected',
    icon: ShieldCheck,
    tags: ['IP Protection', 'Infringement Notices', 'T&C Drafting']
  },
  {
    id: 'exporters',
    name: 'Exporters & Cross-Border Firms',
    description: 'Global patent filings via PCT, international trademark filing, foreign remittance regulatory filings, and tax credit bookkeeping.',
    stat: '350+ Global Clients',
    icon: Globe,
    tags: ['WIPO Filings', 'FEMA Advisory', 'GST Refund']
  },
  {
    id: 'retail',
    name: 'Retail & Multi-Store Enterprises',
    description: 'Periodic GST filings, books of accounts, Shops & Establishment licenses, and commercial lease drafting.',
    stat: '₹120Cr+ Tax Managed',
    icon: Building,
    tags: ['GST Compliance', 'Tax Audits', 'Lease Agreements']
  },
  {
    id: 'creative',
    name: 'Creative Agencies & Media Houses',
    description: 'Literary and cinematographic copyright registrations, license contracts, licensing agreements, and trademark objection defense.',
    stat: '8,000+ Creative Assets',
    icon: HeartHandshake,
    tags: ['Copyrights', 'Artist Contracts', 'Objections Reply']
  },
  {
    id: 'manufacturers',
    name: 'Industrial & Manufacturing Units',
    description: 'Pollution control clearances, labor laws advising, secretarial reporting audits, and statutory registration renewals.',
    stat: '180+ Industrial Plants',
    icon: Briefcase,
    tags: ['Environment NOCs', 'Labor Law', 'Secretarial Audits']
  }
];

export default function ClientsSection() {
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const [popupState, setPopupState] = useState<{
    isOpen: boolean;
    type: 'call' | 'whatsapp' | null;
    contextName: string;
    customMessage?: string;
  }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  const triggerIntake = (type: 'call' | 'whatsapp', segmentName: string) => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `Corporate Counsel for ${segmentName}`
    });
  };

  const triggerGeneralCTA = (type: 'call' | 'whatsapp') => {
    setPopupState({
      isOpen: true,
      type,
      contextName: 'Corporate Compliance Retainer Assessment'
    });
  };

  return (
    <section id="clients" className="py-20 md:py-28 bg-white border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Corporate Trust
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-950 tracking-tight">
            Trusted by Creators, Startups & Global Enterprises
          </h2>
          <div className="w-16 h-[2px] bg-[#b5945b] mx-auto mt-4"></div>
          <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed sm:leading-loose tracking-wide max-w-2xl mx-auto">
            From single-member startups to high-volume cross-border exporters, we manage compliance filings, statutory registrations, and IP safeguards.
          </p>
        </div>

        {/* Client Segments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLIENT_SEGMENTS.map((segment, idx) => {
            const Icon = segment.icon;
            const isHovered = activeSegment === segment.id;
            return (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onMouseEnter={() => setActiveSegment(segment.id)}
                onMouseLeave={() => setActiveSegment(null)}
                onClick={() => triggerIntake('whatsapp', segment.name)}
                id={`client-card-${segment.id}`}
                className={`relative p-6 bg-[#FCFAF6] border rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[280px] ${
                  isHovered
                    ? 'border-[#b5945b] bg-white shadow-xl -translate-y-1'
                    : 'border-slate-150 shadow-sm'
                }`}
              >
                {/* Visual Segment Header */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isHovered ? 'bg-[#826639] text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#826639] bg-[#b5945b]/10 py-1 px-3 rounded-full">
                      {segment.stat}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-slate-950 leading-tight">
                    {segment.name}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed sm:leading-loose tracking-wide mt-2.5">
                    {segment.description}
                  </p>
                </div>

                {/* Tags and Action trigger */}
                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {segment.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-sans font-medium bg-slate-100 text-slate-700 rounded px-2 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center text-xs font-semibold uppercase tracking-wider text-[#826639] group-hover:text-slate-950 transition-colors">
                    <span>Connect Corporate Counsel</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean, Elegant, Minimalist Thin CTA Strip with proper 6D compliance details */}
        <div className="mt-20 bg-slate-950 text-white rounded-2xl border border-[#b5945b]/25 relative overflow-hidden shadow-xl p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Ambient Gold Ornaments */}
          <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-[#b5945b]/5 blur-[80px] pointer-events-none"></div>
          <div className="absolute left-0 bottom-0 w-64 h-64 rounded-full bg-[#826639]/5 blur-[80px] pointer-events-none"></div>

          {/* Typography & Copy */}
          <div className="relative z-10 max-w-2xl text-center lg:text-left space-y-3">
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-[#b5945b] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#b5945b]">
                Modular Corporate Retainers
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-white leading-tight">
              Design a Proper 6-Dimension Compliance Framework
            </h3>
            <p className="text-xs sm:text-sm text-slate-350 leading-relaxed font-sans tracking-wide">
              Secure dedicated counsel for Books of Accounts, periodic GST filings, active Trademark protection registry, ROC secretarial governance, and TDS compliance starting immediately.
            </p>
          </div>

          {/* Quick High-Contrast Actions */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto sm:justify-center shrink-0">
            <button
              onClick={() => triggerGeneralCTA('whatsapp')}
              className="cursor-pointer w-full sm:w-auto text-[11px] font-bold uppercase tracking-widest bg-[#00A86B] hover:bg-[#00965E] text-white py-3.5 px-6 rounded-xl text-center flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
              WhatsApp Retainer Consultation
            </button>
            
            <button
              onClick={() => triggerGeneralCTA('call')}
              className="cursor-pointer w-full sm:w-auto text-[11px] font-bold uppercase tracking-widest bg-transparent hover:bg-white/10 text-white border border-slate-700 hover:border-slate-500 py-3.5 px-6 rounded-xl text-center flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 text-[#b5945b]" />
              Book Call Assessment
            </button>
          </div>

        </div>

      </div>

      {/* Render Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        customMessage={popupState.customMessage}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </section>
  );
}
