import type { SiteStatus } from '../types'

/** US EPA AQI breakpoints used for status classification. */
export const AQI_THRESHOLDS = {
  good: 50,
  moderate: 100,
  unhealthySensitive: 150,
} as const

export const LAKE_RAIN_WARNING_MM = 5
export const LAKE_RAIN_CRITICAL_MM = 10

export const GRID_RESOLUTION_KM = 11

export function statusFromAqi(aqi: number): SiteStatus {
  if (aqi <= AQI_THRESHOLDS.good) return 'healthy'
  if (aqi <= AQI_THRESHOLDS.moderate) return 'warning'
  return 'critical'
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function gridCellKey(lat: number, lng: number): string {
  return `${lat.toFixed(2)},${lng.toFixed(2)}`
}
