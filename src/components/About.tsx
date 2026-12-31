import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#F5F1E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-x-12">
        <div className="lg:col-span-6">
          <SectionHeading label="About Lex Claws" title="We know this is not easy for you" />
        </div>
        <Reveal delay={0.1} className="lg:col-span-6 space-y-5 text-base leading-relaxed text-slate-700">
          <p>
            Most people come to a lawyer on one of the hardest days of their life. They need someone to listen first, and then explain things clearly. Lex Claws was founded in Delhi in {BRAND_INFO.founded} to do that for families, employees, shop owners and startups.
          </p>
          <p>{BRAND_INFO.mission}</p>
          <a href="#/about" className="group inline-flex items-center gap-2 font-semibold text-[#826639] hover:underline">
            Meet the team
            <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
