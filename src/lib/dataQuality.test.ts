import { describe, expect, it } from 'vitest'
import {
  analyzeDataQuality,
  attachGridSharing,
  computeGridOffset,
  latestHourIndex,
} from './dataQuality'
import type { GreenSite } from '../types'

function site(id: string, gridLat: number, gridLng: number, aqi: number): GreenSite {
  return {
    id,
    name: id,
    zone: 'Central',
    category: 'park',
    lat: gridLat,
    lng: gridLng,
    description: '',
    gridLat,
    gridLng,
    gridOffsetKm: 0,
    sharesGridWith: [],
    aqi,
    pm25: 10,
    precipitation: 0,
    solarRadiation: 100,
    status: 'healthy',
    lastUpdated: '2026-06-02T10:00:00',
  }
}

describe('analyzeDataQuality', () => {
  it('detects grid cell reuse', () => {
    const sites = [
      site('a', 13.0, 77.6, 50),
      site('b', 13.0, 77.6, 50),
      site('c', 12.5, 77.2, 60),
    ]
    const report = analyzeDataQuality(sites)
    expect(report.totalSites).toBe(3)
    expect(report.uniqueGridCells).toBe(2)
    expect(report.gridReuseRatio).toBeCloseTo(1 / 3, 2)
  })

  it('computes AQI standard deviation', () => {
    const sites = [site('a', 13, 77.6, 40), site('b', 12.5, 77.2, 60)]
    const report = analyzeDataQuality(sites)
    expect(report.aqiStdDev).toBe(10)
  })
})

describe('attachGridSharing', () => {
  it('links peers sharing a grid cell', () => {
    const result = attachGridSharing([
      site('a', 13.0, 77.6, 50),
      site('b', 13.0, 77.6, 50),
    ])
    expect(result[0].sharesGridWith).toEqual(['b'])
    expect(result[1].sharesGridWith).toEqual(['a'])
  })
})

describe('latestHourIndex', () => {
  it('picks nearest timestep to now', () => {
    const now = new Date('2026-06-02T12:00:00').getTime()
    const times = ['2026-06-02T10:00', '2026-06-02T11:00', '2026-06-02T13:00']
    expect(latestHourIndex(times, now)).toBe(1)
  })
})

describe('computeGridOffset', () => {
  it('returns zero for identical coordinates', () => {
    expect(computeGridOffset(12.97, 77.59, 12.97, 77.59)).toBe(0)
  })
})
