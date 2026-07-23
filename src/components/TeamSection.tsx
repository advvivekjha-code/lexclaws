import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Scale, Mail, ChevronLeft, ChevronRight, Award, ShieldCheck, Briefcase } from 'lucide-react';
import ContactPopups from './ContactPopups';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  email: string;
  badge: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'rajesh-sharma',
    name: 'Adv. Rajesh Sharma',
    role: 'Senior Partner - Trial & Criminal Defense',
    specialty: 'Trial Courts, Bail Hearings & IPC Advocacy',
    experience: '18+ Years Experience',
    bio: 'Dedicated counsel defending complex litigation. Expert in trial procedures, criminal code analysis, bail applications, and Appellate pleading.',
    image: 'https://picsum.photos/seed/rajesh/400/400',
    email: 'rajesh.sharma@lexclaws.com',
    badge: 'Senior Litigator'
  },
  {
    id: 'neha-deshmukh',
    name: 'Adv. Neha Deshmukh',
    role: 'Head of Intellectual Property',
    specialty: 'Trademark registry, Copyright & IP Auditing',
    experience: '12+ Years Experience',
    bio: 'Pioneering strategist in brand protection. Successfully resolved over 1,500 trademark registry objections and copyright disputes.',
    image: 'https://picsum.photos/seed/neha/400/400',
    email: 'neha.deshmukh@lexclaws.com',
    badge: 'IP Counsel'
  },
  {
    id: 'ankush-goel',
    name: 'CA Ankush Goel',
    role: 'Chief Tax Consultant & Advisor',
    specialty: 'GST Filing, Direct Taxes & Audit Defense',
    experience: '14+ Years Experience',
    bio: 'Leading auditor specializing in statutory compliance, corporate taxation, forensic bookkeeping, and tax dispute resolutions.',
    image: 'https://picsum.photos/seed/ankush/400/400',
    email: 'ankush.goel@lexclaws.com',
    badge: 'Tax Strategist'
  },
  {
    id: 'priyamvada-sen',
    name: 'CS Priyamvada Sen',
    role: 'Corporate Legal Secretary',
    specialty: 'Company Incorporation, LLP & SEBI Compliance',
    experience: '9+ Years Experience',
    bio: 'Expert in corporate governance, statutory secretarial audits, annual filings, and startup entity structuring.',
    image: 'https://picsum.photos/seed/sen/400/400',
    email: 'priyamvada.sen@lexclaws.com',
    badge: 'Corporate Expert'
  },
  {
    id: 'vikramjeet-singh',
    name: 'Adv. Vikramjeet Singh',
    role: 'Head of Cyber Law & Digital Asset Advocacy',
    specialty: 'Frozen Accounts, Cyber Fraud & CrPC Section 102',
    experience: '11+ Years Experience',
    bio: 'Specialist in resolving cybersecurity disputes, assisting with cyber cells, and unfreezing banking credentials through legal NOCs.',
    image: 'https://picsum.photos/seed/vikramjeet/400/400',
    email: 'vikramjeet.singh@lexclaws.com',
    badge: 'Cyber Litigator'
  },
  {
    id: 'shruti-mathur',
    name: 'Shruti Mathur',
    role: 'Senior Paralegal & Advisory Desk',
    specialty: 'Statutory Research, Bare Acts & Client Relations',
    experience: '7+ Years Experience',
    bio: 'Dedicated case manager overseeing administrative schedules, initial client intakes, legal notices drafts, and statutory bare acts summaries.',
    image: 'https://picsum.photos/seed/shruti/400/400',
    email: 'shruti.mathur@lexclaws.com',
    badge: 'Client Advocate'
  }
];

