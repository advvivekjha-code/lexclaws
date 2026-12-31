import React from 'react';
import { Eye, Lock, MessagesSquare, UserCheck, Video, Wallet } from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Eye, Lock, MessagesSquare, UserCheck, Video, Wallet,
};

export default function WhyChooseUs() {
  return (
    <section id="choose-us" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Our promise" title="What we promise you" intro="No honest lawyer can promise you a win. This is what we can promise, in every matter." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9">
          {WHY_CHOOSE_US_DATA.map((item, index) => {
            const Icon = iconMap[item.icon] || Eye;
            return (
              <Reveal key={item.title} delay={(index % 3) * 0.08} className="flex gap-4">
                <Icon aria-hidden="true" className="w-6 h-6 shrink-0 mt-0.5 text-[#826639]" />
                <div>
                  <h3 className="font-semibold text-lg text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
