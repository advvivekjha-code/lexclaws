import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Split content by lines and group into paragraphs or blocks
  const lines = content.split('\n');
  const renderedElements: React.ReactNode[] = [];
  
  let currentList: { items: string[]; type: 'bullet' | 'number' } | null = null;

  const flushList = (key: string) => {
    if (currentList) {
      if (currentList.type === 'bullet') {
        renderedElements.push(
          <ul key={`list-${key}`} className="space-y-2.5 my-4 pl-1">
            {currentList.items.map((item, idx) => (
              <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-650 font-sans font-light">
                <span className="w-1.5 h-1.5 rounded-full bg-[#826639] mt-2 shrink-0" />
                <span>{renderInlineStyles(item)}</span>
              </li>
            ))}
          </ul>
        );
      } else {
        renderedElements.push(
          <ol key={`list-${key}`} className="space-y-2.5 my-4 pl-1">
            {currentList.items.map((item, idx) => (
              <li key={idx} className="flex gap-3.5 items-start text-xs sm:text-sm text-slate-650 font-sans font-light">
                <span className="font-mono text-xs font-bold text-[#826639] shrink-0 mt-0.5">{idx + 1}.</span>
                <span>{renderInlineStyles(item)}</span>
              </li>
            ))}
          </ol>
        );
      }
      currentList = null;
    }
  };

  const renderInlineStyles = (text: string) => {
    // Basic bold **text** parsing
    const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-bold text-slate-900">{part}</strong>;
      }
      return part;
    });
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    const key = `${index}-${trimmed.substring(0, 10)}`;

    // 1. Divider Rule
    if (trimmed === '---') {
      flushList(key);
      renderedElements.push(<hr key={key} className="my-6 border-slate-200" />);
      return;
    }

    // 2. Heading rules
    if (trimmed.startsWith('####')) {
      flushList(key);
      renderedElements.push(
        <h4 key={key} className="font-serif font-bold text-base text-slate-900 mt-6 mb-2">
          {renderInlineStyles(trimmed.replace(/^####\s*/, ''))}
        </h4>
      );
      return;
    }

    if (trimmed.startsWith('###')) {
      flushList(key);
      renderedElements.push(
        <h3 key={key} className="font-serif font-bold text-lg sm:text-xl text-slate-900 mt-7 mb-3">
          {renderInlineStyles(trimmed.replace(/^###\s*/, ''))}
        </h3>
      );
      return;
    }

    if (trimmed.startsWith('##')) {
      flushList(key);
      renderedElements.push(
        <h2 key={key} className="font-serif font-bold text-xl sm:text-2xl text-slate-950 mt-8 mb-4">
          {renderInlineStyles(trimmed.replace(/^##\s*/, ''))}
        </h2>
      );
      return;
    }

    // 3. Bullet list rules
    if (trimmed.startsWith('*') || trimmed.startsWith('🔹') || trimmed.startsWith('🧾') || trimmed.startsWith('💰') || trimmed.startsWith('📞') || trimmed.startsWith('📄') || trimmed.startsWith('👩‍⚖️')) {
      let cleaned = trimmed;
      if (trimmed.startsWith('*')) cleaned = trimmed.replace(/^\*\s*/, '');
      
      if (!currentList || currentList.type !== 'bullet') {
        flushList(key);
        currentList = { items: [cleaned], type: 'bullet' };
      } else {
        currentList.items.push(cleaned);
      }
      return;
    }

    // 4. Number list rules (e.g. "1. " or "2. ")
    if (/^\d+\.\s+/.test(trimmed)) {
      const cleaned = trimmed.replace(/^\d+\.\s+/, '');
      if (!currentList || currentList.type !== 'number') {
        flushList(key);
        currentList = { items: [cleaned], type: 'number' };
      } else {
        currentList.items.push(cleaned);
      }
      return;
    }

    // 5. Blank line rule
    if (trimmed === '') {
      flushList(key);
      return;
    }

    // 6. Plain paragraph rule
    flushList(key);
    renderedElements.push(
      <p key={key} className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-light my-3">
        {renderInlineStyles(trimmed)}
      </p>
    );
  });

  // Flush any final list
  flushList('final');

  return <div className="space-y-2">{renderedElements}</div>;
}
