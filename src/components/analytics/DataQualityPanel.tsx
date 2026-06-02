import { Card } from '../ui/Card'
import type { DataQualityReport } from '../../types'

interface DataQualityPanelProps {
  report: DataQualityReport
  loading: boolean
}

export function DataQualityPanel({ report, loading }: DataQualityPanelProps) {
  if (loading || report.totalSites === 0) {
    return (
      <Card title="Model Grid Analysis" subtitle="Spatial resolution & data reuse metrics">
        <p className="py-8 text-center text-sm text-muted loading-pulse">Computing grid metrics…</p>
      </Card>
    )
  }

  const reusePct = Math.round(report.gridReuseRatio * 100)

  return (
    <Card
      title="Model Grid Analysis"
      subtitle="Quantifies Open-Meteo CAMS grid snapping — key limitation for site-level inference"
    >
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Unique grid cells', value: report.uniqueGridCells },
          { label: 'Grid reuse', value: `${reusePct}%` },
          { label: 'Avg. snap offset', value: `${report.avgGridOffsetKm.toFixed(1)} km` },
          { label: 'AQI std. dev.', value: report.aqiStdDev.toFixed(1) },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-1 text-xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <p className="mb-4 text-sm text-slate-600">
        {report.totalSites} curated sites map to {report.uniqueGridCells} distinct model grid
        cells (~11 km resolution). {reusePct}% of sites share a cell with at least one other
        site — identical readings are expected, not sensor duplication.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase text-muted">
              <th className="pb-2 pr-4">Grid cell</th>
              <th className="pb-2 pr-4">Sites sharing cell</th>
              <th className="pb-2">Avg. offset (km)</th>
            </tr>
          </thead>
          <tbody>
            {report.clusters
              .filter((c) => c.siteIds.length > 1)
              .slice(0, 6)
              .map((cluster) => (
                <tr key={cluster.cellKey} className="border-b border-border/60">
                  <td className="py-2 pr-4 font-mono text-xs">{cluster.cellKey}</td>
                  <td className="py-2 pr-4 text-slate-700">{cluster.siteNames.join(', ')}</td>
                  <td className="py-2 text-slate-700">{cluster.avgOffsetKm.toFixed(1)}</td>
                </tr>
              ))}
          </tbody>
        </table>
        {report.clusters.filter((c) => c.siteIds.length > 1).length === 0 && (
          <p className="py-4 text-center text-sm text-muted">
            No grid collisions in current snapshot — all sites resolved to unique cells.
          </p>
        )}
      </div>
    </Card>
  )
}
