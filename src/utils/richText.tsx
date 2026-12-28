import React from 'react';

/**
 * Safely renders inline **bold**, *italic*, and [...] blank markers as React elements
 * without ever using dangerouslySetInnerHTML.
 */
export function renderFormattedText(text: string): React.ReactNode[] {
  const tokenRegex = /(\[\.\.\.\])|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token === '[...]') {
      nodes.push(
        <span key={`blank-${keyCounter++}`} className="passage-blank" aria-label="bagian rumpang">
          [...]
        </span>,
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`bold-${keyCounter++}`} className="font-bold text-slate-50">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={`italic-${keyCounter++}`} className="italic text-sky-100/95">
          {token.slice(1, -1)}
        </em>,
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}
