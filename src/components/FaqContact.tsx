import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import { BRAND_INFO, FAQS_DATA } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// Answered in the problem sheets already, so phones skip them here.
const COVERED_ABOVE = ['faq-2', 'faq-4'];

export default function FaqContact() {
  return (
    <section id="contact" className="py-8 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-7 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <SectionHeading label="Common questions" title="What people ask us first" />
          <div className="border-t border-slate-200">
            {FAQS_DATA.map((faq) => (
              <details key={faq.id} name="faq" className={`group border-b border-slate-200 ${COVERED_ABOVE.includes(faq.id) ? 'hidden lg:block' : ''}`}>
                <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-base text-slate-900 hover:text-[#826639] transition-colors">
                  {faq.question}
                  <Plus aria-hidden="true" className="w-5 h-5 shrink-0 text-[#826639] transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <Reveal className="lg:col-span-5">
          <div className="rounded-2xl bg-[#12151d] text-white p-5 sm:p-8 lg:p-10">
            <h2 className="font-serif font-bold text-2xl lg:text-3xl tracking-tight">Tell us what happened</h2>
            <p className="mt-1.5 lg:mt-3 text-sm lg:text-base text-slate-300">One message is enough to start.</p>
            <a
              href={BRAND_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 lg:mt-7 flex items-center justify-center gap-2.5 rounded-xl bg-[#d3bf97] hover:bg-[#e2d2b0] text-[#12151d] px-6 py-3.5 lg:py-4 font-semibold transition-colors"
            >
              <MessageCircle aria-hidden="true" className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a href="#/contact" className="mt-3 flex items-center justify-center rounded-xl border border-white/30 hover:border-[#d3bf97] hover:text-[#d3bf97] px-6 py-3.5 lg:py-4 font-semibold transition-colors">
              Fill in the contact form
            </a>
            <ul className="mt-5 lg:mt-7 space-y-3 text-sm text-slate-300">
              <li><a href={`tel:${BRAND_INFO.phone}`} className="flex items-center gap-3 hover:text-white"><Phone aria-hidden="true" className="w-4 h-4 shrink-0 text-[#d3bf97]" />{BRAND_INFO.phone}</a></li>
              <li><a href={`mailto:${BRAND_INFO.email}`} className="flex items-center gap-3 hover:text-white break-all"><Mail aria-hidden="true" className="w-4 h-4 shrink-0 text-[#d3bf97]" />{BRAND_INFO.email}</a></li>
              <li className="flex items-center gap-3"><MapPin aria-hidden="true" className="w-4 h-4 shrink-0 text-[#d3bf97]" />{BRAND_INFO.location}</li>
              <li className="flex items-center gap-3"><Clock aria-hidden="true" className="w-4 h-4 shrink-0 text-[#d3bf97]" />{BRAND_INFO.hours}</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
