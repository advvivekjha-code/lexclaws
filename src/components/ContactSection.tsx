import React from 'react';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';
import { BRAND_INFO } from '../data';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Inquire Confidential
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Seamless Communication Options
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg mx-auto">
            Get in touch with us directly via phone, WhatsApp, or email to discuss your case details with a senior advocate.
          </p>
          <div className="w-12 h-0.5 bg-[#b5945b] mx-auto rounded-full mt-4" />
        </div>

        {/* Contact info cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Call option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center text-[#826639]">
                <Phone className="w-5 h-5 text-[#826639]" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">Call Team Advocates</h4>
              <p className="text-xs text-slate-500 font-sans font-light">Speak directly with general counsel during business hours.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="text-xs font-sans font-bold text-[#826639] hover:underline uppercase tracking-wider block"
              >
                +91 99997 14349
              </a>
            </div>
          </div>

          {/* Card 2: WhatsApp option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">WhatsApp Consultation</h4>
              <p className="text-xs text-slate-500 font-sans font-light">Send quick case briefs or schedule next video slots instantly.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href={BRAND_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans font-bold text-emerald-600 hover:underline uppercase tracking-wider block"
              >
                Open Counsel Chat
              </a>
            </div>
          </div>

          {/* Card 3: Mail option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                <Mail className="w-5 h-5 text-red-500" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">Email Case Briefs</h4>
              <p className="text-xs text-slate-500 font-sans font-light">Send multi-page files, court summons, or contract documents.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="text-xs font-sans font-bold text-[#826639] hover:underline uppercase tracking-wider block"
              >
                info@lexclaws.com
              </a>
            </div>
          </div>

          {/* Card 4: Location option */}
          <div className="bg-white border border-slate-150 p-6 rounded-xl flex flex-col justify-between shadow-sm hover:border-[#b5945b]/30 transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F5F1E6]/80 flex items-center justify-center text-[#826639]">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-sm">Headquarters Timings</h4>
              <p className="text-xs text-slate-500 font-sans font-light">New Delhi, Delhi, India. Operating Monday to Saturday: 10:00 AM – 7:00 PM.</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Counsel active</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
