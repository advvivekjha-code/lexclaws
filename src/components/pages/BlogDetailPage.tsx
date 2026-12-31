import React, { useState, useEffect } from 'react';
import { BLOGS_DATA, BRAND_INFO } from '../../data';
import { ArrowLeft, Calendar, Clock, MessageCircle, Phone, HelpCircle, BookOpen } from 'lucide-react';
import MarkdownRenderer from '../MarkdownRenderer';
import ArticleSidebar from '../ArticleSidebar';
import ContactPopups from '../ContactPopups';
import { useWordPressPost } from '../../hooks/useWordPressPosts';
import { useSeo } from '../../hooks/useSeo';

export default function BlogDetailPage() {
  const [postId, setPostId] = useState(() => window.location.hash.split('/').pop() ?? '');
  const [popupState, setPopupState] = useState<{ isOpen: boolean; type: 'call' | 'whatsapp' | null; contextName: string }>({
    isOpen: false,
    type: null,
    contextName: ''
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash; // e.g. "#/updates/account-freeze"
      const segments = hash.split('/');
      setPostId(segments[segments.length - 1]);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const { post: wordPressPost, loading, error, configured } = useWordPressPost(postId);
  const post = configured ? wordPressPost : BLOGS_DATA.find((item) => item.id === postId) ?? null;

  useSeo({
    title: post ? `${post.title} | Lex Claws` : 'Legal Article | Lex Claws',
    description: post?.excerpt || 'Legal guidance and updates from Lex Claws.',
    image: post?.coverImage,
    structuredData: post ? {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: post.coverImage,
      datePublished: post.publishedAt || post.date,
      author: { '@type': 'Organization', name: 'Lex Claws' },
      publisher: { '@type': 'Organization', name: 'Lex Claws' },
      mainEntityOfPage: `${window.location.origin}/#/updates/${post.id}`,
    } : undefined,
  });

  if (loading) {
    return (
      <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen flex items-center justify-center text-center px-4">
        <p className="text-sm text-slate-500 font-sans font-light">Loading article…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen flex flex-col items-center justify-center text-center px-4">
        <HelpCircle className="w-14 h-14 text-[#826639] mb-4" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Article Unavailable</h2>
        <p className="text-sm text-slate-500 font-sans max-w-sm mt-1 mb-6 font-light">{error}</p>
        <button onClick={() => { window.location.hash = '#/updates'; }} className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-lg transition-colors">
          View All Updates
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen flex flex-col items-center justify-center text-center px-4">
        <HelpCircle className="w-14 h-14 text-[#826639] mb-4 animate-pulse" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">Legal Article Not Found</h2>
        <p className="text-sm text-slate-500 font-sans max-w-sm mt-1 mb-6 font-light">
          The requested article has been relocated or is currently undergoing regulatory review.
        </p>
        <button
          onClick={() => { window.location.hash = '#/updates'; }}
          className="cursor-pointer bg-slate-900 hover:bg-[#826639] text-white text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-lg transition-colors"
        >
          View All Updates
        </button>
      </div>
    );
  }

  const openPopup = (type: 'call' | 'whatsapp') => {
    setPopupState({
      isOpen: true,
      type,
      contextName: `Article: ${post.title}`
    });
  };

  return (
    <div className="pt-36 pb-24 sm:pt-40 sm:pb-28 bg-[#FCFAF6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Back Link */}
        <div>
          <button
            onClick={() => { window.location.hash = '#/updates'; }}
            className="cursor-pointer group flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#826639] font-semibold transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Updates</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-8 items-start">
        {/* Article Details Container */}
        <article className="min-w-0 lg:col-span-8 bg-white border border-slate-150 rounded-3xl p-6 sm:p-9 md:p-12 shadow-sm space-y-6">
          {/* Header Row */}
          <div className="space-y-4">
            <span className="text-[10px] font-mono font-bold tracking-wider text-[#826639] bg-[#FAF8F5] border border-[#b5945b]/20 px-3 py-1 rounded-full uppercase">
              {post.category}
            </span>

            <h1 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
              {post.title}
            </h1>

            {/* Author/Date Row */}
            <div className="flex flex-wrap items-center gap-4.5 pt-1.5 border-b border-slate-100 pb-5 text-xs text-slate-400 font-light">
              <span className="flex items-center gap-1.5 font-semibold text-slate-500">
                <BookOpen className="w-4 h-4 text-[#826639]" />
                <span>Lex Claws Senior Advocate Panel</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold">
                <Calendar className="w-3.5 h-3.5" />
                <span>{post.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </span>
            </div>
          </div>

          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.coverImageAlt || post.title}
              className="w-full max-h-[540px] object-cover rounded-2xl border border-slate-100"
              decoding="async"
            />
          )}

          {/* Render Markdown Content */}
          <div className="prose prose-slate max-w-none text-slate-700 font-serif leading-relaxed">
            <MarkdownRenderer content={post.content} />
          </div>
        </article>

        <div className="lg:col-span-4 lg:row-span-2 h-full">
          <ArticleSidebar post={post} />
        </div>

        {/* Context-aware Consult Box */}
        <div className="lg:col-span-8 bg-[#FAF8F5] border border-[#b5945b]/25 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <h4 className="font-serif font-bold text-lg sm:text-xl text-slate-900">
              Facing issues regarding: <span className="text-[#826639]">{post.category}</span>?
            </h4>
            <p className="text-sm text-slate-500 font-sans font-light leading-relaxed">
              Our legal panel can draft custom cease-and-desist warning letters, coordinate with nodal officers, file appeals in trial courts, or arrange mutual dispute mediation sessions immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <button
              onClick={() => openPopup('call')}
              className="cursor-pointer bg-white hover:bg-slate-50 border border-slate-200/80 rounded-xl py-3 px-4 flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-slate-700 hover:text-slate-950 transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 text-[#826639]" />
              <span>Call Senior Counsel Desk</span>
            </button>

            <button
              onClick={() => openPopup('whatsapp')}
              className="cursor-pointer bg-[#00A86B] hover:bg-[#00965E] rounded-xl py-3 px-4 flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white transition-all shadow-md shadow-emerald-500/10"
            >
              <MessageCircle className="w-4 h-4 fill-white text-[#00A86B]" style={{ stroke: '#00A86B' }} />
              <span>WhatsApp Counsel Instantly</span>
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* Render Dynamic Contact Popups */}
      <ContactPopups
        isOpen={popupState.isOpen}
        type={popupState.type}
        contextName={popupState.contextName}
        onClose={() => setPopupState({ isOpen: false, type: null, contextName: '' })}
      />
    </div>
  );
}
