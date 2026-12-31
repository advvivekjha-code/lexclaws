import React from 'react';
import Reveal from './Reveal';

export default function SectionHeading({ label, title, intro, dark = false }: {
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-2xl mb-5 lg:mb-10">
      <p className={`hidden lg:flex items-center gap-3 text-sm font-semibold ${dark ? 'text-[#d3bf97]' : 'text-[#826639]'}`}>
        <span aria-hidden="true" className="w-8 h-px bg-current" />
        {label}
      </p>
      <h2 className={`lg:mt-3 font-serif font-bold text-2xl lg:text-4xl tracking-tight text-balance ${dark ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-1.5 lg:mt-3 text-sm lg:text-base leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{intro}</p>
      )}
    </Reveal>
  );
}
