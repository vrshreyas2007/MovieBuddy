import { type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface StatCardProps {
  label: string;
  value: ReactNode;
  subtitle: ReactNode;
  badge?: ReactNode;
  icon?: ReactNode;
  accent?: 'primary' | 'secondary';
  valueClassName?: string;
  className?: string;
}

/**
 * Compact KPI summary card following MovieBuddy's dark surface hierarchy
 * with an icon badge, tabular metric readout, and subtle hover state.
 */
export function StatCard({
  label,
  value,
  subtitle,
  badge,
  icon,
  accent = 'primary',
  valueClassName,
  className,
}: StatCardProps) {
  const accentRing =
    accent === 'secondary'
      ? 'bg-secondary/10 text-secondary border-secondary/30'
      : 'bg-primary/20 text-secondary border-primary/50';

  const badgeTone =
    accent === 'secondary'
      ? 'text-secondary bg-secondary/10 border-secondary/25'
      : 'text-secondary bg-primary/15 border-primary/40';

  return (
    <article
      className={cn(
        'group h-full bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-3',
        'transition-colors duration-150 hover:border-primary/40 hover:bg-surface-container',
        className
      )}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {icon && (
            <span
              className={cn(
                'inline-flex items-center justify-center w-7 h-7 rounded-md border shrink-0',
                accentRing
              )}
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
          <h2 className="font-label text-label-sm text-on-surface-variant truncate">
            {label}
          </h2>
        </div>
        {badge !== undefined && (
          <span
            className={cn(
              'font-mono text-mono-sm px-2 py-0.5 rounded border shrink-0',
              badgeTone
            )}
          >
            {badge}
          </span>
        )}
      </header>

      <div className="flex flex-col gap-1 min-w-0">
        <p
          className={cn(
            'font-headline text-headline-lg text-on-surface tabular-nums truncate',
            valueClassName
          )}
        >
          {value}
        </p>
        <p className="font-body text-body-sm text-on-surface-variant truncate">
          {subtitle}
        </p>
      </div>
    </article>
  );
}

export default StatCard;
