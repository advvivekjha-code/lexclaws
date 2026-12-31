import React from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { PROBLEMS, problemWhatsApp } from '../problems';
import SectionHeading from './SectionHeading';

type Problem = (typeof PROBLEMS)[number];

function ProblemDetail({ problem }: { problem: Problem; key?: React.Key }) {
  return (
    <div className="animate-fade-in">
      <p className="text-base lg:text-xl leading-relaxed text-slate-800">{problem.worry}</p>
      <dl className="mt-4 lg:mt-8 grid lg:grid-cols-2 gap-4 lg:gap-8 text-sm lg:text-base leading-relaxed text-slate-600">
        <div className="border-l-2 border-[#b5945b] pl-4">
          <dt className="font-semibold text-slate-900">Do this now</dt>
          <dd className="mt-1">{problem.now}</dd>
        </div>
        <div className="border-l-2 border-[#b5945b] pl-4">
          <dt className="font-semibold text-slate-900">How we help</dt>
          <dd className="mt-1">{problem.help}</dd>
        </div>
      </dl>
      <a
        href={problemWhatsApp(problem.short)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 lg:mt-9 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#826639] transition-colors"
      >
        <MessageCircle aria-hidden="true" className="w-4 h-4" />
        Talk to us about this
      </a>
    </div>
  );
}

// One list of problems. Phones open the answer under the row; wide screens
// show it in the panel beside the list, which always has one selected.
export default function ProblemsSection({ active, onSelect }: {
  active: string | null;
  onSelect: (id: string | null) => void;
}) {
  const shown = PROBLEMS.find((problem) => problem.id === active) ?? PROBLEMS[0];
  const ShownIcon = shown.icon;

  return (
    <section id="problems" className="scroll-mt-14 py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Start here" title="What are you facing?" />
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <ul className="lg:col-span-4 border-t border-slate-200">
            {PROBLEMS.map((problem) => {
              const { id, icon: Icon, title } = problem;
              const open = active === id;
              const selected = shown.id === id;
              return (
                <li key={id} id={`problem-${id}`} className="scroll-mt-20 border-b border-slate-200">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => onSelect(open ? null : id)}
                    className={`group w-full flex items-center gap-3.5 py-3.5 text-left cursor-pointer font-semibold text-base transition-colors hover:text-[#826639] ${open ? 'text-[#826639]' : 'text-slate-800'} ${selected ? 'lg:text-[#826639]' : ''}`}
                  >
                    <Icon aria-hidden="true" className="w-5 h-5 shrink-0 text-[#826639]" />
                    <span className="flex-1">{title}</span>
                    <ChevronDown aria-hidden="true" className={`w-4 h-4 shrink-0 text-[#826639] transition-transform duration-300 lg:-rotate-90 ${open ? 'rotate-180' : ''} ${selected ? 'lg:opacity-100' : 'lg:opacity-0 lg:group-hover:opacity-50'}`} />
                  </button>
                  {open && (
                    <div className="lg:hidden pb-6">
                      <ProblemDetail problem={problem} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div aria-live="polite" className="hidden lg:flex lg:col-span-8 flex-col justify-center rounded-2xl bg-[#F8F5EE] p-12 xl:p-14">
            <h3 className="mb-5 flex items-center gap-4 font-serif font-bold text-3xl text-slate-900">
              <ShownIcon aria-hidden="true" className="w-8 h-8 text-[#826639]" />
              {shown.title}
            </h3>
            <ProblemDetail key={shown.id} problem={shown} />
          </div>
        </div>
        <p className="mt-6 text-sm text-slate-500">General information only. What applies to you depends on the facts of your case.</p>
      </div>
    </section>
  );
}
