import type { ReactNode } from 'react'
import { MapContainer, TileLayer, ZoomControl } from 'react-leaflet'
import type { LatLngTuple } from 'leaflet'
import 'leaflet/dist/leaflet.css'

const BERLIN_CENTER: LatLngTuple = [52.52, 13.405]
const DEFAULT_ZOOM = 12

interface BaseMapProps {
  children?: ReactNode
}

export function BaseMap({ children }: BaseMapProps) {
  return (
    <MapContainer
      center={BERLIN_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom
      zoomControl={false}
      className="z-0 h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ZoomControl position="bottomright" />

      {children}
    </MapContainer>
  )
}