export default function TeamSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [popupState, setPopupState] = useState<{
    isOpen: boolean;
    type: 'call' | 'whatsapp' | null;
    contextName: string;
  }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  // Track responsiveness dynamically for slider math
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

  const maxIndex = Math.max(0, TEAM_MEMBERS.length - visibleCount);

  // Keep currentIndex bounded if visible count changes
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

  const triggerConsult = (type: 'call' | 'whatsapp', name: string) => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `Consultation with ${name}`
    });
  };

  return (
    <section id="team" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10 relative overflow-hidden">
      
      {/* Decorative organic gold background circles */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#b5945b]/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-[#b5945b]/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block with Integrated Slider Navigation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
              Our Elite Professionals
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-950 tracking-tight">
              Meet Our Specialists & Consultants
            </h2>
            <div className="w-16 h-[2px] bg-[#b5945b] mt-4"></div>
            <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed sm:leading-loose tracking-wide">
              A cohesive team of legal counsel, chartered accountants, and company secretaries providing premium defense and corporate filing standards.
            </p>
          </div>

          {/* Premium Carousel Arrow Controls */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="text-xs font-mono text-slate-400 mr-2">
              <span className="text-slate-800 font-bold">{currentIndex + 1}</span>
              <span className="mx-1">/</span>
              <span>{TEAM_MEMBERS.length}</span>
            </div>

            <button
              onClick={handlePrev}
              className="cursor-pointer w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-[#b5945b] text-slate-700 hover:text-[#b5945b] flex items-center justify-center shadow-md hover:shadow-lg transition-all active:scale-95"
              aria-label="Previous Team Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="cursor-pointer w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-[#b5945b] text-slate-700 hover:text-[#b5945b] flex items-center justify-center shadow-md hover:shadow-lg transition-all active:scale-95"
              aria-label="Next Team Slide"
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
            {TEAM_MEMBERS.map((member) => {
              const isHovered = hoveredId === member.id;
              return (
                <div
                  key={member.id}
                  className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3 transition-all duration-300"
                >
                  <div
                    onMouseEnter={() => setHoveredId(member.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`bg-white rounded-2xl border p-6 flex flex-col justify-between h-full transition-all duration-300 relative overflow-hidden ${
                      isHovered
                        ? 'border-[#b5945b] shadow-xl translate-y-[-4px]'
                        : 'border-slate-150 shadow-md'
                    }`}
                  >
                    
                    {/* Top Decorative Card Corner Accent */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-[#b5945b]/5 to-transparent rounded-bl-full pointer-events-none"></div>

                    {/* Circle Image Concept Layout */}
                    <div className="relative mb-6 text-center">
                      
                      {/* Double decorative gold rings */}
                      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#b5945b]/30 w-[164px] h-[164px] transition-transform duration-700 ${
                        isHovered ? 'rotate-90 scale-105 border-[#b5945b]/60' : 'rotate-0'
                      }`}></div>
                      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-double border-[#b5945b]/20 w-[154px] h-[154px] transition-transform duration-500 ${
                        isHovered ? '-rotate-45 scale-102 border-[#b5945b]/40' : 'rotate-0'
                      }`}></div>

                      {/* Actual Circular Image with smooth grayscale hover effect */}
                      <div className="relative w-32 h-32 rounded-full mx-auto overflow-hidden bg-slate-100 border-2 border-white shadow-md z-10">
                        <img
                          src={member.image}
                          alt={member.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 hover:grayscale-0 transition-all duration-500 scale-100 hover:scale-105"
                        />
                      </div>

                      {/* Badge centered slightly overlapping bottom of the circle */}
                      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 z-20">
                        <span className="text-[9px] font-bold bg-slate-950 text-[#b5945b] uppercase tracking-wider py-1 px-3 rounded-full border border-[#b5945b]/30 shadow-md whitespace-nowrap">
                          {member.badge}
                        </span>
                      </div>
                    </div>

                    {/* Member Details */}
                    <div className="text-center mt-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif font-bold text-lg text-slate-950 leading-snug">
                          {member.name}
                        </h3>
                        <p className="text-[#826639] font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-widest mt-1">
                          {member.role}
                        </p>

                        <div className="w-12 h-[1px] bg-[#b5945b]/30 mx-auto my-3"></div>

                        <p className="text-[10px] font-sans font-bold text-slate-400 uppercase tracking-widest block mb-2 min-h-[32px] flex items-center justify-center">
                          {member.specialty}
                        </p>

                        <p className="text-xs sm:text-sm text-slate-650 font-sans leading-relaxed sm:leading-loose font-normal tracking-wide min-h-[96px] line-clamp-4">
                          {member.bio}
                        </p>
                      </div>

                      {/* Inner Card Interactive Options */}
                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                          <span className="bg-slate-100 px-2.5 py-0.5 rounded-full text-slate-600 text-[10px] font-sans font-medium">{member.experience}</span>
                          <span className="flex items-center gap-1.5 lowercase text-slate-400">
                            <Mail className="w-3 h-3 text-[#b5945b]" />
                            {member.email.split('@')[0]}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => triggerConsult('whatsapp', member.name)}
                            className="cursor-pointer text-[10px] font-bold uppercase tracking-widest bg-slate-900 text-white hover:bg-[#826639] py-2.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm"
                          >
                            <MessageSquare className="w-3 h-3" />
                            WhatsApp
                          </button>
                          <button
                            onClick={() => triggerConsult('call', member.name)}
                            className="cursor-pointer text-[10px] font-bold uppercase tracking-widest bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 py-2.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm"
                          >
                            <Phone className="w-3 h-3 text-[#826639]" />
                            Call Direct
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Progress Scroll Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`cursor-pointer h-2 rounded-full transition-all duration-300 ${
                currentIndex === i ? 'bg-[#b5945b] w-6' : 'bg-slate-200 w-2 hover:bg-slate-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Centered Case Brief Trigger */}
        <div className="mt-16 text-center">
          <button
            onClick={() => triggerConsult('whatsapp', 'General Case Dispatch')}
            className="cursor-pointer group inline-flex items-center gap-2 border border-[#b5945b]/30 bg-white hover:bg-slate-950 hover:text-white transition-all text-slate-950 font-sans text-xs font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full shadow-lg hover:shadow-2xl hover:border-[#b5945b] -translate-y-0 hover:-translate-y-1"
          >
            <Scale className="w-4 h-4 text-[#b5945b] group-hover:rotate-12 transition-transform" />
            Request A Case Assignment Brief
          </button>
        </div>

      </div>

      {/* Dynamic Popups for WhatsApp/Direct Calls */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </section>
  );
}
