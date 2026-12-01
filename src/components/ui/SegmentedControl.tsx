/**
 * SegmentedControl
 * Adapted from 21st.dev (klyv-ui/segmented-control, id: 43308) with a gliding
 * Motion active pill (inspired by 21st.dev id: 26923) styled for MovieBuddy.
 */
import {
  useId,
  useRef,
  type ComponentType,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/cn';

export type IconComponent = ComponentType<{
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}>;

function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>;
}

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  icon?: IconComponent;
  iconOnly?: boolean;
  disabled?: boolean;
}

export type SegmentedControlSize = 'sm' | 'md';
export type SegmentedControlOrientation = 'horizontal' | 'vertical';

const SIZES: Record<SegmentedControlSize, string> = {
  sm: 'h-7 px-3 text-label-sm',
  md: 'h-8 px-3.5 text-label-sm',
};

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  label: string;
  size?: SegmentedControlSize;
  orientation?: SegmentedControlOrientation;
  bare?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  onValueChange,
  label,
  size = 'sm',
  orientation = 'horizontal',
  bare = false,
  fullWidth = false,
  className,
}: SegmentedControlProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const groupId = useId();

  const move = (event: KeyboardEvent, index: number) => {
    const forward = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
    const back = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    if (event.key !== forward && event.key !== back) return;

    event.preventDefault();
    const step = event.key === forward ? 1 : -1;
    const total = options.length;
    for (let offset = 1; offset <= total; offset += 1) {
      const next = (index + step * offset + total * offset) % total;
      if (!options[next].disabled) {
        onValueChange(options[next].value);
        refs.current[next]?.focus();
        return;
      }
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-orientation={orientation}
      className={cn(
        'inline-flex',
        orientation === 'vertical'
          ? 'flex-col items-stretch gap-1'
          : 'flex-wrap items-center gap-1',
        !bare &&
          orientation === 'horizontal' &&
          'rounded-full bg-surface-container-lowest border border-outline-variant p-1',
        fullWidth && 'flex w-full',
        className
      )}
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={option.disabled}
            tabIndex={selected ? 0 : -1}
            onClick={() => onValueChange(option.value)}
            onKeyDown={(event) => move(event, index)}
            className={cn(
              'relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-label leading-none transition-colors duration-150 whitespace-nowrap cursor-pointer',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              'disabled:pointer-events-none disabled:opacity-40',
              SIZES[size],
              option.iconOnly && (size === 'sm' ? 'w-7 px-0' : 'w-8 px-0'),
              orientation === 'vertical' && 'h-10 justify-start px-4 text-label-lg',
              fullWidth && 'flex-1',
              selected
                ? 'text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            )}
          >
            {selected && (
              <motion.span
                layoutId={`segmented-pill-${groupId}`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-primary shadow-sm"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {Icon && <Icon size={15} strokeWidth={2} aria-hidden="true" />}
              {option.iconOnly ? (
                <VisuallyHidden>{option.label}</VisuallyHidden>
              ) : (
                option.label
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default SegmentedControl;
