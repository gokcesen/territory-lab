import { MapPin } from 'lucide-react'
import type { Branch } from '../../../types/branch'
import { useWorkspace } from '../../../hooks/useWorkspace'

interface BranchListProps {
  branches: Branch[]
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
      {branches.map((branch) => (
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

            <div className="min-w-0">
              <p className="text-sm font-medium text-primary">{branch.name}</p>

              <p className="mt-1 text-xs text-muted">{branch.address ?? 'Address unavailable'}</p>
            </div>
          </button>
        </li>
      ))}
    </ul>
  )
}
