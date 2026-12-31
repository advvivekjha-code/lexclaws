import React from 'react';
import { ArrowRight, Award, BookOpen, Building2, Car, Coins, Cpu, FileCheck, FileCode, FileText, Scale } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import SectionHeading from './SectionHeading';

// Icon and short name used on phones, where the full titles do not fit.
const SHORT: Record<string, { icon: typeof Scale; name: string }> = {
  trademark: { icon: Award, name: 'Trademark' },
  copyright: { icon: FileCode, name: 'Copyright' },
  patent: { icon: Cpu, name: 'Patent' },
  'secretarial-services': { icon: Building2, name: 'Company filings' },
  'direct-taxes': { icon: Coins, name: 'Income tax' },
  gst: { icon: FileCheck, name: 'GST' },
  bookkeeping: { icon: BookOpen, name: 'Bookkeeping' },
  registration: { icon: FileText, name: 'Registrations' },
  'traffic-challan': { icon: Car, name: 'Traffic challan' },
};

// Short index of services for the home page; details live on each service page.
export default function ServicesOverview() {
  return (
    <section id="services" className="py-8 lg:py-20 bg-[#FCFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Services" title="Registrations, tax and filings" intro="Open one to see the process, documents, fees and timelines." />

        <ul className="lg:hidden grid grid-cols-2 gap-2.5">
          {SERVICES_DATA.map((service) => {
            const { icon: Icon, name } = SHORT[service.id] ?? { icon: Scale, name: service.title };
            return (
              <li key={service.id} className="last:odd:col-span-2">
                <a href={`#/services/${service.id}`} className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold text-slate-800 active:scale-[0.97] active:bg-[#F8F5EE] transition">
                  <Icon aria-hidden="true" className="w-5 h-5 shrink-0 text-[#826639]" strokeWidth={1.75} />
                  {name}
                </a>
              </li>
            );
          })}
        </ul>

        <ul className="hidden lg:grid grid-cols-3 gap-x-10 border-t border-slate-200">
          {SERVICES_DATA.map((service) => (
            <li key={service.id} className="border-b border-slate-200">
              <a href={`#/services/${service.id}`} className="group flex items-center gap-4 py-5">
                <span className="flex-1">
                  <span className="block font-serif font-bold text-lg text-slate-900 group-hover:text-[#826639] transition-colors">{service.title}</span>
                  <span className="block mt-0.5 text-sm text-slate-600">{service.tagline}</span>
                </span>
                <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0 text-[#826639] transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
