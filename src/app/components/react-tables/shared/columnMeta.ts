import type { RowData } from '@tanstack/react-table'

// ---- TanStack column meta (library-native per-column layout config) ----
// Augmenting ColumnMeta lets each datatable declare alignment/width settings
// directly on its column definitions instead of hard-coding them in the table
// render code. Header and cells then derive from the single `align` value so
// the two can never drift apart.
declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Alignment shared by the column's header and every cell. */
    align?: 'left' | 'center' | 'right'
    /** Extra classes for the <th> (e.g. tighter padding for control columns). */
    headerClass?: string
    /** Extra classes for each <td> (padding, nowrap, tabular-nums, etc.). */
    cellClass?: string
    /** Minimum column width in px (e.g. so phone numbers never truncate). */
    minWidth?: number
    // `meta` is also used elsewhere in the app with arbitrary keys
    // (e.g. the sorting demos), so stay permissive for unknown keys.
    [key: string]: unknown
  }
}

// Alignment helpers shared by the datatables in `react-tables/`.
export type ColumnAlign = 'left' | 'center' | 'right'

/** text-* class for both <th> and <td>. */
export const ALIGN_TEXT: Record<ColumnAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

// Right-aligned headers push label + sort/filter icons to the same edge as the
// right-aligned values below them; centered headers center the whole group.
export const ALIGN_HEADER_JUSTIFY: Record<ColumnAlign, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
}
