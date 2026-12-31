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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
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
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#b5945b] font-medium block">
                  {BRAND_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Bridging the gap between people and the legal system with professional excellence, transparent timelines, and strict privacy. Registered and based in New Delhi, India.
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
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-white tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Home', hash: '#/' },
                { label: 'About Us', hash: '#/about' },
                { label: 'Legal Services', hash: '#/services' },
                { label: 'Updates & Articles', hash: '#/updates' },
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
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-white tracking-widest uppercase">Specialties</h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>Criminal Law Defense & Bail</li>
              <li>Family Dispute Resolutions</li>
              <li>Trademark & Intellectual Property</li>
              <li>Cyber Compliances & Cybercell complaints</li>
              <li>Contracts drafting & statutory notices</li>
              <li>Civil Property partitions</li>
            </ul>
          </div>

          {/* Back up col */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <button
              onClick={handleScrollTop}
              className="cursor-pointer p-3.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-[#b5945b] text-[#b5945b] hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4.5 h-4.5" />
            </button>

            <div className="text-[10px] text-slate-500 font-mono text-left md:text-right mt-6 md:mt-0">
              <p>Platform Reg. India</p>
              <p>Chamber ID DL-999</p>
            </div>
          </div>

        </div>

        {/* Professional Bar Council Disclaimer (Crucial for legal websites!) */}
        <div className="mt-12 pt-8 border-t border-slate-900 relative">
          <div className="bg-slate-900/40 border border-slate-900 p-4.5 rounded-xl space-y-2 text-[11px] leading-relaxed text-slate-500 font-light">
            <div className="flex items-center gap-1.5 text-slate-400 font-sans font-semibold">
              <ShieldAlert className="w-4 h-4 text-[#b5945b]" />
              <span>BAR COUNCIL OF INDIA DISCLAIMER</span>
            </div>
            <p>
              As per the rules of the Bar Council of India, solicitors are strictly governed from seeking clients, advertising, or promoting professional services. This website is created solely for administrative convenience, legal updates, client self-directed inquiry assistance, and as a public information portal. The information, draft tools, or articles displayed herein are requested directly by the site visitor; they do not constitute formal solicitations, lawyer-client agreements, or legal advisory. Lex Claws takes zero liability for decisions made using general self-directed informational blogs.
            </p>
          </div>
        </div>

        {/* Bottom copyright list */}
        <div className="mt-8 pt-6 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>
            © {new Date().getFullYear()} Lex Claws. All rights reserved.
          </span>
          <div className="flex flex-wrap gap-4.5 text-[11px] text-slate-500 font-light">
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
