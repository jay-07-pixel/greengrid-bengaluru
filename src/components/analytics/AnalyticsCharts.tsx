import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ZONE_COLORS } from '../../config/bengaluruSites'
import { Card } from '../ui/Card'
import type { GreenSite } from '../../types'

interface ZoneChartProps {
  byZone: Record<string, { total: number; aqiSum: number }>
}

export function ZoneChart({ byZone }: ZoneChartProps) {
  const data = Object.entries(byZone).map(([zone, { total, aqiSum }]) => ({
    zone,
    avgAqi: Math.round(aqiSum / total),
    sites: total,
  }))

  return (
    <Card title="Zone Comparison" subtitle="Average AQI by Bengaluru zone">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="zone" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 11 }} label={{ value: 'AQI', angle: -90, position: 'insideLeft' }} />
          <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="avgAqi" name="Avg AQI" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.zone} fill={ZONE_COLORS[entry.zone] ?? '#64748b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}

interface HealthMatrixProps {
  sites: GreenSite[]
}

export function HealthMatrix({ sites }: HealthMatrixProps) {
  const zones = [...new Set(sites.map((s) => s.zone))].sort()
  const categories = ['lake', 'park', 'corridor', 'garden'] as const

  function cellAqi(zone: string, category: typeof categories[number]) {
    const matched = sites.filter((s) => s.zone === zone && s.category === category)
    if (!matched.length) return null
    return Math.round(matched.reduce((a, s) => a + s.aqi, 0) / matched.length)
  }

  function cellColor(aqi: number | null) {
    if (aqi === null) return 'bg-slate-100 text-slate-400'
    if (aqi <= 50) return 'bg-emerald-100 text-emerald-800'
    if (aqi <= 100) return 'bg-amber-100 text-amber-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <Card title="Green Space Health Matrix" subtitle="Average AQI by zone × category">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[400px] text-sm">
          <thead>
            <tr>
              <th className="pb-2 text-left text-xs font-semibold uppercase text-muted">Zone</th>
              {categories.map((c) => (
                <th key={c} className="pb-2 text-center text-xs font-semibold capitalize text-muted">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {zones.map((zone) => (
              <tr key={zone}>
                <td className="py-2 pr-4 font-medium text-slate-700">{zone}</td>
                {categories.map((cat) => {
                  const aqi = cellAqi(zone, cat)
                  return (
                    <td key={cat} className="p-1">
                      <div
                        className={`rounded-md py-2 text-center text-xs font-semibold ${cellColor(aqi)}`}
                      >
                        {aqi ?? '—'}
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

interface SolarChartProps {
  history: { time: string[]; solarRadiation: number[] }
}

export function SolarChart({ history }: SolarChartProps) {
  const data = history.time.map((time, i) => ({
    time,
    solar: history.solarRadiation[i] ?? 0,
  }))

  return (
    <Card title="Solar Irradiance" subtitle="24-hour renewable energy potential (W/m²)">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="time" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="solar" name="W/m²" fill="#f59e0b" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
