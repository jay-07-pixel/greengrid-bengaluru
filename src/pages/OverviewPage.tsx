import { AlertsPanel } from '../components/dashboard/AlertsPanel'
import { CategoryBreakdown } from '../components/dashboard/CategoryBreakdown'
import { KpiCards } from '../components/dashboard/KpiCards'
import { TrendChart } from '../components/dashboard/TrendChart'
import type { GreenData } from '../hooks/useGreenData'

export function OverviewPage({ data }: { data: GreenData }) {
  return (
    <div className="space-y-6 p-6">
      <KpiCards
        sites={data.sites}
        avgAqi={data.stats.avgAqi}
        avgSolar={data.stats.avgSolar}
        alertCount={data.alerts.length}
        loading={data.loading}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendChart history={data.history} loading={data.loading} />
        </div>
        <CategoryBreakdown byCategory={data.stats.byCategory} />
      </div>
      <AlertsPanel alerts={data.alerts} />
    </div>
  )
}
