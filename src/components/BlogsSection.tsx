import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, Clock, BookOpen, X, ArrowLeft, HeartHandshake, Eye, Share2 } from 'lucide-react';
import { BLOGS_DATA } from '../data';
import { BlogPost } from '../types';

export default function BlogsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const categories = ['All', 'Civil Law', 'Family Law', 'Cyber Security', 'Intellectual Property'];

  const filteredPosts = BLOGS_DATA.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blogs" className="py-20 md:py-28 bg-[#FCFAF6] border-b border-[#b5945b]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#826639] font-sans font-semibold">
            Corporate Awareness
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold tracking-tight">
            Legal Updates & News
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-md mx-auto">
            Stay updated with recent court judgments, consumer rights guidelines, and brand protection blueprints.
          </p>
          <div className="w-12 h-1 bg-[#b5945b] mx-auto rounded-full" />
        </div>

        {/* Search and Category Control Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 bg-white p-4 rounded-2xl border border-slate-150 shadow-sm">
          {/* Categories select row */}
          <div className="flex flex-wrap items-center gap-1.5 self-start md:self-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer px-3.5 py-1.5 rounded-full text-[11px] font-sans font-semibold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#F5F1E6] text-[#826639] border border-[#b5945b]/30'
                    : 'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search legal updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-sans pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-[#b5945b] focus:ring-1 focus:ring-[#b5945b]/20 bg-slate-50"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-[13px]" />
          </div>
        </div>

        {/* Blogs grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-slate-150 rounded-2xl p-6 flex flex-col justify-between hover:border-[#b5945b]/30 hover:shadow-md transition-all h-full"
              >
                <div className="space-y-4">
                  {/* Category, Date & Read Time */}
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-wider uppercase text-slate-400">
                    <span className="font-semibold text-[#826639] bg-[#F5F1E6] px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-slate-900 hover:text-[#826639] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans font-normal leading-relaxed sm:leading-loose tracking-wide">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-sans font-bold text-[#826639]">
                  <button
                    onClick={() => setReadingPost(post)}
                    className="cursor-pointer uppercase tracking-wider flex items-center gap-1.5 hover:underline"
                  >
                    <span>Read Article Blueprint</span>
                    <BookOpen className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-dashed border-slate-205 rounded-2xl">
            <p className="text-slate-500 font-sans text-sm">No articles match your search or filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-[#826639] hover:underline font-semibold uppercase"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Reading Article Modal */}
      <AnimatePresence>
        {readingPost && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Overlay background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingPost(null)}
              className="fixed inset-0 bg-black"
            />

            {/* Reading Box Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#FCFAF6] w-full max-w-3xl rounded-2xl border border-[#b5945b]/10 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 sm:p-10 space-y-6">
                
                {/* Close bar */}
                <div className="flex items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
                  <button
                    onClick={() => setReadingPost(null)}
                    className="cursor-pointer text-xs font-sans font-semibold uppercase tracking-wider flex items-center gap-1 hover:text-[#826639] text-slate-500"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to updates</span>
                  </button>

                  <button
                    onClick={() => setReadingPost(null)}
                    className="cursor-pointer p-1.5 rounded-full hover:bg-slate-200 transition-colors text-slate-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Article Header block */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider uppercase text-slate-400">
                    <span className="font-semibold text-[#826639] bg-[#F5F1E6] px-2.5 py-0.5 rounded">
                      {readingPost.category}
                    </span>
                    <span>•</span>
                    <span>{readingPost.date}</span>
                    <span>•</span>
                    <span>{readingPost.readTime}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3.5xl font-bold text-slate-950 leading-tight">
                    {readingPost.title}
                  </h2>
                </div>

                {/* Article Body */}
                <div className="prose max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed sm:leading-loose font-sans space-y-4 pt-2 font-normal tracking-wide">
                  <p className="font-medium text-slate-800 leading-relaxed uppercase tracking-wide text-[11px] font-mono text-[#826639]">
                    PREPARED BY LEX CLAWS LEGAL POLICY OFFICE • NEW DELHI
                  </p>
                  <p className="whitespace-pre-wrap">{readingPost.content}</p>
                  <p className="mt-4 pt-4 border-t border-slate-200 text-slate-500 italic block">
                    Disclaimer: This writeup is provided purely for general administrative and legal awareness purposes. No information details herein should be treated as binding attorney advice. If a similar issue challenges your family or company, schedule a formal consultation.
                  </p>
                </div>

                {/* Footer and share mock */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200 text-xs">
                  <div className="flex items-center gap-2 text-slate-500 font-sans">
                    <HeartHandshake className="w-4 h-4 text-[#826639]" />
                    <span>Confidential assistance with any of these matters.</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const message = `Check out this legal article from Lex Claws: ${readingPost.title}`;
                        const shareUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
                        window.open(shareUrl, '_blank');
                      }}
                      className="cursor-pointer bg-slate-100 hover:bg-[#F5F1E6] text-slate-800 py-2.5 px-4 rounded font-semibold tracking-wider uppercase text-[10px] flex items-center gap-1.5 transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share on WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setReadingPost(null)}
                      className="cursor-pointer bg-slate-950 hover:bg-[#826639] text-white py-2.5 px-4 rounded font-semibold tracking-wider uppercase text-[10px] transition-colors"
                    >
                      Close Article
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
