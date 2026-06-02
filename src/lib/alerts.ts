import type { Alert, GreenSite } from '../types'
import { LAKE_RAIN_CRITICAL_MM, LAKE_RAIN_WARNING_MM } from './thresholds'

export function buildAlerts(sites: GreenSite[], maxAlerts = 8): Alert[] {
  const alerts: Alert[] = []
  const now = new Date().toISOString()

  for (const site of sites) {
    if (site.status === 'critical') {
      alerts.push({
        id: `${site.id}-aqi`,
        siteId: site.id,
        siteName: site.name,
        message: `Poor air quality (AQI ${Math.round(site.aqi)}) — limit outdoor activity near this site.`,
        severity: 'critical',
        timestamp: now,
      })
    } else if (site.status === 'warning') {
      alerts.push({
        id: `${site.id}-aqi-warn`,
        siteId: site.id,
        siteName: site.name,
        message: `Moderate air quality (AQI ${Math.round(site.aqi)}) — sensitive groups should take caution.`,
        severity: 'warning',
        timestamp: now,
      })
    }

    if (site.category === 'lake' && site.precipitation >= LAKE_RAIN_WARNING_MM) {
      alerts.push({
        id: `${site.id}-rain`,
        siteId: site.id,
        siteName: site.name,
        message: `Heavy rainfall (${site.precipitation.toFixed(1)} mm/h) — monitor lake levels and nearby roads.`,
        severity: site.precipitation >= LAKE_RAIN_CRITICAL_MM ? 'critical' : 'warning',
        timestamp: now,
      })
    }
  }

  return alerts.slice(0, maxAlerts)
}
