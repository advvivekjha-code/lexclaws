import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Gavel, UserCheck, Video, Flame, Eye, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data';

// Fast Why Choose Us Icon Resolver
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Gavel,
  UserCheck,
  Video,
  Flame,
  Eye,
  Layers
};

export default function WhyChooseUs() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, WHY_CHOOSE_US_DATA.length - visibleCount);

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

  return (
    <section id="choose-us" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with Integrated Slider Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
              Operational Values
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
              Why Hundreds Choose Lex Claws
            </h2>
            <div className="w-12 h-0.5 bg-[#b5945b] mt-2" />
          </div>

          {/* Premium Carousel Arrow Controls */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="text-xs font-mono text-slate-400 mr-2">
              <span className="text-slate-800 font-bold">{currentIndex + 1}</span>
              <span className="mx-1">/</span>
              <span>{WHY_CHOOSE_US_DATA.length}</span>
            </div>

            <button
              onClick={handlePrev}
              className="cursor-pointer w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#b5945b] text-slate-700 hover:text-[#b5945b] flex items-center justify-center shadow-md hover:shadow-lg transition-all active:scale-95"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="cursor-pointer w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-[#b5945b] text-slate-700 hover:text-[#b5945b] flex items-center justify-center shadow-md hover:shadow-lg transition-all active:scale-95"
              aria-label="Next Slide"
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
            {WHY_CHOOSE_US_DATA.map((item) => {
              const IconComponent = iconMap[item.icon] || Gavel;
              return (
                <div
                  key={item.title}
                  className="shrink-0 px-3 transition-all duration-300"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="bg-white border border-slate-150 p-6 rounded-xl hover:border-[#b5945b]/50 shadow-sm transition-all hover:shadow-md duration-300 min-h-[220px] h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center mb-5 border border-[#b5945b]/10">
                        <IconComponent className="w-5.5 h-5.5 text-[#826639]" />
                      </div>
                      <h3 className="font-serif font-bold text-lg text-slate-950 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed sm:leading-loose font-normal tracking-wide">
                        {item.description}
                      </p>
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

        {/* High-Impact Brand Quote Footer inside Why Choose Us details */}
        <div className="mt-16 text-center max-w-2xl mx-auto border-t border-slate-200/50 pt-8">
          <p className="font-serif italic text-slate-500 text-sm">
            "Justice is not a complex mystery reserved for a privileged elite. At Lex Claws, we provide a structured, transparent route to protect what is rightfully yours."
          </p>
          <span className="block mt-2.5 text-[10px] font-mono tracking-widest text-[#826639] uppercase font-bold">Lex Claws Managing Partners</span>
        </div>

      </div>
    </section>
  );
}
