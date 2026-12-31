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
import SectionHeading from './SectionHeading';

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
    { id: 'litigation', label: 'Court & Challan' },
    { id: 'corporate', label: 'Business & Tax' },
    { id: 'cyber-ip', label: 'Trademark, Copyright & Patent' }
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
    <section id="services" className="py-6 lg:py-24 bg-[#FCFAF6] border-b border-[#b5945b]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {!showAllByDefault && (
          <SectionHeading
            label="Our services"
            title="Registrations, tax and court work"
            intro="Open a service to see the process, documents, government fees and usual timelines."
          />
        )}

        {/* Filter Category Tabs */}
        <div id="service-category-tabs" className="flex overflow-x-auto [scrollbar-width:none] -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:flex-wrap [&>button]:shrink-0 items-center gap-2 mb-5 lg:mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id as any)}
              className={`cursor-pointer px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {displayedServices.map((service, idx) => {
              const IconComponent = iconMap[service.icon] || Scale;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.08 }}
                  key={service.id}
                  onClick={() => handleCardClick(service.id)}
                  id={`service-card-${service.id}`}
                  className="cursor-pointer bg-white border border-slate-150 rounded-2xl overflow-hidden hover:border-[#b5945b] transition-all flex flex-col justify-between group shadow-sm hover:shadow-lg h-full"
                >
                  {/* Top content area with generous padding */}
                  <div className="p-4 sm:p-7 flex items-center gap-4 sm:block sm:space-y-5">
                    {/* Upper badge & icon row */}
                    <div className="flex items-center justify-between shrink-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#F5F1E6]/80 flex items-center justify-center transition-colors group-hover:bg-[#F5F1E6]">
                        <IconComponent className="w-5.5 h-5.5 text-[#826639] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
                      </div>
                      
                      <span className="hidden sm:inline text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                        {service.badge || 'Practice'}
                      </span>
                    </div>

                    {/* Service title & tagline */}
                    <div className="space-y-1 sm:space-y-2 min-w-0 flex-1">
                      <h3 className="font-serif font-bold text-lg sm:text-xl text-slate-900 group-hover:text-[#826639] transition-colors leading-tight">
                        <a href={`#/services/${service.id}`} onClick={(e) => e.stopPropagation()}>
                          {service.title}
                        </a>
                      </h3>
                      
                      <p className="text-sm text-slate-600 sm:text-[#826639] leading-snug sm:leading-relaxed">
                        {service.tagline}
                      </p>

                      <p className="hidden sm:[display:-webkit-box] text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                    <ArrowRight aria-hidden="true" className="sm:hidden w-4 h-4 shrink-0 text-[#826639]" />
                  </div>

                  {/* Expand case file & Action Buttons block */}
                  <div className="hidden sm:block bg-[#FAF8F5] border-t border-slate-100 p-6 mt-auto space-y-4">
                    {/* View Details Link */}
                    <div className="flex items-center text-sm font-semibold text-[#826639]">
                      <span>View process and fees</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-[#826639] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>

                    {/* Custom 2-Button Interaction UI */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* Button 1: Direct Call Popup */}
                      <button
                        onClick={(e) => openPopup('call', service.title, e)}
                        className="cursor-pointer bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl py-2.5 px-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#826639]" />
                        <span>Call</span>
                      </button>

                      {/* Button 2: WhatsApp Popup */}
                      <button
                        onClick={(e) => openPopup('whatsapp', service.title, e)}
                        className="cursor-pointer bg-[#2F6B55] hover:bg-[#265745] rounded-xl py-2.5 px-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-white transition-all shadow-sm shadow-emerald-500/10"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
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
              className="cursor-pointer group inline-flex items-center gap-2.5 border border-[#b5945b]/45 bg-white hover:bg-slate-950 hover:text-white transition-all text-slate-950 font-sans text-sm font-semibold py-3.5 px-8 rounded-full shadow-md hover:shadow-xl hover:border-slate-950 -translate-y-0 hover:-translate-y-0.5 active:scale-95"
            >
              {isExpanded ? (
                <>
                  <span>Show fewer services</span>
                  <ChevronUp className="w-4 h-4 text-[#826639] group-hover:text-white transition-transform" />
                </>
              ) : (
                <>
                  <span>View all services ({filteredServices.length})</span>
                  <ChevronDown className="w-4 h-4 text-[#826639] group-hover:text-white transition-transform" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Quick Help Callout inside Services section */}
        <div className="mt-14 p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg sm:text-xl font-bold">Not sure which service you need?</h4>
            <p className="text-sm text-slate-300 font-sans">Tell us what happened and we will point you to the right one.</p>
          </div>
          <button
            onClick={() => setPopupState({ isOpen: true, type: 'whatsapp', contextName: 'Help choosing a service' })}
            className="w-full sm:w-auto text-center shrink-0 cursor-pointer bg-[#826639] hover:bg-[#6d5530] text-white text-sm font-semibold py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask us on WhatsApp</span>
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
