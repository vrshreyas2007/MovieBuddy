/**
 * Select
 * Adapted from 21st.dev (mayurrawte/select, id: 45500) with controlled value support
 * and MovieBuddy dark theme tokens.
 */
import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { cn } from '../../lib/cn';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  id?: string;
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  placement?: 'top' | 'bottom';
  className?: string;
  onChange?: (value: string) => void;
}

export function useSelect(options: SelectOption[], controlledValue?: string) {
  const [internalValue, setInternalValue] = useState<string>(controlledValue ?? '');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() => {
    const idx = options.findIndex((o) => o.value === controlledValue && !o.disabled);
    return idx >= 0 ? idx : 0;
  });

  const selectedValue = controlledValue !== undefined ? controlledValue : internalValue;

  const findNextEnabledIndex = useCallback(
    (startIndex: number, step: 1 | -1) => {
      if (options.length === 0) return -1;
      for (let i = 1; i <= options.length; i += 1) {
        const idx = (startIndex + step * i + options.length) % options.length;
        if (!options[idx].disabled) return idx;
      }
      return -1;
    },
    [options]
  );

  const openMenu = useCallback(() => {
    const selectedIdx = options.findIndex((o) => o.value === selectedValue && !o.disabled);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : findNextEnabledIndex(-1, 1));
    setIsOpen(true);
  }, [options, selectedValue, findNextEnabledIndex]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, onSelectValue: (val: string) => void) => {
      switch (event.key) {
        case 'ArrowDown': {
          event.preventDefault();
          if (!isOpen) {
            openMenu();
          } else {
            setHighlightedIndex((prev) => findNextEnabledIndex(prev, 1));
          }
          break;
        }
        case 'ArrowUp': {
          event.preventDefault();
          if (!isOpen) {
            openMenu();
          } else {
            setHighlightedIndex((prev) => findNextEnabledIndex(prev, -1));
          }
          break;
        }
        case 'Home': {
          if (!isOpen) return;
          event.preventDefault();
          setHighlightedIndex(findNextEnabledIndex(-1, 1));
          break;
        }
        case 'End': {
          if (!isOpen) return;
          event.preventDefault();
          setHighlightedIndex(findNextEnabledIndex(0, -1));
          break;
        }
        case 'Enter':
        case ' ': {
          event.preventDefault();
          if (!isOpen) {
            openMenu();
          } else if (highlightedIndex >= 0 && options[highlightedIndex] && !options[highlightedIndex].disabled) {
            const nextVal = options[highlightedIndex].value;
            setInternalValue(nextVal);
            onSelectValue(nextVal);
            setIsOpen(false);
          }
          break;
        }
        case 'Escape': {
          if (isOpen) {
            event.preventDefault();
            setIsOpen(false);
          }
          break;
        }
        default:
          break;
      }
    },
    [isOpen, highlightedIndex, options, openMenu, findNextEnabledIndex]
  );

  return {
    selectedValue,
    setSelectedValue: setInternalValue,
    isOpen,
    setIsOpen,
    openMenu,
    highlightedIndex,
    setHighlightedIndex,
    handleKeyDown,
  };
}

export function Select({
  id,
  options,
  value,
  placeholder = 'Select...',
  ariaLabel,
  ariaLabelledBy,
  placement = 'bottom',
  className,
  onChange,
}: SelectProps) {
  const select = useSelect(options, value);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLabel = options.find((o) => o.value === select.selectedValue)?.label;

  useEffect(() => {
    if (!select.isOpen) return;
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        select.setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [select.isOpen, select.setIsOpen]);

  const commitValue = (nextValue: string) => {
    select.setSelectedValue(nextValue);
    onChange?.(nextValue);
    select.setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-expanded={select.isOpen}
        aria-haspopup="listbox"
        aria-activedescendant={
          select.isOpen && select.highlightedIndex >= 0 && options[select.highlightedIndex]
            ? `${id ?? 'select'}-option-${options[select.highlightedIndex].value}`
            : undefined
        }
        onClick={() => (select.isOpen ? select.setIsOpen(false) : select.openMenu())}
        onKeyDown={(e) => select.handleKeyDown(e, (val) => onChange?.(val))}
        className={cn(
          'w-full flex items-center justify-between gap-2 rounded bg-surface-container border border-outline-variant',
          'text-on-surface text-body-sm font-body px-2.5 py-1.5 text-left cursor-pointer',
          'hover:border-secondary focus-visible:border-primary focus-visible:outline-none transition-colors duration-state-change'
        )}
      >
        <span className={cn('truncate', !selectedLabel && 'text-outline')}>
          {selectedLabel || placeholder}
        </span>
        <svg
          className={cn(
            'h-4 w-4 text-on-surface-variant shrink-0 transition-transform duration-state-change',
            select.isOpen && 'rotate-180'
          )}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {select.isOpen && (
        <div
          className={cn(
            'absolute left-0 right-0 z-50 rounded-md bg-surface-container-high border border-outline-variant shadow-lg py-1',
            placement === 'top' ? 'bottom-full mb-1' : 'top-full mt-1'
          )}
        >
          <div className="max-h-60 overflow-y-auto" role="listbox">
            {options.map((option, index) => {
              const isSelected = option.value === select.selectedValue;
              const isHighlighted = index === select.highlightedIndex && !option.disabled;
              return (
                <div
                  key={option.value}
                  id={`${id ?? 'select'}-option-${option.value}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  onClick={() => {
                    if (!option.disabled) {
                      commitValue(option.value);
                    }
                  }}
                  onMouseEnter={() => {
                    if (!option.disabled) {
                      select.setHighlightedIndex(index);
                    }
                  }}
                  className={cn(
                    'relative flex items-center justify-between gap-2 px-2.5 py-1.5 text-body-sm font-body cursor-pointer transition-colors duration-state-change',
                    isHighlighted && 'bg-surface-container-highest text-on-surface',
                    isSelected
                      ? 'text-secondary font-semibold'
                      : 'text-on-surface-variant',
                    option.disabled && 'opacity-40 pointer-events-none'
                  )}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <svg
                      className="h-3.5 w-3.5 text-secondary shrink-0"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Select;
