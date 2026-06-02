import { CATEGORY_LABELS } from '../../config/bengaluruSites'
import { Card } from '../ui/Card'
import type { SiteCategory } from '../../types'

interface CategoryBreakdownProps {
  byCategory: Record<string, number>
}

const categoryOrder: SiteCategory[] = ['lake', 'park', 'corridor', 'garden']

const barColors: Record<SiteCategory, string> = {
  lake: 'bg-sky-500',
  park: 'bg-emerald-500',
  corridor: 'bg-teal-600',
  garden: 'bg-lime-500',
}

export function CategoryBreakdown({ byCategory }: CategoryBreakdownProps) {
  const total = Object.values(byCategory).reduce((a, b) => a + b, 0) || 1

  return (
    <Card title="Site Distribution" subtitle="Monitoring coverage by green-space type">
      <div className="space-y-4">
        {categoryOrder.map((cat) => {
          const count = byCategory[cat] ?? 0
          const pct = Math.round((count / total) * 100)
          return (
            <div key={cat}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-medium text-slate-700">{CATEGORY_LABELS[cat]}</span>
                <span className="text-muted">
                  {count} site{count !== 1 ? 's' : ''} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all ${barColors[cat]}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
