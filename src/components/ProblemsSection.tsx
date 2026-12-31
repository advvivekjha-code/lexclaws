import React from 'react';
import { ChevronRight, MessageCircle } from 'lucide-react';
import { PROBLEMS, problemWhatsApp } from '../problems';
import BottomSheet from './BottomSheet';
import SectionHeading from './SectionHeading';

type Problem = (typeof PROBLEMS)[number];

function ProblemDetail({ problem }: { problem: Problem; key?: React.Key }) {
  return (
    <div className="lg:animate-fade-in">
      <p className="text-base lg:text-xl leading-relaxed text-slate-800">{problem.worry}</p>
      <dl className="mt-4 lg:mt-8 grid lg:grid-cols-2 gap-4 lg:gap-8 text-base leading-relaxed text-slate-600">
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
        className="mt-6 lg:mt-9 w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 lg:py-3.5 text-base lg:text-sm font-semibold text-white hover:bg-[#826639] transition-colors"
      >
        <MessageCircle aria-hidden="true" className="w-4 h-4" />
        Talk to us about this
      </a>
    </div>
  );
}

// Phones: a grid of icons, each opening a sheet. Wide screens: a list with the
// answer beside it.
export default function ProblemsSection({ active, onSelect, sheet, onOpenSheet, onCloseSheet }: {
  active: string;
  onSelect: (id: string) => void;
  sheet: string | null;
  onOpenSheet: (id: string) => void;
  onCloseSheet: () => void;
}) {
  const shown = PROBLEMS.find((problem) => problem.id === active) ?? PROBLEMS[0];
  const ShownIcon = shown.icon;
  const inSheet = PROBLEMS.find((problem) => problem.id === sheet);
  const SheetIcon = inSheet?.icon;

  return (
    <section id="problems" className="relative scroll-mt-14 rounded-t-3xl lg:rounded-none -mt-6 lg:mt-0 pt-7 pb-8 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Start here" title="What are you facing?" />

        <ul className="lg:hidden grid grid-cols-3 gap-2.5">
          {PROBLEMS.map(({ id, icon: Icon, tile }) => (
            <li key={id}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpenSheet(id)}
                className="flex h-full w-full min-h-[104px] flex-col items-center justify-center gap-2.5 rounded-2xl bg-[#F8F5EE] px-1.5 py-3 text-center text-sm leading-tight font-semibold text-slate-800 active:scale-95 active:bg-[#F0EADB] transition"
              >
                <Icon aria-hidden="true" className="w-6 h-6 text-[#826639]" strokeWidth={1.75} />
                {tile}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:grid grid-cols-12 gap-12">
          <ul className="col-span-4 border-t border-slate-200">
            {PROBLEMS.map(({ id, icon: Icon, title }) => {
              const selected = shown.id === id;
              return (
                <li key={id} className="border-b border-slate-200">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelect(id)}
                    className={`group w-full flex items-center gap-3.5 py-3.5 text-left cursor-pointer font-semibold text-base transition-colors hover:text-[#826639] ${selected ? 'text-[#826639]' : 'text-slate-800'}`}
                  >
                    <Icon aria-hidden="true" className="w-5 h-5 shrink-0 text-[#826639]" />
                    <span className="flex-1">{title}</span>
                    <ChevronRight aria-hidden="true" className={`w-4 h-4 shrink-0 text-[#826639] ${selected ? '' : 'opacity-0 group-hover:opacity-50'}`} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite" className="col-span-8 flex flex-col justify-center rounded-2xl bg-[#F8F5EE] p-12 xl:p-14">
            <h3 className="mb-5 flex items-center gap-4 font-serif font-bold text-3xl text-slate-900">
              <ShownIcon aria-hidden="true" className="w-8 h-8 text-[#826639]" />
              {shown.title}
            </h3>
            <ProblemDetail key={shown.id} problem={shown} />
          </div>
        </div>

        <p className="mt-4 lg:mt-6 text-xs lg:text-sm text-slate-500">General information only. What applies to you depends on the facts of your case.</p>
      </div>

      <BottomSheet
        open={!!inSheet}
        title={inSheet?.title ?? ''}
        icon={SheetIcon ? <SheetIcon className="w-5 h-5" /> : null}
        onClose={onCloseSheet}
      >
        {inSheet && <ProblemDetail problem={inSheet} />}
      </BottomSheet>
    </section>
  );
}
