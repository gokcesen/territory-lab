import { Delaunay } from 'd3-delaunay'
import type { Branch } from '../../types/branch'
import type { VoronoiTerritory } from '../../types/territory'
import { projectCoordinates, unprojectCoordinates } from './projection'
import { calculatePolygonArea } from './polygon'

export type VoronoiBounds = [number, number, number, number]

export function generateVoronoiTerritories(
  branches: Branch[],
  bounds: VoronoiBounds,
): VoronoiTerritory[] {
  if (branches.length === 0) {
    return []
  }

  const points = branches.map((branch) => projectCoordinates(branch.location))

  const delaunay = Delaunay.from(points)
  const voronoi = delaunay.voronoi(bounds)

  const territories: VoronoiTerritory[] = []

  branches.forEach((branch, index) => {
    const polygon = voronoi.cellPolygon(index)

    if (!polygon) {
      return
    }

    territories.push({
      branchId: branch.id,
      boundary: polygon.map(unprojectCoordinates),
      areaKm2: calculatePolygonArea(polygon),
    })
  })

  return territories
}
