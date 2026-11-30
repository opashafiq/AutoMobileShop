import type { SortingFn } from '@tanstack/react-table'

/** Parse a date-ish cell value to epoch ms.
 *  Handles ISO strings first, then falls back to day-first dotted/dashed
 *  dates (`dd.mm.yyyy`, `dd-mm-yyyy`, `dd/mm/yyyy`) which the backend may
 *  return. Returns NaN when unparseable. */
function toDateMs(value: unknown): number {
  const s = String(value ?? '').trim()
  if (!s) return NaN
  const direct = new Date(s).getTime()
  if (!Number.isNaN(direct)) return direct
  const m = s.match(/^(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4})$/)
  if (m) {
    const t = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).getTime()
    if (!Number.isNaN(t)) return t
  }
  return NaN
}

/** SortingFn for date columns: chronological when parseable, otherwise a
 *  plain string comparison (matching the default behaviour). */
export const dateSortingFn: SortingFn<any> = (rowA, rowB, columnId) => {
  const a = rowA.getValue(columnId)
  const b = rowB.getValue(columnId)
  const ta = toDateMs(a)
  const tb = toDateMs(b)
  if (!Number.isNaN(ta) && !Number.isNaN(tb) && ta !== tb) return ta > tb ? 1 : -1
  return String(a ?? '').localeCompare(String(b ?? ''))
}
