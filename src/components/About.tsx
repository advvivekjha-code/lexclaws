import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Sparkles, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { BRAND_INFO } from '../data';

export default function About() {
  const highlights = [
    { title: 'Experienced Legal Professionals', desc: 'A network of advocates specializing across independent criminal, family, trademarks, and civil tribunals.' },
    { title: 'Client-Focused Advocacy', desc: 'We skip theoretical legal jargon, focusing on practical outcomes that lower your operational or personal anxiety.' },
    { title: 'Online Consultation & Filing', desc: 'Secure consultations via remote video chats, complete digital file briefs, and swift case statuses.' },
    { title: 'Affordable & Transparent Guidance', desc: 'Professional assistance structured under reasonable guidelines with clear expectations from early onwards.' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            About the firm
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Our Purpose & Vision
          </h2>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Brand Core Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Story Left */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-slate-900">
              Lex Claws is a digital-first legal advocacy powerhouse focused on accessibility.
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light font-sans">
              Founded in New Delhi, India, we observed a critical gap between ordinary citizens/businesses and the complexity of judicial procedures. Our primary mandate is to simplify processes, validate options, and secure premium advisory for legal hurdles online or offline.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed font-sans">
              Whether you are an individual trying to recuperate money from a bounced mercantile cheque, going through challenging domestic settlements, countering digital bank cybercrime, or looking to register your brand trademarks, we represent your interest with strict confidentiality and tactical focus.
            </p>

            <div className="border-l-2 border-[#b5945b] pl-5 py-2 italic font-serif text-slate-800 text-sm">
              "We believe that understanding your legal standing should be simple, affordable, and free from intimidation."
            </div>
          </div>

          {/* Mission & Vision Cards Right */}
          <div className="lg:col-span-6 space-y-6">
            {/* Mission Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-xl border border-slate-105 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-[#F5F1E6] flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-[#826639]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-slate-900 mb-1.5">Our Mission</h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    "{BRAND_INFO.mission}"
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-xl border border-slate-105 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-[#F5F1E6] flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6 text-[#826639]" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-slate-900 mb-1.5">Our Vision</h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                    "{BRAND_INFO.vision}"
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Highlight Core Values List */}
        <div className="bg-white border border-[#b5945b]/15 rounded-2xl p-8 sm:p-10 shadow-sm gold-border-glow">
          <div className="text-center mb-10">
            <span className="text-[10px] font-mono tracking-widest text-[#826639] uppercase font-bold">CLIENT SATUIETY BLUEPRINT</span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">Why Hundreds of Clients Rely on Lex Claws</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((item, index) => (
              <div key={index} className="flex gap-3.5 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#826639] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-slate-950 text-sm sm:text-base">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Extra Bottom Trust Footer inside About */}
          <div className="mt-10 pt-6 border-t border-slate-150 text-center flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs text-slate-500 font-sans">
            <div>🚀 Serving with 50+ legal support advocates</div>
            <div className="hidden sm:block text-[#826639]">•</div>
            <div>🏛️ Active chambers registered in New Delhi, Delhi</div>
            <div className="hidden sm:block text-[#826639]">•</div>
            <div>🔒 Registered under Indian Legal Association Rules</div>
          </div>
        </div>

      </div>
    </section>
  );
}
