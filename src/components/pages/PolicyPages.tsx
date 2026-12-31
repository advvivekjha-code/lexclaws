import React, { useState, useEffect } from 'react';
import { PRIVACY_POLICY, TERMS_OF_SERVICE, REFUND_POLICY, BRAND_INFO } from '../../data';
import { FileText, ShieldAlert, Coins, HelpCircle } from 'lucide-react';
import MarkdownRenderer from '../MarkdownRenderer';

export default function PolicyPages() {
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | 'refund' | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('/privacy')) {
        setPolicyType('privacy');
      } else if (hash.includes('/terms')) {
        setPolicyType('terms');
      } else if (hash.includes('/refund')) {
        setPolicyType('refund');
      } else {
        setPolicyType(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (!policyType) {
    return (
      <div className="pt-20 pb-10 lg:pt-40 lg:pb-28 bg-[#FCFAF6] min-h-screen flex flex-col items-center justify-center text-center px-4">
        <ShieldAlert className="w-14 h-14 text-amber-600 mb-4 animate-pulse" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Page not found</h2>
        <p className="text-sm text-slate-500 font-sans max-w-sm mt-1 mb-6">
          This page does not exist or has moved.
        </p>
        <button
          onClick={() => { window.location.hash = '#/'; }}
          className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold py-3 px-5 rounded-lg transition-colors"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const getPolicyContentAndTitle = () => {
    switch (policyType) {
      case 'privacy':
        return {
          title: 'Privacy & Protection Policy',
          tagline: 'How we handle your data',
          icon: ShieldAlert,
          content: PRIVACY_POLICY
        };
      case 'terms':
        return {
          title: 'Terms & Conditions of Service',
          tagline: 'Rules for using this website',
          icon: FileText,
          content: TERMS_OF_SERVICE
        };
      case 'refund':
        return {
          title: 'Cancellation & Refund Terms',
          tagline: 'When and how refunds work',
          icon: Coins,
          content: REFUND_POLICY
        };
    }
  };

  const doc = getPolicyContentAndTitle();
  const IconComponent = doc.icon;

  return (
    <div className="pt-20 pb-10 lg:pt-40 lg:pb-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
        
        {/* Policy Document Card */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-9 md:p-12 shadow-sm space-y-6">
          {/* Header */}
          <div className="flex gap-4.5 items-center border-b border-slate-100 pb-6">
            <div className="w-12 h-12 rounded-xl bg-[#F5F1E6] flex items-center justify-center shrink-0 text-[#826639]">
              <IconComponent className="w-6 h-6" />
            </div>
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-[#826639]">
                {doc.tagline}
              </span>
              <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                {doc.title}
              </h1>
            </div>
          </div>

          {/* Render Markdown Content */}
          <div className="prose prose-slate max-w-none text-slate-700 font-serif leading-relaxed">
            <MarkdownRenderer content={doc.content} />
          </div>
        </div>

        {/* Regulatory Note Card */}
        <div className="bg-[#FAF8F5] border border-slate-150 rounded-3xl p-6 sm:p-8 text-sm leading-relaxed text-slate-500 flex items-start gap-4">
          <HelpCircle className="w-5 h-5 text-[#826639] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-sans font-semibold text-slate-700 block ">Changes to this policy</span>
            <p>
              We may update this page when the law or our services change. Contact us at <strong>{BRAND_INFO.email}</strong> with any questions.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
