import proj4 from 'proj4'
import type { Coordinates } from '../../types/branch'

const WGS84 = 'EPSG:4326'
const UTM_33N = 'EPSG:25833'

proj4.defs(
  UTM_33N,
  '+proj=utm +zone=33 +ellps=GRS80 +units=m +no_defs +type=crs',
)

export type ProjectedCoordinates = [number, number]

export function projectCoordinates(
  coordinates: Coordinates,
): ProjectedCoordinates {
  return proj4(WGS84, UTM_33N, [
    coordinates.longitude,
    coordinates.latitude,
  ])
}

export function unprojectCoordinates(
  coordinates: ProjectedCoordinates,
): Coordinates {
  const [longitude, latitude] = proj4(
    UTM_33N,
    WGS84,
    coordinates,
  )

  return { latitude, longitude }
}
