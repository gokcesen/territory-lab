import { Card } from '../../components/ui/Card/Card'
import { useWorkspace } from '../../hooks/useWorkspace'
import { useBranches } from '../branches/hooks/useBranches'
import { useBranchAnalysis } from '../branches/hooks/useBranchAnalysis'
import { useVoronoiTerritories } from '../branches/hooks/useVoronoiTerritories'
import { BaseMap } from './BaseMap'
import { BranchMarkers } from './BranchMarkers'
import { MapFocus } from './MapFocus'
import { UserLocationMarker } from './UserLocationMarker'
import { MapLocationSelector } from './MapLocationSelector'
import { LocationSelectionOverlay } from './LocationSelectionOverlay'
import { VoronoiLayer } from './VoronoiLayer'
import type { Branch } from '../../types/branch'

const EMPTY_BRANCHES: Branch[] = []

export function MapWorkspace() {
  const { selectedBrand } = useWorkspace()
  const { data: branches = EMPTY_BRANCHES } = useBranches(selectedBrand)
  const { nearestBranch } = useBranchAnalysis()
  const territories = useVoronoiTerritories(branches)

  return (
    <div className="relative h-full w-full bg-accent-light">
      <BaseMap>
        <VoronoiLayer territories={territories} />
        <BranchMarkers branches={branches} />
        <UserLocationMarker />
        <MapFocus branches={branches} />
        <MapLocationSelector />
      </BaseMap>

      <LocationSelectionOverlay />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4 lg:max-w-2xl">
        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Branches</p>
          <p className="mt-1 text-xl font-semibold text-primary">{branches.length}</p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Nearest</p>
          <p className="mt-1 text-xl font-semibold text-primary">
            {nearestBranch ? `${nearestBranch.distanceKm.toFixed(2)} km` : '—'}
          </p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Territories</p>
          <p className="mt-1 text-xl font-semibold text-primary">{territories.length}</p>
        </Card>
      </div>
    </div>
  )
}
