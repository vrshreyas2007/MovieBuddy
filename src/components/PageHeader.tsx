import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { cn } from 'cn';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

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
    <header className="sticky top-0 z-20 bg-white/85 backdrop-blur-md border-b border-outline-variant px-gutter-md lg:px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-0.5 min-w-0">
        <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
        <p className="font-body text-body-sm text-on-surface-variant">{subtitle}</p>
      </div>
      <div className="flex items-center gap-gutter-sm shrink-0">
        <Badge
          id="calc-status"
          variant="outline"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container border-outline-variant font-mono text-mono-sm text-on-surface-variant whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-600" aria-hidden="true" />
          {statusOverride ?? lastRunLabel}
        </Badge>
        <Button
          id="recalculate-btn"
          type="button"
          onClick={handleRecalculate}
          className="bg-primary text-on-primary hover:bg-primary-container shadow-xs cursor-pointer"
        >
          <RefreshCw
            className={cn('w-4 h-4 transition-transform duration-300', spinning && 'rotate-180')}
            aria-hidden="true"
          />
          <span className="font-label text-label-lg">Recalculate Graph</span>
        </Button>
      </div>
    </header>
  );
}
