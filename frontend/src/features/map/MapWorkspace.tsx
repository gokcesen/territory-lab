import { Card } from '../../components/ui/Card/Card'
import { useWorkspace } from '../../hooks/useWorkspace'
import { useBranches } from '../branches/hooks/useBranches'
import { useBranchAnalysis } from '../branches/hooks/useBranchAnalysis'
import { BaseMap } from './BaseMap'
import { BranchMarkers } from './BranchMarkers'
import { MapFocus } from './MapFocus'
import { UserLocationMarker } from './UserLocationMarker'
import { MapLocationSelector } from './MapLocationSelector'
import { LocationSelectionOverlay } from './LocationSelectionOverlay'

export function MapWorkspace() {
  const { selectedBrand } = useWorkspace()
  const { data: branches = [] } = useBranches(selectedBrand)
  const { nearestBranch } = useBranchAnalysis()

  return (
    <div className="relative h-full w-full bg-accent-light">
      <BaseMap>
        <BranchMarkers branches={branches} />
        <UserLocationMarker />
        <MapFocus branches={branches} />
        <MapLocationSelector />
      </BaseMap>

      <LocationSelectionOverlay />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4 lg:max-w-2xl">
        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Branches</p>
          <p className="mt-1 text-xl font-semibold text-primary">
            {branches.length}
          </p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Nearest</p>
          <p className="mt-1 text-xl font-semibold text-primary">
            {nearestBranch
              ? `${nearestBranch.distanceKm.toFixed(2)} km`
              : '—'}
          </p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Territories</p>
          <p className="mt-1 text-xl font-semibold text-primary">0</p>
        </Card>
      </div>
    </div>
  )
}
