import type { GreenSite } from '../types'

export function exportSitesCsv(sites: GreenSite[]): string {
  const headers = [
    'id',
    'name',
    'zone',
    'category',
    'requested_lat',
    'requested_lng',
    'grid_lat',
    'grid_lng',
    'grid_offset_km',
    'aqi',
    'pm25_ug_m3',
    'precipitation_mm_h',
    'solar_w_m2',
    'status',
    'last_updated',
  ]

  const rows = sites.map((s) =>
    [
      s.id,
      s.name,
      s.zone,
      s.category,
      s.lat,
      s.lng,
      s.gridLat,
      s.gridLng,
      s.gridOffsetKm.toFixed(2),
      Math.round(s.aqi),
      s.pm25.toFixed(2),
      s.precipitation.toFixed(2),
      Math.round(s.solarRadiation),
      s.status,
      s.lastUpdated,
    ]
      .map(csvEscape)
      .join(','),
  )

  return [headers.join(','), ...rows].join('\n')
}

function csvEscape(value: string | number): string {
  const str = String(value)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
