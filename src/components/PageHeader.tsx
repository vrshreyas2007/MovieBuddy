import { useMovieBuddy } from '../context/MovieBuddyContext';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  statusOverride?: string;
}

export function PageHeader({ title, subtitle, statusOverride }: PageHeaderProps) {
  const { lastRunLabel, recalculateGraph } = useMovieBuddy();

  return (
    <header className="sticky top-0 z-20 bg-surface border-b border-outline-variant px-gutter-md lg:px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-0.5 min-w-0">
        <h1 className="font-headline text-headline-lg text-on-surface">{title}</h1>
        <p className="font-body text-body-sm text-on-surface-variant">{subtitle}</p>
      </div>
      <div className="flex items-center gap-gutter-sm shrink-0">
        <span id="calc-status" className="hidden sm:inline font-mono text-mono-sm text-outline whitespace-nowrap">
          {statusOverride ?? lastRunLabel}
        </span>
        <button
          id="recalculate-btn"
          type="button"
          onClick={recalculateGraph}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            refresh
          </span>
          <span className="font-label text-label-lg">Recalculate Graph</span>
        </button>
      </div>
    </header>
  );
}
