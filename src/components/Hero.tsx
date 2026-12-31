import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, FileText, Lock, MessageCircle, Phone, Wallet } from 'lucide-react';
import { BRAND_INFO } from '../data';
import { PROBLEMS } from '../problems';
import CourtBackdrop from './CourtBackdrop';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const ASSURANCES = [
  { icon: Lock, short: 'Private', text: 'Your matter stays private' },
  { icon: Wallet, short: 'Fees told first', text: 'Fees told before work starts' },
  { icon: FileText, short: 'Hindi or English', text: 'Explained in Hindi or English' },
];

export default function Hero({ onChooseProblem }: { onChooseProblem: (id: string) => void }) {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#12151d] text-white pt-22 lg:pt-42">
      <div className="relative">
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-x-0 bottom-0 -top-8 pointer-events-none"
        >
          <CourtBackdrop className="absolute bottom-0 h-[78%] lg:h-full -right-40 sm:-right-24 xl:-right-10 2xl:right-24 w-auto max-w-none opacity-30 lg:opacity-40 xl:opacity-100" />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#12151d] from-60% to-transparent" />
        </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-14 lg:pb-14">
          <motion.p {...rise(0)} className="flex items-center gap-3 text-sm font-semibold text-[#d3bf97]">
            <span aria-hidden="true" className="w-8 h-px bg-current" />
            Advocates at Tis Hazari Courts, Delhi
          </motion.p>
          <motion.h1 {...rise(0.08)} className="mt-3 lg:mt-5 font-serif font-bold text-[2.25rem] sm:text-5xl xl:text-6xl leading-[1.1] tracking-tight">
            Facing a legal problem?<br />
            <span className="text-[#d3bf97]">You are not alone.</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-4 lg:mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
            <span className="hidden lg:inline">A frozen account, a police notice, a fight at home or money that will not come back. </span>
            Tell us what happened. An advocate will read your papers, explain where you stand and show you the way forward.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 lg:mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={BRAND_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#d3bf97] hover:bg-[#e2d2b0] text-[#12151d] px-7 py-4 text-base font-semibold transition-colors active:scale-[0.98]"
            >
              <MessageCircle aria-hidden="true" className="w-5 h-5" />
              Tell us your problem
            </a>
            <a
              href={`tel:${BRAND_INFO.phone}`}
              className="hidden lg:inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-[#12151d]/60 hover:border-[#d3bf97] hover:text-[#d3bf97] px-7 py-4 text-base font-semibold transition-colors"
            >
              <Phone aria-hidden="true" className="w-5 h-5" />
              {BRAND_INFO.phone}
            </a>
          </motion.div>
          <motion.ul {...rise(0.32)} className="mt-5 lg:mt-8 flex flex-wrap gap-x-5 lg:gap-x-7 gap-y-2.5 text-sm text-slate-200">
            {ASSURANCES.map(({ icon: Icon, short, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="w-4 h-4 text-[#d3bf97] shrink-0" />
                <span className="lg:hidden">{short}</span>
                <span className="hidden lg:inline">{text}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
      </div>

      <motion.div {...rise(0.4)} className="hidden lg:block relative border-t border-white/15 bg-[#0c0e14]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:flex items-center gap-5">
          <p className="flex items-center gap-2 shrink-0 text-sm font-semibold text-[#d3bf97]">
            Choose your problem
            <ArrowDown aria-hidden="true" className="w-4 h-4" />
          </p>
          <div className="mt-3 lg:mt-0 flex flex-wrap gap-2">
            {PROBLEMS.slice(0, 6).map(({ id, icon: Icon, short }) => (
              <button
                key={id}
                type="button"
                onClick={() => onChooseProblem(id)}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-2.5 text-sm text-white hover:border-[#d3bf97] hover:text-[#d3bf97] transition-colors"
              >
                <Icon aria-hidden="true" className="w-4 h-4 text-[#d3bf97]" />
                {short}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
