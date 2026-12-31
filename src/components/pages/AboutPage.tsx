import React from 'react';
import { ShieldCheck, Target, Eye, Users, Calendar, Award, Scale, Video } from 'lucide-react';
import { BRAND_INFO } from '../../data';
import vivekJhaPhoto from '../../assets/team/vivek-jha.jpg';
import parvatiJhaPhoto from '../../assets/team/parvati-jha.jpg';
import priyaRanjanRoyPhoto from '../../assets/team/priya-ranjan-roy.jpg';
import chandanDemoPortrait from '../../assets/team/chandan-chaudhary-demo.svg';

// Without an image, the person's initials are shown.
const team: { name: string; role: string; bio: string; image?: string }[] = [
  {
    name: 'Vivek Jha',
    role: 'Founder',
    image: vivekJhaPhoto,
    bio: 'Visionary legal advocate and chief strategist driving premium judicial consultations across corporate litigation and cyber law networks.'
  },
  {
    name: 'Parvati Jha',
    role: 'Co - Founder',
    image: parvatiJhaPhoto,
    bio: 'Dedicated legal counselor specializing in family resolutions, alternative dispute mediations, and constitutional rights.'
  },
  {
    name: 'Priya Ranjan Roy',
    role: 'Co - Founder',
    image: priyaRanjanRoyPhoto,
    bio: 'Corporate advisory champion, executing direct/indirect tax strategy and multi-domain commercial litigations.'
  },
  {
    name: 'Chandan Kr. Chaudhary',
    role: 'Executive Director',
    // Demo illustration: replace with his real photo.
    image: chandanDemoPortrait,
    bio: 'Managing corporate compliance calendars, student/legal affairs, and firm operations with stellar precision.'
  }
];

export default function AboutPage() {
  return (
    <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Corporate Integrity & Excellence
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-slate-900 font-bold tracking-tight">
            About Lex Claws
          </h1>
          <p className="text-sm text-slate-500 font-sans max-w-lg mx-auto font-light leading-relaxed">
            A premium judicial consultancy platform registered and operating out of New Delhi, committed to transparent advocacy.
          </p>
          <div className="w-16 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Brand Narrative Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center justify-center">
          <div className="lg:col-span-6 space-y-5 flex flex-col items-center text-center justify-center lg:text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 text-center w-full">
              Security, Confidentiality & Results
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-sans font-light text-center">
              At LexClaws, we believe that legal help should be empowering, not overwhelming. We are dedicated to providing reliable, affordable, and expert legal services that are tailored to your unique needs — whether you're an individual, a startup, or an established business.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed font-sans font-light text-center">
              Backed by a team of seasoned legal professionals, we bring clarity to complex legal matters and help you navigate challenges with confidence and ease. From civil disputes to corporate compliance, family matters to criminal defense, our expertise covers a wide spectrum of legal domains — all under one roof.
            </p>
            
            <div className="bg-white border border-slate-150 p-5 rounded-2xl flex flex-col sm:flex-row items-center text-center gap-4 max-w-md mx-auto">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#b5945b]" />
              </div>
              <div className="space-y-1">
                <h4 className="font-sans font-semibold text-sm text-slate-900">Absolute Privilege Security</h4>
                <p className="text-xs text-slate-500 font-light font-sans">
                  All consultations, intake documents, and correspondence are fully guarded under professional non-disclosure mandates.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center justify-center w-full">
            {/* Embedded Video Presentation Box */}
            <div className="relative aspect-video w-full max-w-xl rounded-3xl overflow-hidden border border-slate-200/60 shadow-xl bg-slate-950 group">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/PjoWWAl6uYQ"
                title="Lex Claws Legal Introduction Video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-2 text-slate-400 text-[11px] font-mono uppercase tracking-wider">
              <Video className="w-3.5 h-3.5 text-[#826639]" />
              <span>Watch Lex Claws Corporate Presentation Video</span>
            </div>
          </div>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 justify-center">
          <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-8 space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1E6] flex items-center justify-center text-[#826639]">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-slate-900">
              Our Mission
            </h3>
            <p className="text-sm text-slate-650 font-sans font-light leading-relaxed">
              At LexClaws, our mission is to bridge the gap between people and the legal system by providing clear, accessible, and trustworthy legal solutions. We translate complex penal statutes into plain actionable advice to secure your legal rights.
            </p>
          </div>

          <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-8 space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1E6] flex items-center justify-center text-[#826639]">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-slate-900">
              Our Vision
            </h3>
            <p className="text-sm text-slate-650 font-sans font-light leading-relaxed">
              At LexClaws, our vision is to build a future where legal support is accessible, affordable, and understandable for everyone — regardless of their background or location, enabling transparent corporate operations and fair public trials.
            </p>
          </div>
        </div>

        {/* Leadership Team Block */}
        <div className="space-y-10 pt-8 border-t border-slate-200/50">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#826639] font-bold">THE LEADERSHIP DESK</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Meet Our Distinguished Leaders</h2>
            <p className="text-sm text-slate-500 font-sans font-light">Our visionary leaders drive innovation, inspire teams, and lead with integrity, experience, and strategic excellence.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((leader) => (
              <div 
                key={leader.name}
                className="bg-white border border-slate-150 rounded-3xl p-5 text-center flex flex-col items-center justify-between shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex flex-col items-center space-y-4">
                  {/* Rounded Leader Image */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#b5945b]/20 p-1 bg-[#F5F1E6] transition-transform duration-300 group-hover:scale-105">
                    {leader.image ? (
                      <img
                        src={leader.image}
                        alt={leader.name}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <div aria-hidden="true" className="w-full h-full rounded-full flex items-center justify-center font-serif font-bold text-2xl text-[#826639]">
                        {leader.name.split(' ').map((part) => part[0]).filter((_, i, all) => i === 0 || i === all.length - 1).join('')}
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-lg text-slate-900">{leader.name}</h4>
                    <p className="text-[10px] font-mono tracking-wider font-semibold text-[#826639] uppercase">{leader.role}</p>
                  </div>

                  <p className="text-xs text-slate-500 font-sans leading-relaxed font-light px-2">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
