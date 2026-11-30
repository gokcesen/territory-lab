import { useMemo } from 'react'
import type { Branch } from '../../../types/branch'
import { generateVoronoiTerritories } from '../../../lib/geo/voronoi'
import { BERLIN_VORONOI_BOUNDS } from '../../../lib/geo/bounds'
import { groupNearbyBranches } from '../utils/groupNearbyBranches'

export function useVoronoiTerritories(branches: Branch[]) {
  return useMemo(() => {
    const sites = groupNearbyBranches(branches)

    return generateVoronoiTerritories(sites, BERLIN_VORONOI_BOUNDS)
  }, [branches])
}
