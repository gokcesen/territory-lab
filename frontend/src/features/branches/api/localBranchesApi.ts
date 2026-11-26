import type { Branch } from '../../../types/branch'
import berlinBranches from '../../../data/berlinBranches.json'

const branches: Branch[] = berlinBranches

export async function fetchLocalBranches(
  brand: string,
): Promise<Branch[]> {
  const normalizedBrand = brand.trim().toLowerCase()

  if (!normalizedBrand) {
    return []
  }

  return branches.filter(
    (branch) => branch.brand.toLowerCase() === normalizedBrand,
  )
}
