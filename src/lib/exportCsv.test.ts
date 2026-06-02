import { describe, expect, it } from 'vitest'
import { exportSitesCsv } from './exportCsv'
import type { GreenSite } from '../types'

const sample: GreenSite = {
  id: 'lalbagh',
  name: 'Lalbagh, "Garden"',
  zone: 'South',
  category: 'park',
  lat: 12.9507,
  lng: 77.5848,
  description: '',
  gridLat: 13.0,
  gridLng: 77.6,
  gridOffsetKm: 2.1,
  sharesGridWith: [],
  aqi: 45,
  pm25: 12.5,
  precipitation: 0,
  solarRadiation: 800,
  status: 'healthy',
  lastUpdated: '2026-06-02T10:00:00',
}

describe('exportSitesCsv', () => {
  it('includes header row and data row', () => {
    const csv = exportSitesCsv([sample])
    const lines = csv.split('\n')
    expect(lines[0]).toContain('grid_offset_km')
    expect(lines[1]).toContain('lalbagh')
    expect(lines[1]).toContain('2.10')
  })

  it('escapes commas in names', () => {
    const csv = exportSitesCsv([sample])
    expect(csv).toContain('"Lalbagh, ""Garden"""')
  })
})
