import { type ReactNode } from 'react';
import { cn } from 'cn';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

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
 * Data table built on official shadcn Table primitives with light surface styling.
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
        'w-full overflow-hidden bg-card border border-outline-variant rounded-xl shadow-xs',
        className
      )}
    >
      <Table className={minWidthClassName}>
        <TableHeader className="bg-surface-container border-b border-outline-variant">
          <TableRow className="hover:bg-transparent border-outline-variant">
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className={cn(
                  'h-auto px-4 py-3 text-outline',
                  col.align === 'right' && 'text-right',
                  col.headerClassName
                )}
              >
                <span className="font-label text-label-sm uppercase tracking-wider">
                  {col.header}
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length}
                className="px-4 py-6 text-center whitespace-normal text-on-surface-variant font-body text-body-md"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => {
              const highlighted = isRowHighlighted?.(row, index) ?? false;
              return (
                <TableRow
                  key={getRowKey(row, index)}
                  className={cn(
                    'border-outline-variant transition-colors duration-150',
                    highlighted
                      ? 'bg-accent/70 hover:bg-accent'
                      : 'hover:bg-surface-container/60'
                  )}
                >
                  {columns.map((col) => (
                    <TableCell
                      key={col.key}
                      className={cn(
                        'px-4 py-3 whitespace-normal',
                        col.align === 'right' && 'text-right',
                        col.cellClassName
                      )}
                    >
                      {col.render(row, index)}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default DataTable;
