import React from 'react';

// Navy title band at the top of inner pages. Top padding clears the fixed header.
export default function PageHeader({ label, title, intro }: {
  label: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="bg-[#12151d] pt-20 pb-6 lg:pt-44 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <p className="hidden lg:flex items-center gap-3 text-sm font-semibold text-[#d3bf97]">
          <span aria-hidden="true" className="w-8 h-px bg-current" />
          {label}
        </p>
        <h1 className="lg:mt-3 font-serif text-3xl lg:text-5xl text-white font-bold tracking-tight text-balance">{title}</h1>
        <p className="mt-2 lg:mt-4 text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed">{intro}</p>
      </div>
    </div>
  );
}
