import React from 'react';
import { Briefcase, Home, MessageCircle, Newspaper, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data';

const TABS = [
  { label: 'Home', hash: '#/', icon: Home },
  { label: 'Services', hash: '#/services', icon: Briefcase },
  null, // WhatsApp sits in the middle
  { label: 'Updates', hash: '#/updates', icon: Newspaper },
  { label: 'Contact', hash: '#/contact', icon: Phone },
];

// Phones and tablets get an app-style tab bar with WhatsApp in the middle;
// larger screens get a single floating WhatsApp button.
export default function FloatingAssistant({ route }: { route: string }) {
  return (
    <>
      <nav aria-label="Main tabs" className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
        <ul className="mx-auto grid max-w-xl grid-cols-5 h-16">
          {TABS.map((tab) => {
            if (!tab) {
              return (
                <li key="whatsapp" className="relative">
                  <a href={BRAND_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col items-center justify-end pb-2 text-xs font-semibold text-[#2F6B55]">
                    <span className="absolute -top-3 flex w-13 h-13 items-center justify-center rounded-full bg-[#2F6B55] text-white ring-4 ring-white active:scale-95 transition-transform">
                      <MessageCircle aria-hidden="true" className="w-6 h-6" />
                    </span>
                    WhatsApp
                  </a>
                </li>
              );
            }
            const { label, hash, icon: Icon } = tab;
            const active = hash === '#/' ? route === '#/' : route.startsWith(hash);
            return (
              <li key={hash}>
                <a
                  href={hash}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => active && window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className={`flex h-full flex-col items-center justify-end gap-1 pb-2 text-xs transition-colors ${active ? 'font-semibold text-[#826639]' : 'font-medium text-slate-600'}`}
                >
                  <Icon aria-hidden="true" className="w-6 h-6" strokeWidth={active ? 2.25 : 1.75} />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <a
        href={BRAND_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 w-14 h-14 items-center justify-center rounded-full bg-[#2F6B55] hover:bg-[#265745] text-white shadow-xl transition-transform duration-300 hover:scale-105"
      >
        <MessageCircle aria-hidden="true" className="w-6 h-6" />
      </a>
    </>
  );
}
