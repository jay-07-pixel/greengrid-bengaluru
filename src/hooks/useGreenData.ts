import { useCallback, useEffect, useMemo, useState } from 'react'
import { REFRESH_INTERVAL_MS } from '../config/bengaluruSites'
import { analyzeDataQuality } from '../lib/dataQuality'
import { buildAlerts } from '../lib/alerts'
import { readCache, readStaleCache, writeCache } from '../services/dataCache'
import { fetchLiveBengaluruData } from '../services/openMeteo'
import type {
  Alert,
  CategoryFilter,
  FetchMeta,
  GreenSite,
  HourlyHistory,
  PageId,
  StatusFilter,
} from '../types'

const defaultCategory: CategoryFilter = {
  lake: true,
  park: true,
  corridor: true,
  garden: true,
}

const defaultStatus: StatusFilter = {
  healthy: true,
  warning: true,
  critical: true,
}

export function useGreenData() {
  const [page, setPage] = useState<PageId>('overview')
  const [sites, setSites] = useState<GreenSite[]>([])
  const [history, setHistory] = useState<HourlyHistory>({
    time: [],
    aqi: [],
    precipitation: [],
    solarRadiation: [],
  })
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [meta, setMeta] = useState<FetchMeta | null>(null)
  const [loading, setLoading] = useState(true)
  const [usingCache, setUsingCache] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastFetched, setLastFetched] = useState<string | null>(null)
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>(defaultCategory)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(defaultStatus)

  const applyPayload = useCallback(
    (data: Awaited<ReturnType<typeof fetchLiveBengaluruData>>, fromCache: boolean) => {
      setSites(data.sites)
      setHistory(data.history)
      setAlerts(data.alerts ?? buildAlerts(data.sites))
      setMeta(data.meta)
      setLastFetched(data.fetchedAt)
      setUsingCache(fromCache)
      setError(null)
    },
    [],
  )

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await fetchLiveBengaluruData()
      applyPayload(data, false)
      writeCache({ sites: data.sites, history: data.history, fetchedAt: data.fetchedAt })
    } catch (err) {
      const stale = readStaleCache()
      if (stale) {
        applyPayload(
          {
            ...stale,
            alerts: buildAlerts(stale.sites),
            meta: {
              airQualityUrl: 'https://air-quality-api.open-meteo.com/v1/air-quality',
              weatherUrl: 'https://api.open-meteo.com/v1/forecast',
              siteCount: stale.sites.length,
              refreshIntervalMs: REFRESH_INTERVAL_MS,
            },
          },
          true,
        )
        setError(
          err instanceof Error
            ? `${err.message} — showing last cached snapshot`
            : 'Network error — showing cached data',
        )
      } else {
        setError(err instanceof Error ? err.message : 'Failed to load live data')
      }
    } finally {
      setLoading(false)
    }
  }, [applyPayload])

  useEffect(() => {
    const cached = readCache()
    if (cached) {
      applyPayload(
        {
          ...cached,
          alerts: buildAlerts(cached.sites),
          meta: {
            airQualityUrl: 'https://air-quality-api.open-meteo.com/v1/air-quality',
            weatherUrl: 'https://api.open-meteo.com/v1/forecast',
            siteCount: cached.sites.length,
            refreshIntervalMs: REFRESH_INTERVAL_MS,
          },
        },
        true,
      )
      setLoading(false)
    }
    loadData()
    const id = window.setInterval(loadData, REFRESH_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [applyPayload, loadData])

  const filteredSites = useMemo(
    () => sites.filter((s) => categoryFilter[s.category] && statusFilter[s.status]),
    [sites, categoryFilter, statusFilter],
  )

  const selectedSite = useMemo(
    () => sites.find((s) => s.id === selectedSiteId) ?? null,
    [sites, selectedSiteId],
  )

  const dataQuality = useMemo(() => analyzeDataQuality(sites), [sites])

  const stats = useMemo(() => {
    const avgAqi =
      sites.length > 0 ? sites.reduce((sum, s) => sum + s.aqi, 0) / sites.length : 0
    const avgSolar =
      sites.length > 0
        ? sites.reduce((sum, s) => sum + s.solarRadiation, 0) / sites.length
        : 0
    const byCategory = sites.reduce(
      (acc, s) => {
        acc[s.category] = (acc[s.category] ?? 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    const byZone = sites.reduce(
      (acc, s) => {
        if (!acc[s.zone]) acc[s.zone] = { total: 0, aqiSum: 0 }
        acc[s.zone].total += 1
        acc[s.zone].aqiSum += s.aqi
        return acc
      },
      {} as Record<string, { total: number; aqiSum: number }>,
    )

    return { avgAqi, avgSolar, byCategory, byZone }
  }, [sites])

  return {
    page,
    setPage,
    sites,
    filteredSites,
    history,
    alerts,
    meta,
    dataQuality,
    loading,
    usingCache,
    error,
    lastFetched,
    selectedSite,
    selectedSiteId,
    setSelectedSiteId,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    stats,
    refresh: loadData,
  }
}

export type GreenData = ReturnType<typeof useGreenData>
