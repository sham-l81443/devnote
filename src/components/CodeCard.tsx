'use client';

import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeCardProps {
  code: string;
  language: string;
  showLanguage?: boolean;
  title?: string;
  description?: string;
  className?: string;
  showHeader?: boolean;
}

export default function CodeCard({ 
  code, 
  language, 
  title, 
  description, 
  className = '',
  showLanguage = true,
  showHeader = true,
}: CodeCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <div className={`bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden ${className}`}>
      {/* Header */}
      {showHeader && <div className="flex items-center justify-between px-4 py-3 bg-zinc-800 border-b border-zinc-700">
        <div className="flex items-center space-x-3">
          {title && (
            <h3 className="text-white font-medium text-sm">{title}</h3>
          )}
         {showLanguage && <span className="text-xs font-medium text-gray-400 uppercase tracking-wider bg-zinc-700 px-2 py-1 rounded">
            {language}
          </span>}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors text-xs"
        >
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            {copied ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            )}
          </svg>
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>}

      {/* Description */}
      {description && (
        <div className="px-4 py-3 bg-zinc-800/50 border-b border-zinc-700">
          <p className="text-sm text-gray-300">{description}</p>
        </div>
      )}

      {/* Code Block with Syntax Highlighting */}
      <div className="relative">
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            padding: '1rem',
            background: '#0a0a0a',
            fontSize: '0.875rem',
            lineHeight: '1.5',
          }}
          showLineNumbers={false}
          wrapLines={true}
          wrapLongLines={true}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
