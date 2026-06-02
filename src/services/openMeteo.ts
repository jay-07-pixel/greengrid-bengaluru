import { BENGALURU_CENTER, REFRESH_INTERVAL_MS, SITE_DEFINITIONS } from '../config/bengaluruSites'
import { buildAlerts } from '../lib/alerts'
import {
  attachGridSharing,
  computeGridOffset,
  latestHourIndex,
  parseMetric,
} from '../lib/dataQuality'
import { statusFromAqi } from '../lib/thresholds'
import type { Alert, GreenSite, HourlyHistory, LiveDataPayload } from '../types'

const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

function buildCoordinateQuery(): string {
  const lats = SITE_DEFINITIONS.map((s) => s.lat).join(',')
  const lngs = SITE_DEFINITIONS.map((s) => s.lng).join(',')
  return `latitude=${lats}&longitude=${lngs}`
}

interface AirQualityResponse {
  latitude?: number
  longitude?: number
  hourly?: {
    time?: string[]
    us_aqi?: (number | null)[]
    pm2_5?: (number | null)[]
  }
}

interface WeatherResponse {
  hourly?: {
    time?: string[]
    precipitation?: (number | null)[]
    shortwave_radiation?: (number | null)[]
  }
}

function buildAirQualityUrl(): string {
  return (
    `${AIR_QUALITY_URL}?${buildCoordinateQuery()}` +
    '&hourly=us_aqi,pm2_5&timezone=Asia%2FKolkata&forecast_days=1'
  )
}

function buildWeatherUrl(): string {
  return (
    `${WEATHER_URL}?${buildCoordinateQuery()}` +
    '&hourly=precipitation,shortwave_radiation&timezone=Asia%2FKolkata&forecast_days=1'
  )
}

async function fetchAirQuality(): Promise<AirQualityResponse[]> {
  const res = await fetch(buildAirQualityUrl())
  if (!res.ok) throw new Error(`Air quality API error: ${res.status}`)
  return res.json()
}

async function fetchWeather(): Promise<WeatherResponse[]> {
  const res = await fetch(buildWeatherUrl())
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`)
  return res.json()
}

function requireMetric(value: number | null, label: string): number {
  if (value === null) throw new Error(`Missing ${label} in API response`)
  return value
}

export async function fetchLiveBengaluruData(): Promise<LiveDataPayload> {
  const [airData, weatherData] = await Promise.all([fetchAirQuality(), fetchWeather()])

  const airList = Array.isArray(airData) ? airData : [airData]
  const weatherList = Array.isArray(weatherData) ? weatherData : [weatherData]

  const fetchedAt = new Date().toISOString()
  const sites: GreenSite[] = SITE_DEFINITIONS.map((def, i) => {
    const air = airList[i] ?? airList[0]
    const weather = weatherList[i] ?? weatherList[0]
    const idx = latestHourIndex(air.hourly?.time)

    const gridLat = air.latitude ?? def.lat
    const gridLng = air.longitude ?? def.lng
    const aqi = requireMetric(parseMetric(air.hourly?.us_aqi?.[idx]), 'US AQI')
    const pm25 = requireMetric(parseMetric(air.hourly?.pm2_5?.[idx]), 'PM2.5')
    const precipitation = requireMetric(
      parseMetric(weather.hourly?.precipitation?.[idx]),
      'precipitation',
    )
    const solarRadiation = requireMetric(
      parseMetric(weather.hourly?.shortwave_radiation?.[idx]),
      'solar radiation',
    )

    return {
      ...def,
      gridLat,
      gridLng,
      gridOffsetKm: computeGridOffset(def.lat, def.lng, gridLat, gridLng),
      sharesGridWith: [],
      aqi,
      pm25,
      precipitation,
      solarRadiation,
      status: statusFromAqi(aqi),
      lastUpdated: air.hourly?.time?.[idx] ?? fetchedAt,
    }
  })

  const history = await fetchCenterHistory()
  const alerts = buildAlerts(sites)

  return {
    sites: attachGridSharing(sites),
    history,
    alerts,
    fetchedAt,
    meta: {
      airQualityUrl: AIR_QUALITY_URL,
      weatherUrl: WEATHER_URL,
      siteCount: SITE_DEFINITIONS.length,
      refreshIntervalMs: REFRESH_INTERVAL_MS,
    },
  }
}

async function fetchCenterHistory(): Promise<HourlyHistory> {
  const url =
    `${AIR_QUALITY_URL}?latitude=${BENGALURU_CENTER.lat}&longitude=${BENGALURU_CENTER.lng}` +
    '&hourly=us_aqi&timezone=Asia%2FKolkata&past_days=1&forecast_days=0'

  const weatherUrl =
    `${WEATHER_URL}?latitude=${BENGALURU_CENTER.lat}&longitude=${BENGALURU_CENTER.lng}` +
    '&hourly=precipitation,shortwave_radiation&timezone=Asia%2FKolkata&past_days=1&forecast_days=0'

  const [airRes, weatherRes] = await Promise.all([fetch(url), fetch(weatherUrl)])
  if (!airRes.ok || !weatherRes.ok) {
    throw new Error('Failed to fetch historical trend data')
  }

  const air: AirQualityResponse = await airRes.json()
  const weather: WeatherResponse = await weatherRes.json()

  const times = air.hourly?.time ?? []
  const last24 = times.slice(-24)

  const num = (v: number | null | undefined) => v ?? 0

  return {
    time: last24.map((t) =>
      new Date(t).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    ),
    aqi: (air.hourly?.us_aqi ?? []).slice(-24).map((v) => num(v)),
    precipitation: (weather.hourly?.precipitation ?? []).slice(-24).map((v) => num(v)),
    solarRadiation: (weather.hourly?.shortwave_radiation ?? [])
      .slice(-24)
      .map((v) => num(v)),
  }
}

export type { Alert, GreenSite, HourlyHistory }
