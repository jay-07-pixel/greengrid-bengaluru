import { CATEGORY_LABELS } from '../../config/bengaluruSites'
import type { CategoryFilter, StatusFilter } from '../../types'

interface MapFiltersProps {
  categoryFilter: CategoryFilter
  statusFilter: StatusFilter
  onCategoryChange: (filter: CategoryFilter) => void
  onStatusChange: (filter: StatusFilter) => void
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
      />
      {label}
    </label>
  )
}

export function MapFilters({
  categoryFilter,
  statusFilter,
  onCategoryChange,
  onStatusChange,
}: MapFiltersProps) {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
          Category
        </p>
        <div className="space-y-2">
          {(Object.keys(categoryFilter) as (keyof CategoryFilter)[]).map((key) => (
            <CheckboxRow
              key={key}
              label={CATEGORY_LABELS[key]}
              checked={categoryFilter[key]}
              onChange={(v) => onCategoryChange({ ...categoryFilter, [key]: v })}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
          Status
        </p>
        <div className="space-y-2">
          {(Object.keys(statusFilter) as (keyof StatusFilter)[]).map((key) => (
            <CheckboxRow
              key={key}
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              checked={statusFilter[key]}
              onChange={(v) => onStatusChange({ ...statusFilter, [key]: v })}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
