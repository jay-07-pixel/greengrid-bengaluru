import { Bell, RefreshCw } from 'lucide-react'

interface HeaderProps {
  title: string
  subtitle: string
  alertCount: number
  loading: boolean
  onRefresh: () => void
}

export function Header({ title, subtitle, alertCount, loading, onRefresh }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-panel px-6 py-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-muted">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {alertCount > 0 && (
          <div className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            <Bell className="h-4 w-4" />
            <span>{alertCount} active alert{alertCount !== 1 ? 's' : ''}</span>
          </div>
        )}
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>
    </header>
  )
}
