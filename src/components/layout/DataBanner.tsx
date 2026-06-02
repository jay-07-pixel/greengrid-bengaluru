import { Database, ExternalLink } from 'lucide-react'

interface DataBannerProps {
  lastFetched: string | null
  loading: boolean
  error: string | null
  usingCache?: boolean
}

export function DataBanner({ lastFetched, loading, error, usingCache }: DataBannerProps) {
  const formatted = lastFetched
    ? new Date(lastFetched).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : '—'

  return (
    <div
      className={`mx-6 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
        error
          ? 'border-red-200 bg-red-50 text-red-800'
          : 'border-brand-200 bg-brand-50 text-brand-800'
      }`}
    >
      <div className="flex items-center gap-2">
        <Database className="h-4 w-4 shrink-0" />
        {error ? (
          <span>{error}</span>
        ) : (
          <span>
            Live data from{' '}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium underline"
            >
              Open-Meteo
              <ExternalLink className="h-3 w-3" />
            </a>
            {loading ? ' — updating…' : ` — last sync ${formatted}`}
            {usingCache && !loading && ' (cached)'}
          </span>
        )}
      </div>
      <span className="text-xs text-brand-700">Auto-refresh every 15 min</span>
    </div>
  )
}
