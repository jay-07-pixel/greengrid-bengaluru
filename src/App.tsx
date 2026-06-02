import { lazy, Suspense } from 'react'
import { DataBanner } from './components/layout/DataBanner'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { useGreenData } from './hooks/useGreenData'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { MethodologyPage } from './pages/MethodologyPage'
import { OverviewPage } from './pages/OverviewPage'

const MapPage = lazy(() =>
  import('./pages/MapPage').then((m) => ({ default: m.MapPage })),
)

const pageMeta = {
  overview: {
    title: 'City Overview',
    subtitle: 'Live environmental health across Bengaluru green spaces',
  },
  map: {
    title: 'Map Explorer',
    subtitle: 'Interactive geospatial view with filters and site details',
  },
  analytics: {
    title: 'Analytics',
    subtitle: 'Grid analysis, zone comparisons, CSV export',
  },
  methodology: {
    title: 'Methodology',
    subtitle: 'Data sources, pipeline, thresholds, and limitations',
  },
} as const

export default function App() {
  const data = useGreenData()
  const meta = pageMeta[data.page]

  return (
    <div className="flex h-full min-h-screen">
      <Sidebar page={data.page} onNavigate={data.setPage} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          alertCount={data.alerts.length}
          loading={data.loading}
          onRefresh={data.refresh}
        />
        <DataBanner
          lastFetched={data.lastFetched}
          loading={data.loading}
          error={data.error}
          usingCache={data.usingCache}
        />
        <main className="flex-1 overflow-y-auto" id="main-content">
          {data.page === 'overview' && <OverviewPage data={data} />}
          {data.page === 'map' && (
            <Suspense
              fallback={
                <div className="flex h-64 items-center justify-center text-sm text-muted">
                  Loading map…
                </div>
              }
            >
              <MapPage data={data} />
            </Suspense>
          )}
          {data.page === 'analytics' && <AnalyticsPage data={data} />}
          {data.page === 'methodology' && <MethodologyPage data={data} />}
        </main>
      </div>
    </div>
  )
}
