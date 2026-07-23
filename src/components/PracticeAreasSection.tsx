import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Shield,
  Scale,
  HeartHandshake,
  Building,
  Sparkles,
  Fingerprint,
  ShoppingBag,
  Scroll,
  MailWarning,
  Info,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { PRACTICE_AREAS } from '../data';
import ContactPopups from './ContactPopups';

// Fast Practice Area Icon Resolver
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Activity: Scale,
  HeartHandshake,
  Building,
  Sparkles,
  Fingerprint,
  ShoppingBag,
  Scroll,
  ScaleIcon: Scale,
  MailWarning
};

export default function PracticeAreasSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [activeAreaId, setActiveAreaId] = useState<string | null>(null);
  const [popupState, setPopupState] = useState<{ isOpen: boolean; type: 'call' | 'whatsapp' | null; contextName: string }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  // Track responsiveness dynamically for slider column mathematics
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth < 1280) {
        setVisibleCount(4);
      } else {
        setVisibleCount(5);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, PRACTICE_AREAS.length - visibleCount);

  // Keep currentIndex bounded if visible count shifts
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [visibleCount, maxIndex, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const openPopup = (type: 'call' | 'whatsapp', areaName: string) => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `Practice Area: ${areaName}`
    });
  };

  return (
    <section id="practice-areas" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with Integrated Slider Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
              Specialized Spheres
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
              Comprehensive Practice Areas
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg">
              Our legal network operates across multiple high-stakes judicial tiers, tribunals, and regulatory commissions.
            </p>
            <div className="w-12 h-0.5 bg-[#b5945b] mt-2" />
          </div>

          {/* Premium Carousel Arrow Controls */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="text-xs font-mono text-slate-400 mr-2">
              <span className="text-slate-800 font-bold">{currentIndex + 1}</span>
              <span className="mx-1">/</span>
              <span>{PRACTICE_AREAS.length}</span>
            </div>

            <button
              onClick={handlePrev}
              className="cursor-pointer w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#b5945b] text-slate-700 hover:text-[#b5945b] flex items-center justify-center shadow-md hover:shadow-lg transition-all active:scale-95"
              aria-label="Previous Practice Area Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="cursor-pointer w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#b5945b] text-slate-700 hover:text-[#b5945b] flex items-center justify-center shadow-md hover:shadow-lg transition-all active:scale-95"
              aria-label="Next Practice Area Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sliding Viewport */}
        <div className="overflow-hidden py-4 -mx-3 px-3">
          <motion.div
            animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="flex"
          >
            {PRACTICE_AREAS.map((area) => {
              const IconComponent = iconMap[area.iconName] || Scale;
              const isHovered = activeAreaId === area.id;

              return (
                <div
                  key={area.id}
                  className="shrink-0 px-3 transition-all duration-300"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div
                    onMouseEnter={() => setActiveAreaId(area.id)}
                    onMouseLeave={() => setActiveAreaId(null)}
                    onClick={() => openPopup('whatsapp', area.name)}
                    id={`practice-card-${area.id}`}
                    className={`relative p-5 bg-white border rounded-xl cursor-pointer transition-all duration-300 flex flex-col justify-between min-h-[210px] h-full ${
                      isHovered
                        ? 'border-[#b5945b] shadow-md -translate-y-1.5'
                        : 'border-slate-150 shadow-sm'
                    }`}
                  >
                    {/* Accent Gold Ring on hover */}
                    {isHovered && (
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#b5945b] animate-ping" />
                    )}

                    <div className="space-y-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isHovered ? 'bg-[#b5945b]/10 text-[#826639]' : 'bg-slate-50 text-slate-600'
                      }`}>
                        <IconComponent className="w-5 h-5 text-[#826639]" />
                      </div>
                      <h3 className="font-serif font-bold text-base text-slate-900 leading-tight">
                        {area.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide">
                        {area.description}
                      </p>
                    </div>

                    {/* Micro Info bar inside active card */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-sans font-medium text-slate-400">
                      <span className="uppercase">Legislation Code</span>
                      <div className="flex items-center gap-1">
                        <Info className="w-3 h-3 text-[#826639]" />
                        <span>View Details</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Progress Scroll Dots Indicator */}
        <div className="flex justify-center gap-1.5 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === i ? 'bg-[#b5945b] w-5' : 'bg-slate-200 w-1.5 hover:bg-slate-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Dynamic Consultation Prompt Board */}
        <div className="mt-16 bg-[#162135] text-[#000000] border border-[#b5945b]/15 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="font-serif font-bold text-lg text-[#ffffff] flex items-center justify-center md:justify-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#b38543]" />
              Need representation for any of these practice cases?
            </h4>
            <p className="text-xs text-[#8da7bf] font-sans leading-relaxed max-w-2xl">
              Lex Claws streamlines court procedures, organizes timelines, files statutory responses, and bridges communication with specialized defense attorneys quickly.
            </p>
          </div>
          <button
            onClick={() => {
              setPopupState({
                isOpen: true,
                type: 'whatsapp',
                contextName: 'Practice Areas General Help Desk'
              });
            }}
            className="w-full md:w-auto cursor-pointer bg-[#B5945B] hover:bg-[#9a7d4d] text-white text-xs font-semibold uppercase tracking-wider py-3 px-6 rounded transition-colors shadow-md active:scale-95"
          >
            Request Appointment Now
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
