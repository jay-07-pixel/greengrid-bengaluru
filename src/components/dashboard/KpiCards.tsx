import { Activity, AlertTriangle, MapPin, Sun } from 'lucide-react'
import type { GreenSite } from '../../types'

interface KpiCardsProps {
  sites: GreenSite[]
  avgAqi: number
  avgSolar: number
  alertCount: number
  loading: boolean
}

export function KpiCards({ sites, avgAqi, avgSolar, alertCount, loading }: KpiCardsProps) {
  const cards = [
    {
      label: 'Active Sites',
      value: sites.length.toString(),
      sub: 'Lakes, parks & corridors',
      icon: MapPin,
      color: 'text-brand-600 bg-brand-100',
    },
    {
      label: 'Avg. Air Quality',
      value: loading ? '—' : Math.round(avgAqi).toString(),
      sub: 'US AQI across all sites',
      icon: Activity,
      color: 'text-sky-600 bg-sky-100',
    },
    {
      label: 'Active Alerts',
      value: alertCount.toString(),
      sub: 'Threshold breaches',
      icon: AlertTriangle,
      color: 'text-amber-600 bg-amber-100',
    },
    {
      label: 'Solar Irradiance',
      value: loading ? '—' : `${Math.round(avgSolar)} W/m²`,
      sub: 'Renewable potential',
      icon: Sun,
      color: 'text-orange-600 bg-orange-100',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, sub, icon: Icon, color }) => (
        <div
          key={label}
          className={`rounded-xl border border-border bg-panel p-5 shadow-sm ${loading ? 'loading-pulse' : ''}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted">{label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-xs text-muted">{sub}</p>
            </div>
            <div className={`rounded-lg p-2.5 ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
