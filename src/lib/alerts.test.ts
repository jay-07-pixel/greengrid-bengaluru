import { describe, expect, it } from 'vitest'
import { buildAlerts } from './alerts'
import type { GreenSite } from '../types'

function mockSite(overrides: Partial<GreenSite> = {}): GreenSite {
  return {
    id: 'test',
    name: 'Test Site',
    zone: 'Central',
    category: 'park',
    lat: 12.97,
    lng: 77.59,
    description: 'Test',
    gridLat: 12.97,
    gridLng: 77.59,
    gridOffsetKm: 0.5,
    sharesGridWith: [],
    aqi: 40,
    pm25: 10,
    precipitation: 0,
    solarRadiation: 500,
    status: 'healthy',
    lastUpdated: '2026-06-02T10:00:00',
    ...overrides,
  }
}

describe('buildAlerts', () => {
  it('returns no alerts for healthy sites with no rain', () => {
    expect(buildAlerts([mockSite()])).toHaveLength(0)
  })

  it('creates warning alert for moderate AQI', () => {
    const alerts = buildAlerts([mockSite({ aqi: 75, status: 'warning' })])
    expect(alerts).toHaveLength(1)
    expect(alerts[0].severity).toBe('warning')
  })

  it('creates critical alert for poor AQI', () => {
    const alerts = buildAlerts([mockSite({ aqi: 150, status: 'critical' })])
    expect(alerts[0].severity).toBe('critical')
  })

  it('creates lake rain alert at threshold', () => {
    const alerts = buildAlerts([
      mockSite({ category: 'lake', precipitation: 6, id: 'lake1', name: 'Lake A' }),
    ])
    expect(alerts.some((a) => a.id.includes('rain'))).toBe(true)
  })

  it('respects maxAlerts cap', () => {
    const sites = Array.from({ length: 20 }, (_, i) =>
      mockSite({ id: `s${i}`, aqi: 150, status: 'critical' }),
    )
    expect(buildAlerts(sites, 5)).toHaveLength(5)
  })
})
