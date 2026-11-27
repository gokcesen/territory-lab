import { useMemo } from 'react'
import { useWorkspace } from '../../../hooks/useWorkspace'
import { useBranches } from './useBranches'
import { rankBranchesByDistance } from '../utils/rankBranchesByDistance'
import type { Branch } from '../../../types/branch'

const EMPTY_BRANCHES: Branch[] = []

export function useBranchAnalysis() {
  const { selectedBrand, userLocation } = useWorkspace()
  const { data: branches = EMPTY_BRANCHES } = useBranches(selectedBrand)

  const rankedBranches = useMemo(() => {
    if (!userLocation) {
      return []
    }

    return rankBranchesByDistance(branches, userLocation)
  }, [branches, userLocation])

  const nearestBranch = rankedBranches[0] ?? null

  return {
    rankedBranches,
    nearestBranch,
  }
}
