import type { Branch } from '../../../types/branch'

export interface BranchWithDistance extends Branch {
  distanceKm: number
}
