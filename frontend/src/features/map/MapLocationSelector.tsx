import { useEffect } from 'react'
import { useMap, useMapEvents } from 'react-leaflet'
import { useWorkspace } from '../../hooks/useWorkspace'

export function MapLocationSelector() {
  const map = useMap()

  const { isSelectingLocation, setUserLocation, setIsSelectingLocation } = useWorkspace()

  useEffect(() => {
    if (!isSelectingLocation) {
      return
    }

    const container = map.getContainer()
    const previousCursor = container.style.cursor

    container.style.cursor = 'crosshair'

    return () => {
      container.style.cursor = previousCursor
    }
  }, [map, isSelectingLocation])

  useMapEvents({
    click(event) {
      if (!isSelectingLocation) {
        return
      }

      setUserLocation({
        latitude: event.latlng.lat,
        longitude: event.latlng.lng,
      })

      setIsSelectingLocation(false)
    },
  })

  return null
}
