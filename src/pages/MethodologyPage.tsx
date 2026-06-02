import { BookOpen, Database, GitBranch, Shield } from 'lucide-react'
import { GRID_RESOLUTION_KM, AQI_THRESHOLDS } from '../lib/thresholds'
import type { GreenData } from '../hooks/useGreenData'
import type { FetchMeta } from '../types'
import { Card } from '../components/ui/Card'

interface MethodologyPageProps {
  data: GreenData
}

export function MethodologyPage({ data }: MethodologyPageProps) {
  return (
    <div className="space-y-6 p-6">
      <Card title="Research Methodology" subtitle="Transparent data pipeline for reproducibility">
        <div className="prose prose-sm max-w-none text-slate-700">
          <p>
            GreenGrid Bengaluru is an <strong>environmental data visualization system</strong>, not
            a network of physical IoT sensors. Curated green-space coordinates are batch-queried
            against Open-Meteo&apos;s Copernicus CAMS air-quality model and ERA5-derived weather
            forecasts, then normalized into a unified dashboard schema with explicit uncertainty
            documentation.
          </p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Data Sources" subtitle="Primary APIs & attribution">
          <ul className="space-y-4 text-sm text-slate-700">
            <li className="flex gap-3">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <div>
                <p className="font-medium">Air Quality — Copernicus CAMS via Open-Meteo</p>
                <p className="mt-1 text-muted">
                  US AQI and PM2.5 hourly fields. Global composition forecast reanalysis at ~11 km.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <div>
                <p className="font-medium">Weather — Open-Meteo Forecast API</p>
                <p className="mt-1 text-muted">
                  Precipitation (mm/h) and shortwave solar radiation (W/m²) for flood & energy views.
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <div>
                <p className="font-medium">Basemap — OpenStreetMap</p>
                <p className="mt-1 text-muted">Geospatial context only; no environmental metrics.</p>
              </div>
            </li>
          </ul>
        </Card>

        <Card title="Pipeline Architecture" subtitle="End-to-end flow">
          <ol className="space-y-3 text-sm text-slate-700">
            {[
              'Batch HTTP fetch for 15 lat/lng pairs (2 parallel API calls)',
              'Parse hourly arrays → select nearest timestep to now',
              'Record grid-snapped coordinates returned by API',
              'Classify status via EPA AQI thresholds',
              'Generate rule-based alerts; cache in localStorage (15 min TTL)',
              'Render geospatial + statistical views with Recharts',
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Classification Rules" subtitle="Documented thresholds (US EPA AQI)">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between rounded-lg bg-emerald-50 px-3 py-2">
              <dt>Healthy (Good)</dt>
              <dd className="font-mono">AQI ≤ {AQI_THRESHOLDS.good}</dd>
            </div>
            <div className="flex justify-between rounded-lg bg-amber-50 px-3 py-2">
              <dt>Warning (Moderate)</dt>
              <dd className="font-mono">
                {AQI_THRESHOLDS.good} &lt; AQI ≤ {AQI_THRESHOLDS.moderate}
              </dd>
            </div>
            <div className="flex justify-between rounded-lg bg-red-50 px-3 py-2">
              <dt>Critical (Unhealthy+)</dt>
              <dd className="font-mono">AQI &gt; {AQI_THRESHOLDS.moderate}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">
            Lake flood alerts: precipitation ≥ 5 mm/h (warning), ≥ 10 mm/h (critical).
          </p>
        </Card>

        <Card title="Known Limitations" subtitle="Scientific honesty for reviewers">
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex gap-2">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              Model grid ~{GRID_RESOLUTION_KM} km — sub-km site differences are not resolved.
            </li>
            <li className="flex gap-2">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              Nearby landmarks may share identical readings (see Analytics → Grid Analysis).
            </li>
            <li className="flex gap-2">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              Not validated against CPCB ground monitors in this version.
            </li>
            <li className="flex gap-2">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              Client-side only — no server cache or historical archive.
            </li>
          </ul>
        </Card>
      </div>

      {data.meta && <ApiMeta meta={data.meta} lastFetched={data.lastFetched} />}

      <Card title="References" subtitle="Further reading">
        <ul className="space-y-2 text-sm">
          <li>
            <a
              href="https://open-meteo.com/en/docs/air-quality-api"
              className="inline-flex items-center gap-1 text-brand-700 underline"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open-Meteo Air Quality API documentation
            </a>
          </li>
          <li>
            <a
              href="https://www.airnow.gov/aqi/aqi-basics/"
              className="inline-flex items-center gap-1 text-brand-700 underline"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              US EPA — AQI basics
            </a>
          </li>
          <li>
            <a
              href="https://atmosphere.copernicus.eu/"
              className="inline-flex items-center gap-1 text-brand-700 underline"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Copernicus Atmosphere Monitoring Service (CAMS)
            </a>
          </li>
        </ul>
      </Card>
    </div>
  )
}

function ApiMeta({ meta, lastFetched }: { meta: FetchMeta; lastFetched: string | null }) {
  return (
    <Card title="Runtime Configuration" subtitle="Reproducible fetch parameters">
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="flex gap-2">
          <GitBranch className="mt-0.5 h-4 w-4 text-muted" />
          <div>
            <dt className="text-muted">Sites monitored</dt>
            <dd className="font-medium">{meta.siteCount}</dd>
          </div>
        </div>
        <div>
          <dt className="text-muted">Refresh interval</dt>
          <dd className="font-medium">{meta.refreshIntervalMs / 60000} minutes</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-muted">Last successful fetch</dt>
          <dd className="font-medium">
            {lastFetched
              ? new Date(lastFetched).toLocaleString('en-IN')
              : 'Pending'}
          </dd>
        </div>
      </dl>
    </Card>
  )
}
