# GreenGrid Bengaluru

**Research-grade urban environmental dashboard** for Bengaluru — live air quality, rainfall, and solar data across 15 curated green-space locations, with **documented methodology**, **grid-resolution analysis**, **unit tests**, and **CI**.

Built for **IIT-level internship portfolios**: demonstrates front-end engineering, geospatial visualization, UI/UX, and scientific honesty about data limitations.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=githubactions&logoColor=white" alt="CI" />
  <img src="https://img.shields.io/badge/Leaflet-Maps-199900?logo=leaflet&logoColor=white" alt="Leaflet" />
</p>

---

## What makes this IIT-level

| Signal | Implementation |
|--------|----------------|
| **Reproducible pipeline** | Documented batch API flow in [ARCHITECTURE.md](./ARCHITECTURE.md) + in-app **Methodology** page |
| **Scientific honesty** | Grid snap offsets, cell reuse ratio, shared-cell warnings — no fake sensor narrative |
| **Tested logic** | Vitest unit tests for thresholds, alerts, grid analysis, CSV export |
| **Engineering discipline** | TypeScript strict mode, client cache w/ stale fallback, lazy-loaded map bundle |
| **Research utility** | CSV export with grid metadata for external analysis |
| **CI** | GitHub Actions: test + build on every push |

---

## Overview

- **15 monitoring sites** at real Bengaluru landmarks (Lalbagh, Cubbon Park, Bellandur Lake, Hebbal Lake, Turahalli Forest, etc.)
- **Live metrics** from [Open-Meteo](https://open-meteo.com/) — Copernicus CAMS air quality + weather forecast
- **Interactive map** (Leaflet + OpenStreetMap) with filters, popups, fly-to
- **Analytics** — zone charts, health matrix, **model grid collision analysis**
- **Methodology page** — sources, EPA AQI thresholds, limitations, references

---

## Live data (what is real)

| Metric | Source |
|--------|--------|
| US AQI, PM2.5 | Open-Meteo Air Quality API (Copernicus CAMS, ~11 km grid) |
| Precipitation, solar radiation | Open-Meteo Weather API |

**Not physical IoT sensors.** Curated site coordinates are mapped onto the nearest model grid cell. The dashboard quantifies and displays this limitation explicitly.

---

## Getting started

```bash
cd greengrid-bengaluru
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # production build
```

---

## Project structure

```
greengrid-bengaluru/
├── src/
│   ├── config/bengaluruSites.ts   # Site definitions
│   ├── services/
│   │   ├── openMeteo.ts           # API orchestration
│   │   └── dataCache.ts           # localStorage cache
│   ├── lib/                       # Pure, tested modules
│   │   ├── thresholds.ts          # EPA AQI rules
│   │   ├── alerts.ts
│   │   ├── dataQuality.ts         # Grid analysis
│   │   └── exportCsv.ts
│   ├── hooks/useGreenData.ts
│   ├── components/                # UI by domain
│   └── pages/                     # Overview, Map, Analytics, Methodology
├── ARCHITECTURE.md
├── .github/workflows/ci.yml
└── vitest.config.ts
```

---

## Resume bullet (copy-ready)

> Built a research-oriented geospatial environmental dashboard integrating Open-Meteo CAMS air-quality and weather APIs across 15 Bengaluru green-space locations; implemented grid-resolution analysis, EPA-threshold alert engine with Vitest coverage, CSV export, client-side caching, and documented methodology/limitations for reproducible data visualization.

---

## Deployment

```bash
npm run build
```

Deploy `dist/` to Vercel, Netlify, or GitHub Pages. **Add the live URL to your resume.**

---

## License

MIT
