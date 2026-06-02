export type SiteCategory = 'lake' | 'park' | 'corridor' | 'garden'
export type SiteStatus = 'healthy' | 'warning' | 'critical'
export type PageId = 'overview' | 'map' | 'analytics' | 'methodology'

export interface SiteDefinition {
  id: string
  name: string
  zone: string
  category: SiteCategory
  lat: number
  lng: number
  description: string
}

export interface GreenSite extends SiteDefinition {
  /** Coordinates returned by Open-Meteo (snapped to model grid). */
  gridLat: number
  gridLng: number
  /** Distance between requested site coords and model grid cell (km). */
  gridOffsetKm: number
  /** Other site IDs sharing the same model grid cell. */
  sharesGridWith: string[]
  aqi: number
  pm25: number
  precipitation: number
  solarRadiation: number
  status: SiteStatus
  lastUpdated: string
}

export interface Alert {
  id: string
  siteId: string
  siteName: string
  message: string
  severity: 'warning' | 'critical'
  timestamp: string
}

export interface HourlyHistory {
  time: string[]
  aqi: number[]
  precipitation: number[]
  solarRadiation: number[]
}

export interface CategoryFilter {
  lake: boolean
  park: boolean
  corridor: boolean
  garden: boolean
}

export interface StatusFilter {
  healthy: boolean
  warning: boolean
  critical: boolean
}

export interface DataQualityReport {
  totalSites: number
  uniqueGridCells: number
  gridReuseRatio: number
  maxGridOffsetKm: number
  avgGridOffsetKm: number
  clusters: GridCluster[]
  aqiVariance: number
  aqiStdDev: number
}

export interface GridCluster {
  cellKey: string
  gridLat: number
  gridLng: number
  siteIds: string[]
  siteNames: string[]
  avgOffsetKm: number
}

export interface FetchMeta {
  airQualityUrl: string
  weatherUrl: string
  siteCount: number
  refreshIntervalMs: number
}

export interface LiveDataPayload {
  sites: GreenSite[]
  history: HourlyHistory
  alerts: Alert[]
  fetchedAt: string
  meta: FetchMeta
}
