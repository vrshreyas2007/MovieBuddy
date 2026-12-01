import { useState, type ReactNode } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { cn } from '../../lib/cn';

const C_KEYWORDS = new Set([
  'typedef',
  'struct',
  'void',
  'int',
  'double',
  'return',
  'if',
  'else',
  'for',
  'while',
  'const',
]);

const C_IDENTIFIERS = new Set(['AdjNode', 'Graph', 'malloc', 'sizeof', 'NULL']);

function renderHighlightedLine(line: string): ReactNode[] {
  const tokens = line.split(/(\s+|[{}();,*->]+)/g);
  return tokens.map((token, idx) => {
    if (!token) return null;
    if (C_KEYWORDS.has(token)) {
      return (
        <span key={idx} className="text-secondary font-medium">
          {token}
        </span>
      );
    }
    if (C_IDENTIFIERS.has(token)) {
      return (
        <span key={idx} className="text-on-surface font-medium">
          {token}
        </span>
      );
    }
    if (/^\d+$/.test(token)) {
      return (
        <span key={idx} className="text-tertiary">
          {token}
        </span>
      );
    }
    return (
      <span key={idx} className="text-on-surface-variant">
        {token}
      </span>
    );
  });
}

export interface CodeBlockProps {
  filename: string;
  language?: string;
  code: string;
  className?: string;
}

/**
 * Structured code block with window header, line numbers, lightweight C token highlighting,
 * and copy-to-clipboard feedback.
 */
export function CodeBlock({
  filename,
  language = 'C11',
  code,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className={cn(
        'rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-surface-container border-b border-outline-variant">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-outline/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-outline/35" />
            <span className="w-2.5 h-2.5 rounded-full bg-outline/25" />
          </span>
          <span className="font-mono text-mono-sm text-secondary truncate ml-1">
            {filename}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-mono-sm text-outline px-1.5 py-0.5 rounded bg-surface-container-high border border-outline-variant">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary font-label text-label-sm transition-colors duration-150 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                <span className="text-secondary">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto p-3.5">
        <pre className="font-mono text-mono-sm leading-6">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="select-none text-outline/60 w-5 text-right shrink-0 tabular-nums"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

export interface CommandCopyBarProps {
  label: string;
  command: string;
  className?: string;
}

export function CommandCopyBar({ label, command, className }: CommandCopyBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className={cn(
        'bg-surface-container border border-outline-variant rounded-md px-3 py-2 flex flex-wrap items-center justify-between gap-2',
        className
      )}
    >
      <div className="flex items-center gap-2 min-w-0">
        <Terminal className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
        <span className="font-mono text-mono-sm text-outline">{label}</span>
        <code className="font-mono text-mono-sm text-secondary truncate">{command}</code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy compile command"
        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-secondary hover:border-secondary font-label text-label-sm transition-colors duration-150 cursor-pointer shrink-0"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
            <span className="text-secondary">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

export default CodeBlock;
