import { AlertTriangle } from 'lucide-react'
import { Card } from '../ui/Card'
import type { Alert } from '../../types'

interface AlertsPanelProps {
  alerts: Alert[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <Card title="Live Alerts" subtitle="Auto-generated from threshold rules">
      {alerts.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          All sites within healthy thresholds.
        </p>
      ) : (
        <ul className="space-y-3">
          {alerts.map((alert) => (
            <li
              key={alert.id}
              className={`flex gap-3 rounded-lg border p-3 text-sm ${
                alert.severity === 'critical'
                  ? 'border-red-200 bg-red-50'
                  : 'border-amber-200 bg-amber-50'
              }`}
            >
              <AlertTriangle
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  alert.severity === 'critical' ? 'text-red-600' : 'text-amber-600'
                }`}
              />
              <div>
                <p className="font-medium text-slate-900">{alert.siteName}</p>
                <p className="mt-0.5 text-slate-600">{alert.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
