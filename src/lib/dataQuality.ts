import type { DataQualityReport, GreenSite, GridCluster } from '../types'
import { gridCellKey, haversineKm } from './thresholds'

export type { DataQualityReport, GridCluster }

export function analyzeDataQuality(sites: GreenSite[]): DataQualityReport {
  const clusterMap = new Map<string, GridCluster>()

  for (const site of sites) {
    const key = gridCellKey(site.gridLat, site.gridLng)
    const existing = clusterMap.get(key)
    if (existing) {
      existing.siteIds.push(site.id)
      existing.siteNames.push(site.name)
      existing.avgOffsetKm =
        (existing.avgOffsetKm * (existing.siteIds.length - 1) + site.gridOffsetKm) /
        existing.siteIds.length
    } else {
      clusterMap.set(key, {
        cellKey: key,
        gridLat: site.gridLat,
        gridLng: site.gridLng,
        siteIds: [site.id],
        siteNames: [site.name],
        avgOffsetKm: site.gridOffsetKm,
      })
    }
  }

  const clusters = [...clusterMap.values()].sort(
    (a, b) => b.siteIds.length - a.siteIds.length,
  )
  const offsets = sites.map((s) => s.gridOffsetKm)
  const aqis = sites.map((s) => s.aqi)
  const meanAqi = aqis.reduce((a, b) => a + b, 0) / (aqis.length || 1)

  return {
    totalSites: sites.length,
    uniqueGridCells: clusters.length,
    gridReuseRatio: sites.length ? 1 - clusters.length / sites.length : 0,
    maxGridOffsetKm: Math.max(...offsets, 0),
    avgGridOffsetKm: offsets.reduce((a, b) => a + b, 0) / (offsets.length || 1),
    clusters,
    aqiVariance: variance(aqis, meanAqi),
    aqiStdDev: Math.sqrt(variance(aqis, meanAqi)),
  }
}

export function attachGridSharing(sites: GreenSite[]): GreenSite[] {
  const byCell = new Map<string, string[]>()
  for (const site of sites) {
    const key = gridCellKey(site.gridLat, site.gridLng)
    const ids = byCell.get(key) ?? []
    ids.push(site.id)
    byCell.set(key, ids)
  }

  return sites.map((site) => {
    const key = gridCellKey(site.gridLat, site.gridLng)
    const peers = (byCell.get(key) ?? []).filter((id) => id !== site.id)
    return { ...site, sharesGridWith: peers }
  })
}

export function computeGridOffset(
  requestedLat: number,
  requestedLng: number,
  gridLat: number,
  gridLng: number,
): number {
  return haversineKm(requestedLat, requestedLng, gridLat, gridLng)
}

function variance(values: number[], mean: number): number {
  if (values.length <= 1) return 0
  return values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length
}

export function latestHourIndex(times: string[] | undefined, now = Date.now()): number {
  if (!times?.length) return 0
  let best = 0
  let bestDiff = Infinity
  times.forEach((t, i) => {
    const diff = Math.abs(new Date(t).getTime() - now)
    if (diff < bestDiff) {
      bestDiff = diff
      best = i
    }
  })
  return best
}

export function parseMetric(value: number | null | undefined): number | null {
  return value ?? null
}
