import { Card } from '../../components/ui/Card/Card'
import { mockBranches } from '../../data/mockBranches'
import { BaseMap } from './BaseMap'
import { BranchMarkers } from './BranchMarkers'

export function MapWorkspace() {
  return (
    <div className="relative h-full w-full bg-accent-light">
      <BaseMap>
        <BranchMarkers branches={mockBranches} />
      </BaseMap>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4 lg:max-w-2xl">
        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Branches</p>
          <p className="mt-1 text-xl font-semibold text-primary">{mockBranches.length}</p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Nearest</p>
          <p className="mt-1 text-xl font-semibold text-primary">—</p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Territories</p>
          <p className="mt-1 text-xl font-semibold text-primary">0</p>
        </Card>
      </div>
    </div>
  )
}
