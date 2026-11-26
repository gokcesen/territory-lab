import { useState } from 'react'
import { useWorkspace } from './useWorkspace'

export function useGeolocation() {
  const { setUserLocation } = useWorkspace()

  const [isLocating, setIsLocating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function requestLocation() {
    setError(null)

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }

    setIsLocating(true)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })

        setIsLocating(false)
      },
      (positionError) => {
        switch (positionError.code) {
          case 1:
            setError('Location permission was denied.')
            break
          case 2:
            setError('Your location could not be determined.')
            break
          case 3:
            setError('Location request timed out.')
            break
          default:
            setError('Unable to retrieve your location.')
        }

        setIsLocating(false)
      },
      {
        enableHighAccuracy: false,
        timeout: 10_000,
        maximumAge: 60_000,
      },
    )
  }

  return {
    requestLocation,
    isLocating,
    error,
  }
}
