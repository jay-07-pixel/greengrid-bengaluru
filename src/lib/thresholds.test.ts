import { describe, expect, it } from 'vitest'
import { AQI_THRESHOLDS, haversineKm, statusFromAqi } from './thresholds'

describe('statusFromAqi', () => {
  it('classifies good air as healthy', () => {
    expect(statusFromAqi(AQI_THRESHOLDS.good)).toBe('healthy')
    expect(statusFromAqi(25)).toBe('healthy')
  })

  it('classifies moderate air as warning', () => {
    expect(statusFromAqi(AQI_THRESHOLDS.good + 1)).toBe('warning')
    expect(statusFromAqi(AQI_THRESHOLDS.moderate)).toBe('warning')
  })

  it('classifies unhealthy air as critical', () => {
    expect(statusFromAqi(AQI_THRESHOLDS.moderate + 1)).toBe('critical')
  })
})

describe('haversineKm', () => {
  it('computes known distance approximately', () => {
    // Bengaluru center to Lalbagh ~3 km
    const d = haversineKm(12.9716, 77.5946, 12.9507, 77.5848)
    expect(d).toBeGreaterThan(2)
    expect(d).toBeLessThan(5)
  })
})
