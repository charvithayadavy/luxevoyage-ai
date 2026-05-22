import React from 'react';

/**
 * A lightweight, high-performance, and secure Markdown renderer
 * custom-built for Amelia Laurent's rich luxury responses.
 */
export default function MarkdownRenderer({ text }) {
  if (!text) return null;

  // Split by line to analyze structure
  const lines = text.split('\n');
  const renderedElements = [];
  let currentList = [];

  const parseInlineStyles = (content) => {
    // Basic bold parsing: **text**
    const boldRegex = /\*\*(.*?)\*\*/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = boldRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index));
      }
      parts.push(<strong key={match.index} className="text-gold font-semibold">{match[1]}</strong>);
      lastIndex = boldRegex.lastIndex;
    }

    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }

    return parts.length > 0 ? parts : content;
  };

  const flushList = (key) => {
    if (currentList.length > 0) {
      renderedElements.push(
        <ul key={`list-${key}`} className="list-disc pl-6 mb-4 space-y-2 text-luxury-darktext">
          {currentList.map((item, idx) => (
            <li key={`li-${key}-${idx}`}>{parseInlineStyles(item)}</li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // 1. Headers
    if (line.startsWith('### ')) {
      flushList(i);
      renderedElements.push(
        <h3 key={`h3-${i}`} className="text-xl font-serif text-gold font-semibold mt-5 mb-3 border-b border-luxury-border pb-1 gold-text-glow">
          {parseInlineStyles(line.replace('### ', ''))}
        </h3>
      );
    } else if (line.startsWith('#### ')) {
      flushList(i);
      renderedElements.push(
        <h4 key={`h4-${i}`} className="text-lg font-serif text-white font-medium mt-4 mb-2">
          {parseInlineStyles(line.replace('#### ', ''))}
        </h4>
      );
    } 
    // 2. Bullet Lists
    else if (line.startsWith('* ') || line.startsWith('- ')) {
      const itemContent = line.substring(2);
      currentList.push(itemContent);
    } 
    // 3. Empty lines
    else if (line === '') {
      flushList(i);
    } 
    // 4. Regular Paragraphs
    else {
      flushList(i);
      renderedElements.push(
        <p key={`p-${i}`} className="mb-3 text-luxury-darktext leading-relaxed text-sm md:text-base">
          {parseInlineStyles(line)}
        </p>
      );
    }
  }

  // Flush any remaining list items
  flushList(lines.length);

  return <div className="markdown-container text-left">{renderedElements}</div>;
}
