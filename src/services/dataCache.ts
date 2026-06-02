import type { GreenSite, HourlyHistory } from '../types'

const CACHE_KEY = 'greengrid:data:v1'
const CACHE_TTL_MS = 15 * 60 * 1000

export interface CachedPayload {
  sites: GreenSite[]
  history: HourlyHistory
  fetchedAt: string
  version: 1
}

export function readCache(): CachedPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedPayload
    if (parsed.version !== 1 || !parsed.fetchedAt) return null
    const age = Date.now() - new Date(parsed.fetchedAt).getTime()
    if (age > CACHE_TTL_MS) return null
    return parsed
  } catch {
    return null
  }
}

export function writeCache(payload: Omit<CachedPayload, 'version'>): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...payload, version: 1 }))
  } catch {
    // Storage full or private mode — non-fatal
  }
}

export function readStaleCache(): CachedPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as CachedPayload
  } catch {
    return null
  }
}
