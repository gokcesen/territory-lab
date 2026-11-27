import type { Branch, Coordinates } from '../../../types/branch'
import type { BranchWithDistance } from '../types/branchDistance'
import { calculateDistance } from '../../../lib/geo/distance'

export function rankBranchesByDistance(
  branches: Branch[],
  origin: Coordinates,
): BranchWithDistance[] {
  return branches
    .map((branch) => ({
      ...branch,
      distanceKm: calculateDistance(origin, branch.location),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
}
