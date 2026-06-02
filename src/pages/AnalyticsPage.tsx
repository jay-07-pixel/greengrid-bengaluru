import { HealthMatrix, SolarChart, ZoneChart } from '../components/analytics/AnalyticsCharts'
import { DataQualityPanel } from '../components/analytics/DataQualityPanel'
import { downloadCsv, exportSitesCsv } from '../lib/exportCsv'
import type { GreenData } from '../hooks/useGreenData'

export function AnalyticsPage({ data }: { data: GreenData }) {
  const handleExport = () => {
    const csv = exportSitesCsv(data.sites)
    const stamp = new Date().toISOString().slice(0, 10)
    downloadCsv(`greengrid-bengaluru-${stamp}.csv`, csv)
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          Statistical views and exportable dataset for external analysis
        </p>
        <button
          type="button"
          onClick={handleExport}
          disabled={!data.sites.length}
          className="rounded-lg border border-brand-600 px-4 py-2 text-sm font-medium text-brand-700 transition hover:bg-brand-50 disabled:opacity-50"
        >
          Export CSV
        </button>
      </div>
      <DataQualityPanel report={data.dataQuality} loading={data.loading} />
      <ZoneChart byZone={data.stats.byZone} />
      <div className="grid gap-6 lg:grid-cols-2">
        <HealthMatrix sites={data.sites} />
        <SolarChart history={data.history} />
      </div>
    </div>
  )
}
