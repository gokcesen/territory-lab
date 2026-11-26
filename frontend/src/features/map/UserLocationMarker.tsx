import { divIcon } from 'leaflet'
import { Marker, Popup } from 'react-leaflet'
import { useWorkspace } from '../../hooks/useWorkspace'

const userLocationIcon = divIcon({
  className: '',
  html: '<div class="size-5 rounded-full border-[3px] border-white bg-blue-500 shadow-md"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
  popupAnchor: [0, -10],
})

export function UserLocationMarker() {
  const { userLocation } = useWorkspace()

  if (!userLocation) {
    return null
  }

  return (
    <Marker
      position={[userLocation.latitude, userLocation.longitude]}
      icon={userLocationIcon}
      title="Your location"
      zIndexOffset={1000}
    >
      <Popup>Your location</Popup>
    </Marker>
  )
}
