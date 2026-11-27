import type { Coordinates } from '../../types/branch'

const EARTH_RADIUS_KM = 6371

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180
}

export function calculateDistance(
  origin: Coordinates,
  destination: Coordinates,
): number {
  const latitude1 = toRadians(origin.latitude)
  const latitude2 = toRadians(destination.latitude)

  const deltaLatitude = latitude2 - latitude1
  const deltaLongitude = toRadians(
    destination.longitude - origin.longitude,
  )

  const a =
    Math.sin(deltaLatitude / 2) ** 2 +
    Math.cos(latitude1) *
      Math.cos(latitude2) *
      Math.sin(deltaLongitude / 2) ** 2

  const c = 2 * Math.asin(Math.sqrt(Math.min(1, a)))

  return EARTH_RADIUS_KM * c
}
