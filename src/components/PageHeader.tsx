import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { cn } from '../lib/cn';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  statusOverride?: string;
}

export function PageHeader({ title, subtitle, statusOverride }: PageHeaderProps) {
  const { lastRunLabel, recalculateGraph } = useMovieBuddy();
  const [spinning, setSpinning] = useState(false);

  const handleRecalculate = () => {
    setSpinning(true);
    recalculateGraph();
    setTimeout(() => setSpinning(false), 350);
  };

  return (
    <header className="sticky top-0 z-20 bg-surface/90 backdrop-blur-md border-b border-outline-variant px-gutter-md lg:px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-0.5 min-w-0">
        <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
        <p className="font-body text-body-sm text-on-surface-variant">{subtitle}</p>
      </div>
      <div className="flex items-center gap-gutter-sm shrink-0">
        <span
          id="calc-status"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container border border-outline-variant font-mono text-mono-sm text-on-surface-variant whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
          {statusOverride ?? lastRunLabel}
        </span>
        <button
          id="recalculate-btn"
          type="button"
          onClick={handleRecalculate}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw
            className={cn('w-4 h-4 transition-transform duration-300', spinning && 'rotate-180')}
            aria-hidden="true"
          />
          <span className="font-label text-label-lg">Recalculate Graph</span>
        </button>
      </div>
    </header>
  );
}
