import { CATEGORY_LABELS } from '../../config/bengaluruSites'
import { Badge } from '../ui/Badge'
import type { GreenSite } from '../../types'

interface SiteDetailProps {
  site: GreenSite | null
}

export function SiteDetail({ site }: SiteDetailProps) {
  if (!site) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
        Select a site on the map or from the list to view live metrics.
      </div>
    )
  }

  return (
    <div className="p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{site.name}</h3>
          <p className="text-sm text-muted">
            {site.zone} · {CATEGORY_LABELS[site.category]}
          </p>
        </div>
        <Badge status={site.status} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{site.description}</p>

      <dl className="mt-5 grid grid-cols-2 gap-3">
        {[
          { label: 'US AQI', value: Math.round(site.aqi).toString() },
          { label: 'PM2.5', value: `${site.pm25.toFixed(1)} µg/m³` },
          { label: 'Precipitation', value: `${site.precipitation.toFixed(1)} mm/h` },
          { label: 'Solar radiation', value: `${Math.round(site.solarRadiation)} W/m²` },
          { label: 'Grid offset', value: `${site.gridOffsetKm.toFixed(1)} km` },
          { label: 'Grid cell', value: `${site.gridLat.toFixed(2)}, ${site.gridLng.toFixed(2)}` },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-lg bg-slate-50 p-3">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="mt-1 text-lg font-semibold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>

      {site.sharesGridWith.length > 0 && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Shares Open-Meteo grid cell with {site.sharesGridWith.length} other site
          {site.sharesGridWith.length !== 1 ? 's' : ''} — identical readings are expected.
        </p>
      )}

      <p className="mt-4 text-xs text-muted">
        Data: Open-Meteo Air Quality & Weather APIs · Updated{' '}
        {new Date(site.lastUpdated).toLocaleString('en-IN')}
      </p>
    </div>
  )
}

interface SiteListProps {
  sites: GreenSite[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function SiteList({ sites, selectedId, onSelect }: SiteListProps) {
  return (
    <ul className="max-h-64 overflow-y-auto border-t border-border">
      {sites.map((site) => (
        <li key={site.id}>
          <button
            type="button"
            onClick={() => onSelect(site.id)}
            className={`flex w-full items-center justify-between gap-2 border-b border-border px-4 py-3 text-left text-sm transition hover:bg-slate-50 ${
              selectedId === site.id ? 'bg-brand-50' : ''
            }`}
          >
            <span className="font-medium text-slate-800">{site.name}</span>
            <span className="text-xs text-muted">AQI {Math.round(site.aqi)}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
