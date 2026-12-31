import React from 'react';
import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const OPTIONS = [
  { icon: Phone, title: 'Call', value: BRAND_INFO.phone, note: BRAND_INFO.hours, href: `tel:${BRAND_INFO.phone}` },
  { icon: MessageCircle, title: 'WhatsApp', value: 'Start a chat', note: 'Send your question or documents', href: BRAND_INFO.whatsapp },
  { icon: Mail, title: 'Email', value: BRAND_INFO.email, note: 'Best for long or detailed matters', href: `mailto:${BRAND_INFO.email}` },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-[#F5F1E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Contact" title="Tell us what happened" intro={`Start with one message. Or visit us at ${BRAND_INFO.location}.`} />
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {OPTIONS.map(({ icon: Icon, title, value, note, href }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <a
                href={href}
                {...(href.startsWith('https') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group h-full flex md:block items-center gap-4 rounded-2xl bg-white p-5 sm:p-7 transition-shadow duration-300 hover:shadow-lg"
              >
                <Icon aria-hidden="true" className="w-6 h-6 shrink-0 text-[#826639]" />
                <span className="min-w-0 block">
                  <span className="block md:mt-5 text-sm text-slate-500">{title}</span>
                  <span className="block font-semibold text-base sm:text-lg text-slate-900 group-hover:text-[#826639] transition-colors break-words">{value}</span>
                  <span className="block mt-1 text-sm text-slate-600">{note}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <a href="#/contact" className="group mt-8 inline-flex items-center gap-2 font-semibold text-[#826639] hover:underline">
          Fill in the contact form
          <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
