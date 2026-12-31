import React from 'react';
import { Scale, Facebook, Linkedin, ArrowUp, ShieldAlert, Mail } from 'lucide-react';
import { BRAND_INFO } from '../data';

interface FooterProps {
  onScrollToSection?: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (hash: string) => {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t-2 border-[#b5945b]/30">
      
      {/* Upper footer links and brand */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 lg:py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-5 md:gap-10">
          
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <div
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => handleLinkClick('#/')}
            >
              <div className="w-10 h-10 rounded-full border border-[#b5945b]/30 flex items-center justify-center bg-slate-900 transition-colors group-hover:border-[#b5945b]">
                <Scale className="w-5 h-5 text-[#b5945b]" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg tracking-wider text-white block leading-tight">
                  LEX CLAWS
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#b5945b] font-medium block">
                  {BRAND_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Advocates and legal consultants at Tis Hazari Courts, Delhi. Clear guidance for people and businesses.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/lexclaws/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lex Claws on Facebook"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#b5945b] hover:border-transparent transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://in.linkedin.com/company/lexclaws"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lex Claws on LinkedIn"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#b5945b] hover:border-transparent transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                aria-label="Email Lex Claws"
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#b5945b] hover:border-transparent transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Col */}
          <div className="hidden md:block md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-white ">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', hash: '#/' },
                { label: 'About Us', hash: '#/about' },
                { label: 'Legal Services', hash: '#/services' },
                { label: 'Updates & Articles', hash: '#/updates' },
                { label: 'IPC to BNS Guide', hash: '#/bareacts/ipc1860' },
                { label: 'Contact Us', hash: '#/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash}
                    onClick={() => handleLinkClick(item.hash)}
                    className="cursor-pointer text-slate-400 hover:text-white hover:underline block text-left"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas col */}
          <div className="hidden md:block md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-white ">Areas of practice</h4>
            <ul className="space-y-2.5 text-sm">
              <li>Criminal cases and bail</li>
              <li>Divorce and family disputes</li>
              <li>Trademark and copyright</li>
              <li>Cyber fraud and frozen accounts</li>
              <li>Agreements and legal notices</li>
              <li>Property and civil disputes</li>
            </ul>
          </div>

          {/* Back up col */}
          <div className="hidden md:flex md:col-span-2 flex-col justify-between items-end">
            <button
              onClick={handleScrollTop}
              className="cursor-pointer p-3.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-[#b5945b] text-[#b5945b] hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>

        {/* Professional Bar Council Disclaimer (Crucial for legal websites!) */}
        <div className="mt-5 lg:mt-8 lg:pt-8 lg:border-t border-slate-900 relative">
          <div className="bg-slate-900/40 border border-slate-900 p-4 lg:p-4.5 rounded-xl space-y-1.5 text-xs lg:text-sm leading-relaxed text-slate-400">
            <div className="flex items-center gap-1.5 text-slate-400 font-sans font-semibold">
              <ShieldAlert className="w-4 h-4 text-[#b5945b]" />
              <span>Bar Council of India disclaimer</span>
            </div>
            <p>
              The rules of the Bar Council of India do not permit advocates to advertise or solicit work. This website only gives general information about Lex Claws and about the law, at the visitor's own request. Nothing here is legal advice or an invitation to engage us, and using this website or contacting us through it does not create an advocate-client relationship. Please take advice on your own facts before acting.
            </p>
          </div>
        </div>

        {/* Bottom copyright list */}
        <div className="mt-5 lg:mt-8 lg:pt-6 lg:pr-20 lg:border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>
            © {new Date().getFullYear()} Lex Claws. All rights reserved.
          </span>
          <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-1 lg:gap-4.5 text-xs lg:text-sm text-slate-400">
            <a href="#/privacy" onClick={() => handleLinkClick('#/privacy')} className="hover:underline cursor-pointer">Privacy Policy</a>
            <span>•</span>
            <a href="#/terms" onClick={() => handleLinkClick('#/terms')} className="hover:underline cursor-pointer">Terms & Conditions</a>
            <span>•</span>
            <a href="#/refund" onClick={() => handleLinkClick('#/refund')} className="hover:underline cursor-pointer">Cancellation & Refunds</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
