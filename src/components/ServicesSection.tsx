import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  Users,
  GlobeLock,
  Briefcase,
  FileText,
  Award,
  Scale,
  ArrowRight,
  FileCode,
  Cpu,
  Coins,
  BookOpen,
  FileCheck,
  Car,
  Phone,
  MessageCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { SERVICES_DATA, RichService, BRAND_INFO } from '../data';
import ContactPopups from './ContactPopups';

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

interface ServicesSectionProps {
  showAllByDefault?: boolean;
}

export default function ServicesSection({ showAllByDefault = false }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'litigation' | 'corporate' | 'cyber-ip' | 'consultation'>('all');
  const [isExpanded, setIsExpanded] = useState(showAllByDefault);
  const [popupState, setPopupState] = useState<{ isOpen: boolean; type: 'call' | 'whatsapp' | null; contextName: string }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'litigation', label: 'Court Litigation' },
    { id: 'corporate', label: 'Corporate & Drafting' },
    { id: 'cyber-ip', label: 'Cyber & Intellectual Property' },
    { id: 'consultation', label: 'Legal Consultation' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(service => service.category === selectedCategory);

  // Limit initially to 6 services to keep the homepage clutter-free and clean.
  const displayedServices = (isExpanded || showAllByDefault) ? filteredServices : filteredServices.slice(0, 6);

  const handleCategoryChange = (catId: 'all' | 'litigation' | 'corporate' | 'cyber-ip' | 'consultation') => {
    setSelectedCategory(catId);
    setIsExpanded(showAllByDefault);
  };

  const openPopup = (type: 'call' | 'whatsapp', serviceTitle: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // Avoid triggering details navigation if clicking card buttons
    }
    setPopupState({
      isOpen: true,
      type,
      contextName: serviceTitle
    });
  };

  const handleCardClick = (serviceId: string) => {
    // Route to the separate page for this service
    window.location.hash = `#/services/${serviceId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 md:py-24 bg-[#FCFAF6] border-b border-[#b5945b]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            All-In-One Legal Solution
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Our Professional Specialities
          </h2>
          <p className="text-sm text-slate-500 font-sans max-w-lg mx-auto font-light">
            Comprehensive corporate advocacy, statutory registrations, tax representation, and court trial services structured for complete legal security.
          </p>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Filter Category Tabs */}
        <div id="service-category-tabs" className="flex flex-wrap justify-center items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id as any)}
              className={`cursor-pointer px-4 sm:px-5 py-2.5 rounded-full text-xs font-sans font-medium uppercase tracking-wider transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-[#b5945b] hover:text-slate-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid with Custom UI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedServices.map((service, idx) => {
              const IconComponent = iconMap[service.icon] || Scale;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.4) }}
                  key={service.id}
                  onClick={() => handleCardClick(service.id)}
                  id={`service-card-${service.id}`}
                  className="cursor-pointer bg-white border border-slate-150 rounded-3xl overflow-hidden hover:border-[#b5945b] transition-all flex flex-col justify-between group shadow-sm hover:shadow-lg h-full"
                >
                  {/* Top content area with generous padding */}
                  <div className="p-6 sm:p-7 space-y-5">
                    {/* Upper badge & icon row */}
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#F5F1E6]/80 flex items-center justify-center transition-colors group-hover:bg-[#F5F1E6]">
                        <IconComponent className="w-5.5 h-5.5 text-[#826639] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                      </div>
                      
                      <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100 uppercase tracking-wider px-3 py-1 rounded-full">
                        {service.badge || 'Practice'}
                      </span>
                    </div>

                    {/* Service title & tagline */}
                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-xl text-slate-900 group-hover:text-[#826639] transition-colors leading-tight">
                        <a href={`#/services/${service.id}`} onClick={(e) => e.stopPropagation()}>
                          {service.title}
                        </a>
                      </h3>
                      
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#826639] leading-relaxed">
                        {service.tagline}
                      </p>

                      <p className="text-sm text-slate-650 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Expand case file & Action Buttons block */}
                  <div className="bg-[#FAF8F5] border-t border-slate-100 p-5 sm:p-6 mt-auto space-y-4">
                    {/* View Details Link */}
                    <div className="flex items-center text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                      <span>EXPAND CASE FILE</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-[#826639] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>

                    {/* Custom 2-Button Interaction UI */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* Button 1: Direct Call Popup */}
                      <button
                        onClick={(e) => openPopup('call', service.title, e)}
                        className="cursor-pointer bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl py-2.5 px-3 flex items-center justify-center gap-1.5 text-[11px] font-sans font-bold text-slate-700 hover:text-slate-950 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#826639]" />
                        <span>Direct Call</span>
                      </button>

                      {/* Button 2: WhatsApp Popup */}
                      <button
                        onClick={(e) => openPopup('whatsapp', service.title, e)}
                        className="cursor-pointer bg-[#00A86B] hover:bg-[#00965E] rounded-xl py-2.5 px-3 flex items-center justify-center gap-1.5 text-[11px] font-sans font-bold text-white transition-all shadow-sm shadow-emerald-500/10"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Expand / Collapse Button Panel */}
        {!showAllByDefault && filteredServices.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="cursor-pointer group inline-flex items-center gap-2.5 border border-[#b5945b]/45 bg-white hover:bg-slate-950 hover:text-white transition-all text-slate-950 font-sans text-xs font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full shadow-md hover:shadow-xl hover:border-slate-950 -translate-y-0 hover:-translate-y-0.5 active:scale-95"
            >
              {isExpanded ? (
                <>
                  <span>Show Fewer Services</span>
                  <ChevronUp className="w-4 h-4 text-[#826639] group-hover:text-white transition-transform" />
                </>
              ) : (
                <>
                  <span>View All Services ({filteredServices.length})</span>
                  <ChevronDown className="w-4 h-4 text-[#826639] group-hover:text-white transition-transform" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Quick Help Callout inside Services section */}
        <div className="mt-14 p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-bold">Unsure which category your legal case belongs to?</h4>
            <p className="text-xs text-slate-350 font-sans">Connect with our support desks. We categorize your dispute and draft notices with premium priority.</p>
          </div>
          <button
            onClick={() => setPopupState({ isOpen: true, type: 'whatsapp', contextName: 'All in One Legal Solution Desk' })}
            className="w-full sm:w-auto text-center shrink-0 cursor-pointer bg-[#b5945b] hover:bg-[#826639] text-white text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded transition-colors flex items-center justify-center gap-2 shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-white text-[#b5945b]" />
            <span>Consult Dispatch Desk</span>
          </button>
        </div>
      </div>

      {/* Render Dynamic Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </section>
  );
}
