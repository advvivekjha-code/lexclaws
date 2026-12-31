import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const STEPS = [
  { title: 'Tell us what happened', text: 'A few lines in Hindi or English are enough. What you share stays private.' },
  { title: 'Get an honest view', text: 'An advocate reads your papers and explains your options and risks in simple words.' },
  { title: 'Know the cost first', text: 'We tell you our fees and the likely court charges. Then you decide, without pressure.' },
  { title: 'We take it forward', text: 'We handle the drafting, filing and court work, and keep you updated on every date.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-8 lg:py-20 bg-[#12151d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          label="Our promise"
          title="How we work with you"
          intro="No honest lawyer can promise you a win. This is what we can promise."
        />
        <ol className="flex lg:grid lg:grid-cols-4 gap-3 lg:gap-8 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 scroll-px-4 sm:scroll-px-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory [scrollbar-width:none]">
          {STEPS.map((step, index) => (
            <li key={step.title} className="w-[76%] sm:w-[44%] lg:w-auto shrink-0 snap-start">
              <Reveal delay={index * 0.1} className="h-full rounded-2xl lg:rounded-none bg-white/[0.07] lg:bg-transparent p-5 lg:p-0 lg:pt-5 lg:border-t border-white/20">
                <span aria-hidden="true" className="block font-serif text-3xl leading-none font-bold text-[#d3bf97]">{index + 1}</span>
                <div>
                  <h3 className="mt-3 lg:mt-4 font-semibold text-lg leading-tight text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
