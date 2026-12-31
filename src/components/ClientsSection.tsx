import React, { useState } from 'react';
import { Briefcase, Building, Globe, MessageCircle, Palette, Phone, ShoppingBag, Zap } from 'lucide-react';
import ContactPopups from './ContactPopups';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const CLIENT_SEGMENTS = [
  { name: 'Startups and LLPs', description: 'Company or LLP registration, founder agreements and DPIIT recognition.', icon: Zap },
  { name: 'Online sellers and brands', description: 'Trademark filing, fake seller complaints, website terms and GST.', icon: ShoppingBag },
  { name: 'Shops and retail', description: 'GST returns, shop registration, books of account and rent agreements.', icon: Building },
  { name: 'Exporters', description: 'Import Export Code, GST refunds, FEMA guidance and foreign trademarks.', icon: Globe },
  { name: 'Creators and agencies', description: 'Copyright registration, client contracts and licence agreements.', icon: Palette },
  { name: 'Factories and MSMEs', description: 'Udyam registration, labour codes, PF, ESI and yearly filings.', icon: Briefcase },
];

export default function ClientsSection() {
  const [popup, setPopup] = useState<'call' | 'whatsapp' | null>(null);

  return (
    <section id="clients" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="For businesses"
          title="Run your business. We handle the paperwork."
          intro="Registrations, returns, agreements and notices for small and growing Indian businesses."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CLIENT_SEGMENTS.map(({ name, description, icon: Icon }, index) => (
            <Reveal key={name} delay={(index % 3) * 0.08} className="h-full">
              <div className="h-full flex sm:block gap-4 rounded-2xl bg-[#FCFAF6] p-5 sm:p-7 transition-shadow duration-300 hover:shadow-lg">
                <Icon aria-hidden="true" className="w-6 h-6 shrink-0 text-[#826639]" />
                <div>
                  <h3 className="sm:mt-5 font-serif font-bold text-lg text-slate-900">{name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 rounded-2xl bg-[#12151d] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-serif font-bold text-2xl">Need regular compliance support?</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-300">One team for accounts, GST, TDS, ROC filings and trademark renewals.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button onClick={() => setPopup('whatsapp')} className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-[#2F6B55] hover:bg-[#265745] px-6 py-3.5 font-semibold transition-colors">
              <MessageCircle aria-hidden="true" className="w-5 h-5" />
              WhatsApp us
            </button>
            <button onClick={() => setPopup('call')} className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 hover:border-[#d3bf97] hover:text-[#d3bf97] px-6 py-3.5 font-semibold transition-colors">
              <Phone aria-hidden="true" className="w-5 h-5" />
              Call us
            </button>
          </div>
        </Reveal>
      </div>

      <ContactPopups isOpen={popup !== null} type={popup} contextName="Business compliance support" onClose={() => setPopup(null)} />
    </section>
  );
}
