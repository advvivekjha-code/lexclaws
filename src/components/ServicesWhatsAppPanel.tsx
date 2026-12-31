import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data';

const SERVICES = [
  { name: 'Family & Divorce', detail: 'Divorce, maintenance, custody' },
  { name: 'Criminal Cases', detail: 'Bail, FIR matters, trials' },
  { name: 'Cyber Complaints', detail: 'Online fraud, account freeze' },
  { name: 'Civil & Property', detail: 'Property disputes, recovery suits' },
  { name: 'Consumer Matters', detail: 'Consumer complaints, refunds' },
  { name: 'Legal Notices', detail: 'Drafting and replies' },
  { name: 'Trademark & Copyright', detail: 'Search, filing, objections' },
  { name: 'Company, GST & Tax', detail: 'Registration and filings' },
];

function whatsappLink(message: string) {
  return `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export default function ServicesWhatsAppPanel() {
  return (
    <aside aria-label="Our services" className="lg:sticky lg:top-24 bg-white border border-[#b5945b]/30 rounded-3xl p-6 shadow-sm">
      <h2 className="font-serif font-bold text-xl text-slate-900">How can we help?</h2>
      <p className="text-sm text-slate-500 mt-1 mb-3">Choose a service to chat with us on WhatsApp.</p>
      <ul className="divide-y divide-slate-100">
        {SERVICES.map((service) => (
          <li key={service.name}>
            <a
              href={whatsappLink(`Hello Lex Claws, I need help with: ${service.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${service.name}: chat on WhatsApp`}
              className="group flex items-center justify-between gap-3 py-2.5"
            >
              <span>
                <span className="block text-sm font-semibold text-slate-800 group-hover:text-[#826639] transition-colors">{service.name}</span>
                <span className="block text-xs text-slate-500">{service.detail}</span>
              </span>
              <span aria-hidden="true" className="w-8 h-8 shrink-0 rounded-full bg-emerald-50 text-emerald-700 group-hover:bg-[#00805A] group-hover:text-white flex items-center justify-center transition-colors">
                <MessageCircle className="w-4 h-4" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a href="#/services" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#826639] hover:underline">
        View all services
        <ArrowRight aria-hidden="true" className="w-4 h-4" />
      </a>
    </aside>
  );
}
