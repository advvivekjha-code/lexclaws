import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, Gavel, Scale, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data';

interface HeroProps {
  onScrollToSection?: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const handleNav = (id: string) => {
    if (onScrollToSection) {
      onScrollToSection(id);
    } else {
      window.location.hash = `#/${id}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stats = [
    { label: 'Cases Consulted', value: '1,500+' },
    { label: 'Client Satisfaction', value: '98%' },
    { label: 'Advocate Net', value: '50-100' },
    { label: 'Hours Resolved', value: '24/7' },
  ];

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#FCFAF6] overflow-hidden border-b border-[#b5945b]/10"
    >
      {/* Decorative Elegant Background Gradients / Rings */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#F5F1E6] rounded-full blur-3xl -mr-64 opacity-60" />
        <div className="absolute -bottom-10 left-10 w-[350px] h-[350px] bg-[#b5945b]/5 rounded-full blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Info */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F1E6] border border-[#b5945b]/20 shadow-sm"
            >
              <Scale className="w-3.5 h-3.5 text-[#826639]" />
              <span className="text-[11px] font-sans font-semibold text-[#826639] uppercase tracking-widest">
                {BRAND_INFO.tagline}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl text-slate-950 tracking-tight leading-[1.1] font-bold"
            >
              All In One <br />
              <span className="text-[#826639] italic relative inline-block">
                Legal Solutions
                <span className="absolute left-0 bottom-1 w-full h-[3px] bg-[#b5945b]/20 rounded-full" />
              </span>{' '}
              For Every Need.
            </motion.h1>

            {/* Support Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-650 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed font-light"
            >
              Simplifying complex legal problems with trust and clarity. Get premium assistance from experienced advocates across <strong className="text-slate-900 font-semibold">criminal defence, corporate compliance, domestic arrangements, trademark filing, and high-tech cyber laws.</strong>
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => handleNav('contact')}
                className="w-full sm:w-auto cursor-pointer bg-slate-900 hover:bg-[#826639] text-white font-sans font-semibold uppercase tracking-wider text-xs py-4 px-8 rounded shadow-md transition-all duration-300 flex items-center justify-center gap-2 group border border-transparent hover:border-[#b5945b]/20"
              >
                <span>Book Legal Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => handleNav('services')}
                className="w-full sm:w-auto cursor-pointer border border-slate-300 hover:border-slate-800 text-slate-800 font-sans font-semibold uppercase tracking-wider text-xs py-4 px-8 rounded transition-all duration-300 bg-transparent flex items-center justify-center gap-1.5"
              >
                <span>Explore Services</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Quick Guarantees */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600 font-sans font-medium"
            >
              <div className="flex items-center gap-1.5">
                <Gavel className="w-3.5 h-3.5 text-[#826639]" />
                <span>Pan-India Counsel Net</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#826639]" />
                <span>100% Confidential Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Active Advisor Support</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Decorative Callout Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-none bg-white p-6 sm:p-8 rounded-2xl border border-[#b5945b]/15 shadow-xl gold-border-glow">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 bg-[#826639] text-white font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded">
                EST. {BRAND_INFO.founded}
              </div>

              {/* Legal Pillar Illustration */}
              <div className="border border-slate-100 rounded-xl bg-slate-50 p-6 flex flex-col justify-between h-72">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#826639]" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">LEX CLAWS CODE OF CONDUCT</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-slate-900 leading-tight">
                    "Bridging the structural gap between the citizen and justice."
                  </h3>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">
                    Accessible, understandable advocacy for criminal cases, family support, enterprise protection, and cyber defenses. No technical jargon, just results.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-serif font-semibold text-slate-900 italic">
                  <span>Advocate Vivek Jha</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#826639] not-italic">New Delhi</span>
                </div>
              </div>

              {/* Dynamic Interactive Accent Card inside Hero Right */}
              <div className="absolute -bottom-6 -left-6 bg-white border border-[#b5945b]/20 hover:border-[#b5945b]/40 rounded-xl p-4 shadow-lg hidden sm:flex items-center gap-3.5 transition-all">
                <div className="w-10 h-10 rounded-full bg-[#F5F1E6] flex items-center justify-center">
                  <Scale className="w-5 h-5 text-[#826639]" />
                </div>
                <div>
                  <div className="font-serif font-bold text-sm text-slate-900">Immediate Consultation</div>
                  <div className="text-[10px] text-[#826639] uppercase tracking-wider font-sans font-medium">Click Contact options below</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center md:text-left space-y-1"
              >
                <div className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  <span className="text-[#826639]">{stat.value}</span>
                </div>
                <div className="text-xs text-slate-500 font-sans uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
