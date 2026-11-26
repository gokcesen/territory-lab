import { useQuery } from '@tanstack/react-query'
import { fetchLocalBranches } from '../api/localBranchesApi'

export function useBranches(brand: string | null) {
  const normalizedBrand = brand?.trim().toLowerCase() ?? ''

  return useQuery({
    queryKey: ['branches', normalizedBrand],
    queryFn: () => fetchLocalBranches(normalizedBrand),
    enabled: normalizedBrand.length > 0,
  })
}
