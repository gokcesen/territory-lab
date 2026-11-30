import type { Branch } from '../../../types/branch'
import { calculateDistance } from '../../../lib/geo/distance'

const DEFAULT_GROUPING_DISTANCE_KM = 0.5

export function groupNearbyBranches(
  branches: Branch[],
  thresholdKm = DEFAULT_GROUPING_DISTANCE_KM,
): Branch[] {
  const representatives: Branch[] = []

  const prioritizedBranches = [...branches].sort((a, b) => {
    const aPriority = a.category === 'shop' ? 0 : 1
    const bPriority = b.category === 'shop' ? 0 : 1

    return aPriority - bPriority || a.id.localeCompare(b.id)
  })

  for (const branch of prioritizedBranches) {
    const isNearby = representatives.some(
      (representative) => calculateDistance(representative.location, branch.location) < thresholdKm,
    )

    if (!isNearby) {
      representatives.push(branch)
    }
  }

  return representatives
}
