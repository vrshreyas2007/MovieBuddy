import { type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T, index: number) => ReactNode;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string;
  isRowHighlighted?: (row: T, index: number) => boolean;
  emptyMessage?: string;
  minWidthClassName?: string;
  className?: string;
}

/**
 * Dense dark-themed data table wrapper with consistent borders,
 * sticky-style header contrast, row highlight states, and empty fallback.
 */
export function DataTable<T>({
  columns,
  data,
  getRowKey,
  isRowHighlighted,
  emptyMessage = 'No rows available.',
  minWidthClassName,
  className,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        'w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-lg shadow-sm',
        className
      )}
    >
      <table className={cn('w-full text-left border-collapse', minWidthClassName)}>
        <thead className="bg-surface-container border-b border-outline-variant">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  'px-4 py-3 text-on-surface-variant',
                  col.align === 'right' && 'text-right',
                  col.headerClassName
                )}
              >
                <span className="font-label text-label-sm uppercase tracking-wider text-outline">
                  {col.header}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/80">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-6 text-center text-on-surface-variant font-body text-body-md"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, index) => {
              const highlighted = isRowHighlighted?.(row, index) ?? false;
              return (
                <tr
                  key={getRowKey(row, index)}
                  className={cn(
                    'transition-colors duration-150',
                    highlighted
                      ? 'bg-surface-container-high/70'
                      : 'hover:bg-surface-container/70'
                  )}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'px-4 py-3',
                        col.align === 'right' && 'text-right',
                        col.cellClassName
                      )}
                    >
                      {col.render(row, index)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
