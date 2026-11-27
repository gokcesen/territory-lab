import type { Coordinates } from './branch'

export interface VoronoiTerritory {
  branchId: string
  boundary: Coordinates[]
  areaKm2: number
}
