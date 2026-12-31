import React from 'react';
import ServicesSection from '../ServicesSection';
import { Shield, Coins, Award, Scale } from 'lucide-react';

export default function ServicesShowcasePage() {
  return (
    <div className="bg-[#FCFAF6] min-h-screen pt-[105px] sm:pt-[118px]">
      {/* Intro Hero Block */}
      <div className="bg-slate-950 text-white py-16 sm:py-20 border-b-2 border-[#b5945b]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-[0.3em] text-[#b5945b] uppercase block">LEX CLAWS CATALOGUE</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">Our Services Portfolio</h1>
          <p className="text-sm text-slate-400 font-light max-w-lg mx-auto leading-relaxed">
            From company formation to intellectual property registrations, tax compliance, and court trials, we provide robust, reliable, and affordable legal support.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-slate-300 pt-3">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-[#b5945b]" /> Corporate Defense</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-[#b5945b]" /> Brand Protections</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Coins className="w-4 h-4 text-[#b5945b]" /> Statutory Tax filings</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Scale className="w-4 h-4 text-[#b5945b]" /> Trial Advocacy</span>
          </div>
        </div>
      </div>

      {/* Categorized Services section */}
      <ServicesSection showAllByDefault={true} />
    </div>
  );
}
