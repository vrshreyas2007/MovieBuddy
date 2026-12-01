import { type ReactNode } from 'react';
import { cn } from 'cn';
import { Card } from './card';
import { Badge } from './badge';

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
 * KPI summary card built on shadcn Card & Badge primitives.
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
      ? 'bg-secondary/10 text-secondary border-secondary/20'
      : 'bg-primary/10 text-primary border-primary/20';

  const badgeTone =
    accent === 'secondary'
      ? 'bg-secondary-container text-on-secondary-container border-secondary/20'
      : 'bg-accent text-accent-foreground border-primary/20';

  return (
    <Card
      className={cn(
        'h-full gap-3 rounded-xl border-outline-variant bg-card p-gutter-md shadow-xs',
        'transition-all duration-150 hover:border-primary/35 hover:shadow-sm justify-between',
        className
      )}
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {icon && (
            <span
              className={cn(
                'inline-flex items-center justify-center w-7 h-7 rounded-lg border shrink-0',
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
          <Badge
            variant="outline"
            className={cn('font-mono text-mono-sm rounded-md px-2 py-0.5 shrink-0', badgeTone)}
          >
            {badge}
          </Badge>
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
    </Card>
  );
}

export default StatCard;
