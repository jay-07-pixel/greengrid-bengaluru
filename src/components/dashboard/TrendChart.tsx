import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card } from '../ui/Card'
import type { HourlyHistory } from '../../types'

interface TrendChartProps {
  history: HourlyHistory
  loading: boolean
}

export function TrendChart({ history, loading }: TrendChartProps) {
  const data = history.time.map((time, i) => ({
    time,
    aqi: history.aqi[i] ?? 0,
    precipitation: history.precipitation[i] ?? 0,
    solar: history.solarRadiation[i] ?? 0,
  }))

  return (
    <Card
      title="24-Hour Trends"
      subtitle="City-wide averages from Bengaluru center (Open-Meteo)"
    >
      {loading || data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-muted loading-pulse">
          Loading trend data…
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="aqi"
              name="AQI"
              stroke="#059669"
              strokeWidth={2}
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="precipitation"
              name="Rain (mm)"
              stroke="#0284c7"
              strokeWidth={2}
              dot={false}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="solar"
              name="Solar (W/m²)"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
