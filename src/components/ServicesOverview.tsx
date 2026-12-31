import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// Short index of services for the home page; details live on each service page.
export default function ServicesOverview() {
  return (
    <section id="services" className="py-14 md:py-20 bg-[#FCFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Services" title="Registrations, tax and filings" intro="Open one to see the process, documents, fees and timelines." />
        <Reveal>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-slate-200">
            {SERVICES_DATA.map((service) => (
              <li key={service.id} className="border-b border-slate-200">
                <a href={`#/services/${service.id}`} className="group flex items-center gap-4 py-4 md:py-5">
                  <span className="flex-1">
                    <span className="block font-serif font-bold text-lg text-slate-900 group-hover:text-[#826639] transition-colors">{service.title}</span>
                    <span className="block mt-0.5 text-sm text-slate-600">{service.tagline}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0 text-[#826639] transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
