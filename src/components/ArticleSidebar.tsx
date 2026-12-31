import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getArticleAdvice } from '../articleAdvice';
import { BLOGS_DATA } from '../data';
import { useWordPressPosts } from '../hooks/useWordPressPosts';
import { BlogPost } from '../types';

export default function ArticleSidebar({ post }: { post: BlogPost }) {
  const { posts, configured } = useWordPressPosts();
  const advice = getArticleAdvice(post.title);

  // Same-category articles first, then the most recent others.
  const others = (configured ? posts : BLOGS_DATA).filter((item) => item.id !== post.id);
  const related = [
    ...others.filter((item) => item.category === post.category),
    ...others.filter((item) => item.category !== post.category),
  ].slice(0, 3);

  if (!advice && related.length === 0) return null;

  return (
    <aside aria-label="Related advice" className="space-y-6 lg:sticky lg:top-24">
      {advice && (
        <section className="bg-white border border-[#b5945b]/30 rounded-3xl p-6 shadow-sm">
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#826639]">Quick advice</p>
          <h2 className="font-serif font-bold text-xl text-slate-900 mt-1 mb-4">{advice.heading}</h2>
          <ul className="space-y-3">
            {advice.points.map((point) => (
              <li key={point} className="flex gap-2.5 items-start text-sm text-slate-600 leading-relaxed">
                <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#826639] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-5 pt-4 border-t border-slate-100">
            General information only. Speak to an advocate about your own case.
          </p>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-[#FAF8F5] border border-[#b5945b]/25 rounded-3xl p-6">
          <h2 className="font-serif font-bold text-lg text-slate-900 mb-2">More articles</h2>
          <ul className="divide-y divide-[#b5945b]/15">
            {related.map((item) => (
              <li key={item.id}>
                <a href={`#/updates/${item.id}`} className="group flex items-start justify-between gap-3 py-3 text-sm font-semibold text-slate-700 hover:text-[#826639] transition-colors">
                  <span>{item.title}</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5 text-[#826639] transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}
