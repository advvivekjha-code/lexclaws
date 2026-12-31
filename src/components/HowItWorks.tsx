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
    <section id="how-it-works" className="py-14 md:py-20 bg-[#12151d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          label="Our promise"
          title="How we work with you"
          intro="No honest lawyer can promise you a win. This is what we can promise."
        />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.1} className="flex lg:block gap-5 border-t border-white/20 pt-5">
                <span aria-hidden="true" className="w-6 font-serif text-3xl leading-none font-bold text-[#d3bf97]">{index + 1}</span>
                <div>
                  <h3 className="lg:mt-4 font-semibold text-lg leading-tight text-white">{step.title}</h3>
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
