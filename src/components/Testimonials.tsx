import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, UserCheck2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Client Consensus
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Trust & Client Reviews
          </h2>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Desktop grid layout for rich visualization, fallback to carousels on small panels */}
        <div className="hidden lg:grid grid-cols-2 gap-8 items-stretch mb-10">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-slate-150 p-8 rounded-2xl flex flex-col justify-between hover:border-[#b5945b]/30 shadow-sm relative overflow-hidden group hover:shadow-md transition-all"
            >
              <div className="absolute top-0 left-0 w-1 bg-[#b5945b] h-0 group-hover:h-full transition-all duration-300" />
              
              <div className="space-y-4">
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#b5945b] text-[#b5945b]" />
                  ))}
                </div>

                <p className="text-sm text-slate-650 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide italic">
                  "{t.content}"
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-slate-900 text-sm">{t.name}</h4>
                  <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">{t.role}</span>
                </div>
                <div className="text-[10px] font-sans font-medium text-[#826639] bg-[#F5F1E6] px-2 py-0.5 rounded">
                  {t.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile / Tablet Beautiful Interactive Slider Option */}
        <div className="block lg:hidden max-w-xl mx-auto relative px-2">
          <div className="bg-white border border-slate-150 p-6 sm:p-8 rounded-2xl shadow-sm relative min-h-[260px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex gap-1">
                  {[...Array(TESTIMONIALS_DATA[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#b5945b] text-[#b5945b]" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-[#b5945b]/15" />
              </div>

              <p className="text-xs sm:text-sm text-slate-650 leading-relaxed sm:leading-loose font-sans font-normal tracking-wide italic">
                "{TESTIMONIALS_DATA[currentIndex].content}"
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h4 className="font-serif font-bold text-slate-900 text-sm">{TESTIMONIALS_DATA[currentIndex].name}</h4>
                <p className="text-[10px] font-mono text-slate-400 uppercase">{TESTIMONIALS_DATA[currentIndex].role}</p>
              </div>
              <span className="text-[10px] font-sans font-semibold text-[#826639] bg-[#F5F1E6] px-2 py-0.5 rounded self-start sm:self-center">
                {TESTIMONIALS_DATA[currentIndex].date}
              </span>
            </div>
          </div>

          {/* Navigation sliders */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="p-2 border border-slate-250 hover:border-[#b5945b] hover:bg-[#F5F1E6]/40 text-slate-650 hover:text-slate-950 rounded-full transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-500 font-mono">
              {currentIndex + 1} / {TESTIMONIALS_DATA.length}
            </span>
            <button
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="p-2 border border-slate-250 hover:border-[#b5945b] hover:bg-[#F5F1E6]/40 text-slate-650 hover:text-slate-950 rounded-full transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>



      </div>
    </section>
  );
}
