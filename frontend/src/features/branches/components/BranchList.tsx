import { MapPin } from 'lucide-react'
import type { Branch } from '../../../types/branch'
import { useWorkspace } from '../../../hooks/useWorkspace'

interface BranchListProps {
  branches: (Branch & { distanceKm?: number })[]
  onBranchSelect?: () => void
}

export function BranchList({ branches, onBranchSelect }: BranchListProps) {
  const { selectedBranchId, setSelectedBranchId } = useWorkspace()

  function handleBranchSelect(branchId: string) {
    setSelectedBranchId(branchId)
    onBranchSelect?.()
  }

  return (
    <ul className="flex flex-col gap-2">
      {branches.map((branch, index) => {
        const hasDistance = branch.distanceKm !== undefined
        const isNearest = hasDistance && index === 0

        return (
          <li key={branch.id}>
            <button
              type="button"
              onClick={() => handleBranchSelect(branch.id)}
              aria-pressed={selectedBranchId === branch.id}
              className={`flex w-full items-start gap-3 rounded-control border p-3 text-left transition-colors ${
                selectedBranchId === branch.id
                  ? 'border-accent bg-accent-light'
                  : 'border-border bg-surface hover:bg-canvas'
              }`}
            >
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-primary">{branch.name}</p>

                  {isNearest && (
                    <span className="rounded-full bg-accent-light px-2 py-0.5 text-xs font-medium text-accent">
                      Nearest
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs text-muted">{branch.address ?? 'Address unavailable'}</p>
              </div>

              {branch.distanceKm !== undefined && (
                <span className="shrink-0 text-xs font-medium tabular-nums text-accent">
                  {branch.distanceKm.toFixed(2)} km
                </span>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
