# Architecture — GreenGrid Bengaluru

Research-oriented environmental dashboard with documented data pipeline, test coverage, and explicit model limitations.

## System context

```mermaid
flowchart LR
  subgraph Client["Browser (React SPA)"]
    UI[Pages & Components]
    Hook[useGreenData]
    Cache[(localStorage cache)]
    Lib[lib: thresholds, alerts, dataQuality]
  end

  subgraph External["External APIs"]
    CAMS[Open-Meteo Air Quality\nCopernicus CAMS]
    WX[Open-Meteo Weather\nERA5 forecast]
    OSM[OpenStreetMap tiles]
  end

  UI --> Hook
  Hook --> Lib
  Hook --> Cache
  Hook -->|batch fetch| CAMS
  Hook -->|batch fetch| WX
  UI -->|map tiles| OSM
```

## Module responsibilities

| Module | Role |
|--------|------|
| `config/bengaluruSites.ts` | Curated site metadata (static) |
| `services/openMeteo.ts` | HTTP orchestration, response parsing |
| `services/dataCache.ts` | 15-min TTL client cache + stale fallback |
| `lib/thresholds.ts` | EPA AQI classification, haversine distance |
| `lib/alerts.ts` | Pure alert generation (unit tested) |
| `lib/dataQuality.ts` | Grid collision analysis, statistics |
| `lib/exportCsv.ts` | Research CSV export |
| `hooks/useGreenData.ts` | State, filters, refresh loop |

## Data flow

1. **Batch request** — 15 coordinates sent as comma-separated lists in one air-quality and one weather call (minimizes HTTP overhead).
2. **Timestep selection** — `latestHourIndex()` picks the hourly array index closest to current time.
3. **Grid metadata** — API-returned `latitude`/`longitude` may differ from requested coords; offset stored as `gridOffsetKm`.
4. **Quality analysis** — `analyzeDataQuality()` groups sites by snapped grid cell; surfaces reuse ratio for reviewers.
5. **Cache** — Successful payloads written to `localStorage`; stale data shown on network failure with explicit banner.

## Testing strategy

Unit tests (Vitest) cover pure functions only — no DOM, no live API:

- AQI threshold boundaries
- Alert rule generation
- Grid clustering & variance
- CSV escaping

CI (GitHub Actions) runs `npm test` and `npm run build` on every push.

## Design decisions

| Decision | Rationale |
|----------|-----------|
| No fake metric fallbacks | Missing API fields throw — avoids silent bad data |
| Methodology page in-app | Reviewers see limitations without reading GitHub |
| Lazy-loaded map | Code-split Leaflet bundle (~700 KB) |
| Client-only | Zero infra cost; honest about no server-side archive |

## Future extensions (IIT-relevant)

- Validate against CPCB open monitoring stations
- Server-side cache + historical time-series DB
- Uncertainty bands from ensemble forecasts
- Publish as reproducible Jupyter + API notebook
