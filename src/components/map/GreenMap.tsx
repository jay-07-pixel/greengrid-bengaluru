import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useEffect } from 'react'
import { BENGALURU_CENTER } from '../../config/bengaluruSites'
import type { GreenSite } from '../../types'
import { Badge } from '../ui/Badge'

function createIcon(status: GreenSite['status']) {
  return L.divIcon({
    className: '',
    html: `<div class="custom-marker ${status}"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  })
}

function FlyToSite({ site }: { site: GreenSite | null }) {
  const map = useMap()
  useEffect(() => {
    if (site) {
      map.flyTo([site.lat, site.lng], 14, { duration: 1.2 })
    }
  }, [site, map])
  return null
}

interface GreenMapProps {
  sites: GreenSite[]
  selectedSite: GreenSite | null
  onSelectSite: (id: string) => void
}

export function GreenMap({ sites, selectedSite, onSelectSite }: GreenMapProps) {
  return (
    <MapContainer
      center={[BENGALURU_CENTER.lat, BENGALURU_CENTER.lng]}
      zoom={11}
      scrollWheelZoom
      className="h-full min-h-[420px]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToSite site={selectedSite} />
      {sites.map((site) => (
        <Marker
          key={site.id}
          position={[site.lat, site.lng]}
          icon={createIcon(site.status)}
          eventHandlers={{ click: () => onSelectSite(site.id) }}
        >
          <Popup>
            <div className="min-w-[180px] text-sm">
              <p className="font-semibold text-slate-900">{site.name}</p>
              <p className="mt-1 text-xs text-slate-500">{site.zone} · {site.category}</p>
              <div className="mt-2 space-y-1 text-xs">
                <p>AQI: <strong>{Math.round(site.aqi)}</strong></p>
                <p>PM2.5: <strong>{site.pm25.toFixed(1)} µg/m³</strong></p>
                <p>Rain: <strong>{site.precipitation.toFixed(1)} mm/h</strong></p>
              </div>
              <div className="mt-2">
                <Badge status={site.status} />
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
