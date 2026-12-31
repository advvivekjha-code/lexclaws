import React, { useState, useEffect } from 'react';
import { Scale, Menu, X, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data';

interface HeaderProps {
  currentRoute?: string;
}

export default function Header({ currentRoute: propRoute }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [localRoute, setLocalRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleHashChange = () => {
      setLocalRoute(window.location.hash || '#/');
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Lock page scroll behind the open mobile menu, and let Escape close it.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const currentRoute = propRoute || localRoute;

  const navItems = [
    { id: 'hero', label: 'Home', hash: '#/' },
    { id: 'about', label: 'About', hash: '#/about' },
    { id: 'services', label: 'Services', hash: '#/services' },
    { id: 'blogs', label: 'Updates', hash: '#/updates' },
    { id: 'contact', label: 'Contact', hash: '#/contact' },
  ];

  const isItemActive = (itemId: string) => {
    const cleanRoute = currentRoute.replace('#/', '');
    if (itemId === 'hero' && (cleanRoute === '' || cleanRoute === '/')) return true;
    if (itemId === 'about' && cleanRoute === 'about') return true;
    if (itemId === 'services' && (cleanRoute === 'services' || cleanRoute.startsWith('services/'))) return true;
    if (itemId === 'blogs' && (cleanRoute === 'updates' || cleanRoute === 'blogs' || cleanRoute.startsWith('updates/') || cleanRoute.startsWith('blog/'))) return true;
    if (itemId === 'contact' && cleanRoute === 'contact') return true;
    return false;
  };

  const handleNavClick = (hash: string) => {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header
      id="app-header"
      className="fixed top-0 left-0 w-full z-45 flex flex-col"
    >
      {/* Upper Announcement Information bar */}
      <div 
        className={`hidden lg:flex bg-slate-900 text-white text-xs text-center border-b border-white/5 items-center justify-center gap-2 transition-all duration-350 ease-in-out overflow-hidden relative z-50 ${
          isScrolled 
            ? 'max-h-0 py-0 opacity-0 border-b-0' 
            : 'max-h-12 py-2 px-3 sm:py-2.5 sm:px-4 opacity-100'
        }`}
      >
        <Scale className="w-3.5 h-3.5 text-[#b5945b] flex-shrink-0" />
        <span className="truncate">Tis Hazari Courts, Delhi. {BRAND_INFO.hours}</span>
      </div>

      {/* Main Sticky Navbar portion */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FCFAF6]/90 backdrop-blur-md border-b border-[#b5945b]/10 py-2 lg:py-2.5 shadow-sm'
            : 'bg-[#FCFAF6] border-b border-transparent py-2 lg:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <a
              href="#/"
              aria-label="Lex Claws home"
              id="header-brand"
              className="flex items-center gap-2 cursor-pointer group flex-shrink-0"
              onClick={() => handleNavClick('#/')}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#b5945b]/30 flex items-center justify-center bg-[#F5F1E6] transition-transform duration-300 group-hover:rotate-12">
                <Scale className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#826639]" />
              </div>
              <div className="leading-tight">
                <span className="font-serif font-bold text-lg sm:text-xl tracking-wider text-slate-900 block leading-tight">
                  LEX CLAWS
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#826639] font-sans font-medium block">
                  {BRAND_INFO.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation - Responsive font size and gap spacing */}
            <nav id="desktop-nav" className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.hash}
                  aria-current={isItemActive(item.id) ? 'page' : undefined}
                  onClick={() => handleNavClick(item.hash)}
                  className={`text-sm xl:text-base font-semibold transition-colors relative py-1 cursor-pointer ${
                    isItemActive(item.id)
                      ? 'text-[#826639]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isItemActive(item.id) && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#826639] rounded" />
                  )}
                </a>
              ))}
            </nav>

            {/* Extra CTAs - Adapts to avoid overcrowding on 1024px screens */}
            <div id="header-cta" className="hidden lg:flex items-center gap-3 xl:gap-4 flex-shrink-0">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="hidden xl:flex items-center gap-1.5 text-xs text-slate-700 hover:text-[#826639] font-medium transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#826639]" />
                <span>{BRAND_INFO.phone}</span>
              </a>
              <a
                href="#/contact"
                onClick={() => handleNavClick('#/contact')}
                className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-sm font-semibold py-2.5 px-4 xl:px-5 rounded-lg transition-all duration-300 shadow-sm hover:shadow-[#b5945b]/10 hover:shadow-md text-white"
              >
                Book a consultation
              </a>
            </div>

            {/* Mobile Menu Toggler */}
            <div className="lg:hidden flex items-center gap-1">
              <a href={`tel:${BRAND_INFO.phone}`} aria-label="Call us" className="flex w-11 h-11 items-center justify-center rounded-full bg-[#F5F1E6] text-[#826639] active:scale-95 transition-transform">
                <Phone aria-hidden="true" className="w-5 h-5" />
              </a>
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-11 h-11 items-center justify-center text-slate-800 hover:text-[#826639]"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-overlay"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          id="mobile-nav-overlay"
          className={`fixed inset-x-0 bottom-0 bg-[#FCFAF6] z-30 lg:hidden overflow-y-auto animate-fade-in py-6 px-4 flex flex-col justify-between transition-all duration-300 top-[60px]`}
        >
          <div className="space-y-3">
            {[...navItems, { id: 'ipc', label: 'IPC to BNS guide', hash: '#/bareacts/ipc1860' }].map((item) => (
              <a
                key={item.id}
                href={item.hash}
                  aria-current={isItemActive(item.id) ? 'page' : undefined}
                  onClick={() => handleNavClick(item.hash)}
                className={`w-full text-left font-serif text-lg py-3 px-4 rounded-md transition-all flex items-center justify-between ${
                  isItemActive(item.id)
                    ? 'bg-[#F5F1E6]/40 text-[#826639] font-semibold border-l-2 border-[#b5945b]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="border-t border-[#b5945b]/10 pt-6 pb-12 space-y-4">
            <div className="text-center text-xs text-slate-500 font-sans tracking-wide">
              {BRAND_INFO.tagline} • {BRAND_INFO.location}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${BRAND_INFO.phone}`}
                className="flex items-center justify-center gap-2 border border-slate-350 hover:border-[#b5945b] text-slate-800 text-xs font-semibold py-3 px-4 rounded text-center transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#826639]" />
                Call us
              </a>
              <a
                href="#/contact"
                onClick={() => handleNavClick('#/contact')}
                className="bg-slate-900 hover:bg-[#826639] text-white text-xs font-semibold py-3 px-4 rounded text-center transition-colors"
              >
                Book a consultation
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
